import { NodeServices } from "@effect/platform-node";
import { layerHttpClient } from "@timmo001/effect-gh";
import { Effect, FileSystem, Layer, Predicate, Redacted, Schema } from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { CommandExecutor } from "../src/services/CommandExecutor.js";

// Keep the developer's global and system git config (such as tag.gpgsign) out
// of fixture repositories, so local runs behave like CI.
export const isolatedGitEnv = {
  GIT_CONFIG_GLOBAL: "/dev/null",
  GIT_CONFIG_NOSYSTEM: "1",
} as const;

Object.assign(process.env, isolatedGitEnv);

export const tempDirectory = (prefix: string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;

    return yield* fs.makeTempDirectoryScoped({ prefix });
  });

export const commandLayer = CommandExecutor.layer.pipe(
  Layer.provide(NodeServices.layer),
);

export const platformLayer = Layer.mergeAll(NodeServices.layer, commandLayer);

export const exec = (
  command: string,
  args: readonly string[],
  options?: CommandExecutor.CommandOptions,
) =>
  Effect.gen(function* () {
    const commands = yield* CommandExecutor.Service;

    return yield* commands.run(command, args, options);
  });

export const inDirectory = (directory: string) =>
  Effect.acquireRelease(
    Effect.sync(() => {
      const previous = process.cwd();
      process.chdir(directory);

      return previous;
    }),
    (previous) => Effect.sync(() => process.chdir(previous)),
  );

export const withEnv = (name: string, value: string) =>
  Effect.acquireRelease(
    Effect.sync(() => {
      const previous = process.env[name];
      process.env[name] = value;

      return previous;
    }),
    (previous) =>
      Effect.sync(() => {
        if (previous === undefined) delete process.env[name];
        else process.env[name] = previous;
      }),
  );

export const git = (args: readonly string[], cwd: string) =>
  exec("git", args, { cwd }).pipe(Effect.map((output) => output.trim()));

/** A REST request as the fake GitHub API saw it. */
export interface ApiRequest {
  readonly method: string;
  /** The path and query without the leading slash. */
  readonly path: string;
  readonly body: Schema.Json | undefined;
}

/** The fake GitHub API's answer: a status, 200 by default, and a JSON body. */
export interface ApiResponse {
  readonly status?: number;
  readonly body?: Schema.Json;
}

const decodeJson = Schema.decodeUnknownSync(Schema.fromJsonString(Schema.Json));

/** The effect-gh REST API over a fake HTTP client that records each request. */
export const fakeGitHubApi = (
  answer: (request: ApiRequest) => ApiResponse = () => ({
    status: 404,
    body: { message: "Not Found" },
  }),
) => {
  const requests: ApiRequest[] = [];

  const client = HttpClient.make((request, url) =>
    Effect.sync(() => {
      const body = request.body;

      const recorded: ApiRequest = {
        method: request.method,
        path: `${url.pathname.replace(/^\//, "")}${url.search}`,
        body: Predicate.isTagged(body, "Uint8Array")
          ? decodeJson(new TextDecoder().decode(body.body))
          : undefined,
      };

      requests.push(recorded);
      const response = answer(recorded);

      return HttpClientResponse.fromWeb(
        request,
        new Response(JSON.stringify(response.body ?? {}), {
          status: response.status ?? 200,
          headers: { "content-type": "application/json" },
        }),
      );
    }),
  );

  return {
    requests,
    layer: layerHttpClient({ token: Redacted.make("test-token") }).pipe(
      Layer.provide(Layer.succeed(HttpClient.HttpClient, client)),
    ),
  };
};

/** A release as the REST API returns it. */
export const restRelease = (tag: string) => ({
  id: 1,
  node_id: "RE_1",
  tag_name: tag,
  name: tag,
  html_url: `https://github.com/org/repo/releases/tag/${tag}`,
  url: "https://api.github.com/repos/org/repo/releases/1",
  upload_url: "https://uploads.github.com/repos/org/repo/releases/1/assets",
  tarball_url: null,
  zipball_url: null,
  author: { node_id: "U_1", login: "org" },
  draft: false,
  prerelease: false,
  target_commitish: "main",
  created_at: "2026-01-01T00:00:00Z",
  published_at: "2026-01-01T00:00:00Z",
  assets: [],
});

export const initRepo = Effect.fn("Test.initRepo")(function* (root: string) {
  yield* git(["init", "-b", "main"], root);
  yield* git(["config", "user.email", "test@example.com"], root);
  yield* git(["config", "user.name", "test"], root);
  yield* git(["commit", "--allow-empty", "-m", "init"], root);

  return yield* git(["rev-parse", "HEAD"], root);
});
