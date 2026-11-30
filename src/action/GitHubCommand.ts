import {
  Auth,
  GitHub,
  GitHubInvalidOptionsError,
  layerHttpClient,
  type GitHubError,
} from "@timmo001/effect-gh";
import {
  GhCommandError,
  layer as ghLayer,
  type GhError,
} from "@timmo001/effect-gh/cli";
import {
  Config,
  Context,
  Effect,
  FileSystem,
  Layer,
  Match,
  Option,
  Scope,
  Stream,
} from "effect";
import { FetchHttpClient, HttpClient } from "effect/http";
import { Annotations } from "./Annotations.js";

/**
 * The REST API with the token from `GH_TOKEN` or `GITHUB_TOKEN`, read on the
 * first request rather than with the layer, so stages that never reach GitHub
 * need no token.
 */
const apiLayer = Layer.effect(
  GitHub,
  Effect.gen(function* () {
    const scope = yield* Scope.Scope;

    const services = yield* Effect.context<
      HttpClient.HttpClient | FileSystem.FileSystem
    >();

    const connect = yield* Effect.cached(
      Effect.gen(function* () {
        const token = yield* Auth.Token.fromEnv.pipe(
          Effect.mapError(
            () =>
              new GitHubInvalidOptionsError({
                cause: new Error(
                  "Set GH_TOKEN or GITHUB_TOKEN to reach the GitHub API",
                ),
              }),
          ),
        );

        // Actions sets this for the server the run is on, GitHub Enterprise included.
        const baseUrl = yield* Config.String("GITHUB_API_URL").pipe(
          Config.withDefault("https://api.github.com"),
          Effect.mapError((cause) => new GitHubInvalidOptionsError({ cause })),
        );

        const built = yield* Layer.buildWithScope(
          layerHttpClient({ token, baseUrl, userAgent: "timmo001-workflows" }),
          scope,
        ).pipe(Effect.provideContext(services));

        return Context.get(built, GitHub);
      }),
    );

    return GitHub.of({
      send: (request) =>
        connect.pipe(Effect.flatMap((github) => github.send(request))),
      rest: (request, schema) =>
        connect.pipe(Effect.flatMap((github) => github.rest(request, schema))),
      restPages: (request, page) =>
        Stream.unwrap(
          connect.pipe(Effect.map((github) => github.restPages(request, page))),
        ),
      graphql: (query, variables, schema, options) =>
        connect.pipe(
          Effect.flatMap((github) =>
            github.graphql(query, variables, schema, options),
          ),
        ),
      upload: (input) =>
        connect.pipe(Effect.flatMap((github) => github.upload(input))),
      rateLimit: (resource) =>
        connect.pipe(
          Effect.flatMap((github) => github.rateLimit(resource)),
          Effect.orElseSucceed(() => Option.none()),
        ),
    });
  }),
);

/** gh for CLI-only operations such as release uploads, and the REST API for the rest. */
export const layer = () =>
  Layer.mergeAll(
    ghLayer(),
    apiLayer.pipe(Layer.provide(FetchHttpClient.layer)),
  );

/** Map a failed effect-gh operation to an action failure that shows gh's stderr or GitHub's message. */
export const mapError = (label: string) =>
  Effect.mapError(
    (error: GhError | GitHubError) =>
      new Annotations.ActionFailure({
        title: "Command failed",
        message: Match.value(error).pipe(
          Match.tag(
            "GhCommandError",
            (error) =>
              error.stderr.trim() ||
              `Command failed with exit code ${error.exitCode}: ${label}`,
          ),
          Match.tag(
            "GhTimeoutError",
            "GitHubTimeoutError",
            (error) => `Command timed out after ${error.timeoutMs}ms: ${label}`,
          ),
          Match.tag(
            "GhOutputLimitError",
            (error) =>
              `Command output passed ${error.limitBytes} bytes: ${label}`,
          ),
          Match.tag(
            "GitHubHttpError",
            (error) =>
              `${error.message || "GitHub request failed"} (HTTP ${error.status}): ${label}`,
          ),
          Match.tag(
            "GitHubGraphQLError",
            (error) =>
              `${error.errors.map((entry) => entry.message).join("; ")}: ${label}`,
          ),
          Match.tag(
            "GhPlatformError",
            "GhDecodeError",
            "GhInvalidOptionsError",
            "GitHubNetworkError",
            "GitHubDecodeError",
            "GitHubInvalidOptionsError",
            "GitHubFileError",
            (error) => String(error.cause),
          ),
          Match.exhaustive,
        ),
      }),
  );

/**
 * Run a typed effect-gh operation as an action step. A failed gh command
 * writes its stderr to the action log before it becomes the action failure.
 * Failures are never retried.
 */
export const run = <A, R>(
  label: string,
  operation: Effect.Effect<A, GhError | GitHubError, R>,
) =>
  operation.pipe(
    Effect.tapError((error) =>
      error instanceof GhCommandError && error.stderr !== ""
        ? writeStderr(
            error.stderr.endsWith("\n") ? error.stderr : `${error.stderr}\n`,
          )
        : Effect.void,
    ),
    mapError(label),
  );

/** Write diagnostic text to the action log. */
export const writeStderr = (text: string) =>
  Effect.sync(() => {
    process.stderr.write(text);
  });

export * as GitHubCommand from "./GitHubCommand.js";
