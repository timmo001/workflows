import { Console, Effect, FileSystem, Schema } from "effect";
import { HttpClient } from "effect/http";
import JSON5 from "json5";
import { isDeepStrictEqual } from "node:util";
import { ActionOutputs } from "../../action/ActionOutputs.js";
import { ActionRuntime } from "../../action/ActionRuntime.js";
import { Annotations } from "../../action/Annotations.js";
import { CommandExecutor } from "../../services/CommandExecutor.js";

export const Inputs = Schema.Struct({
  "index-url": Schema.String,
  "app-id": Schema.String,
  paths: Schema.String,
  "ignored-files": Schema.optionalKey(Schema.String),
  workspace: Schema.String,
  "release-tag": Schema.optionalKey(Schema.String),
});

export interface Inputs extends Schema.Schema.Type<typeof Inputs> {}

const Versions = Schema.Record(Schema.String, Schema.String);

const Dependencies = Schema.Struct({
  dependencies: Schema.optionalKey(Versions),
  optionalDependencies: Schema.optionalKey(Versions),
  peerDependencies: Schema.optionalKey(Versions),
  optionalPeers: Schema.optionalKey(Schema.Array(Schema.String)),
});

interface Dependencies extends Schema.Schema.Type<typeof Dependencies> {}

const isDependencies = Schema.is(Dependencies);

const Lock = Schema.Struct({
  workspaces: Schema.Record(Schema.String, Schema.Unknown),
  packages: Schema.Record(
    Schema.String,
    Schema.TupleWithRest(Schema.Tuple([Schema.String]), [
      Schema.Union([Schema.String, Dependencies]),
    ]),
  ),
});

const Workspace = Schema.Struct({
  name: Schema.String,
  ...Dependencies.fields,
});

const Manifest = Schema.fromJsonString(
  Schema.Record(Schema.String, Schema.Unknown),
);

const Index = Schema.Struct({
  packages: Schema.Record(Schema.String, Schema.Unknown),
});

const App = Schema.Struct({
  versions: Schema.Record(
    Schema.String,
    Schema.Struct({
      manifest: Schema.Struct({
        versionName: Schema.String,
        versionCode: Schema.Number,
      }),
    }),
  ),
});

/** There's no published APK that can be compared with, so publish. */
class NoBaseline extends Schema.TaggedError<NoBaseline>()("NoBaseline", {
  message: Schema.String,
}) {}

const failure = (message: string) =>
  new Annotations.ActionFailure({ message, title: "Android app changes" });

/** The versioned packages in a bun.lock that a workspace's dependencies reach. */
export const reachable = Effect.fn("AndroidAppChanges.reachable")(function* (
  text: string,
  workspace: string,
) {
  const lock = yield* Effect.try({
    try: () => JSON5.parse(text),
    catch: (error) => failure(`Can't read bun.lock: ${String(error)}`),
  }).pipe(
    Effect.flatMap(Schema.decodeUnknownEffect(Lock)),
    Effect.catchTag("SchemaError", (error) =>
      failure(`Can't read bun.lock: ${error.message}`),
    ),
  );

  const app = yield* Schema.decodeUnknownEffect(Workspace)(
    lock.workspaces[workspace],
  ).pipe(Effect.mapError(() => failure(`bun.lock has no ${workspace}`)));

  const found = new Set<string>();
  const seen = new Set<string>();

  const visit = (from: readonly string[], wanted: Dependencies) => {
    // Optional peers are only there for other workspaces, such as Vite for a
    // web client or a docs site
    const peers = Object.keys(wanted.peerDependencies ?? {}).filter(
      (name) => !wanted.optionalPeers?.includes(name),
    );

    for (const name of [
      ...Object.keys({
        ...wanted.dependencies,
        ...wanted.optionalDependencies,
      }),
      ...peers,
    ]) {
      // A package is keyed by its name, or "parent/name" where that parent
      // gets another version, so the closest key wins
      for (let depth = from.length; depth >= 0; depth--) {
        const at = [...from.slice(0, depth), name];
        const key = at.join("/");
        const entry = lock.packages[key];

        if (!entry) continue;

        if (!seen.has(key)) {
          seen.add(key);
          found.add(entry[0]);
          visit(at, entry.find(isDependencies) ?? {});
        }

        break;
      }
    }
  };

  visit([app.name], app);

  return found;
});

/** Matches the version code in the apps' build.gradle.kts. */
const versionCode = (version: string) => {
  const [major = 0, minor = 0, patch = 0] = version
    .replace(/^v/, "")
    .replace(/-.*/, "")
    .split(".")
    .map(Number);

  return major * 10000 + minor * 100 + patch;
};

/** The tag of the last published APK, older than the release if there is one. */
const lastPublished = Effect.fn("AndroidAppChanges.lastPublished")(
  function* (inputs: Inputs) {
    const response = yield* HttpClient.get(inputs["index-url"]);

    if (response.status < 200 || response.status >= 300) {
      return yield* new NoBaseline({
        message: `the F-Droid index answered ${response.status}`,
      });
    }

    const index = yield* Schema.decodeUnknownEffect(Index)(
      yield* response.json,
    );

    const app = index.packages[inputs["app-id"]];
    const release = inputs["release-tag"];

    const latest = Object.values(
      app === undefined
        ? {}
        : (yield* Schema.decodeUnknownEffect(App)(app)).versions,
    )
      .map((version) => version.manifest)
      .filter(
        (manifest) => !release || manifest.versionCode < versionCode(release),
      )
      .toSorted((a, b) => b.versionCode - a.versionCode)[0];

    if (!latest) {
      return yield* new NoBaseline({
        message: "the F-Droid index has no older version",
      });
    }

    return latest.versionName;
  },
  Effect.timeout("30 seconds"),
  Effect.catchTag(
    ["HttpClientError", "SchemaError", "TimeoutError"],
    (error) =>
      new NoBaseline({
        message: `the F-Droid index can't be read: ${error.message}`,
      }),
  ),
  Effect.tap((tag) =>
    Effect.gen(function* () {
      const commands = yield* CommandExecutor.Service;

      const { exitCode } = yield* commands.capture("git", [
        "rev-parse",
        "--verify",
        "--quiet",
        `refs/tags/${tag}`,
      ]);

      if (exitCode !== 0) {
        return yield* new NoBaseline({ message: `there's no ${tag} tag` });
      }
    }),
  ),
);

/** What differs in the app between the last published tag and this commit. */
const changes = Effect.fn("AndroidAppChanges.changes")(function* (
  tag: string,
  inputs: Inputs,
) {
  const commands = yield* CommandExecutor.Service;
  const base = `refs/tags/${tag}`;
  const manifestPath = `${inputs.workspace}/package.json`;

  const paths = inputs.paths
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");

  if (paths.length === 0) return yield* failure("No paths to watch");

  const pattern = inputs["ignored-files"];

  const ignored =
    pattern === undefined
      ? undefined
      : yield* Effect.try({
          try: () => new RegExp(pattern),
          catch: (error) => failure(`Bad ignored-files: ${String(error)}`),
        });

  const files = (yield* commands.run("git", [
    "diff",
    "--no-renames",
    "--name-only",
    base,
    "HEAD",
    "--",
    ...paths,
  ]))
    .split("\n")
    // The workspace's package.json is compared apart, below
    .filter((file) => file && file !== manifestPath && !ignored?.test(file));

  const manifest = Effect.fnUntraced(function* (ref: string) {
    const { devDependencies: _, ...rest } = yield* commands
      .run("git", ["show", `${ref}:${manifestPath}`])
      .pipe(
        Effect.flatMap(Schema.decodeUnknownEffect(Manifest)),
        Effect.catchTag("SchemaError", (error) =>
          failure(`Can't read ${manifestPath} at ${ref}: ${error.message}`),
        ),
      );

    return rest;
  });

  if (!isDeepStrictEqual(yield* manifest(base), yield* manifest("HEAD"))) {
    files.push(`${manifestPath}, beyond its devDependencies`);
  }

  const lock = (ref: string) =>
    commands
      .run("git", ["show", `${ref}:bun.lock`])
      .pipe(Effect.flatMap((text) => reachable(text, inputs.workspace)));

  const before = yield* lock(base);
  const after = yield* lock("HEAD");

  return [
    ...files,
    ...[...after].flatMap((name) =>
      before.has(name) ? [] : [`bun.lock adds ${name}`],
    ),
    ...[...before].flatMap((name) =>
      after.has(name) ? [] : [`bun.lock drops ${name}`],
    ),
  ];
});

export const run = Effect.fn("AndroidAppChanges.run")(
  function* (inputs: Inputs) {
    const annotations = yield* Annotations.Service;

    const base = yield* lastPublished(inputs).pipe(
      Effect.catchTag("NoBaseline", (error) =>
        annotations
          .warning(
            `Publishing without comparing with the last APK: ${error.message}`,
          )
          .pipe(Effect.as(undefined)),
      ),
    );

    const reasons =
      base === undefined
        ? ["there's no published APK to compare with"]
        : yield* changes(base, inputs);

    const publish = reasons.length > 0;

    const summary = [
      publish
        ? `New APK: yes${base === undefined ? "" : `, changed since ${base}`}`
        : `New APK: no, the app is the same as in ${base}`,
      ...reasons.map((reason) => `- ${reason}`),
    ].join("\n");

    yield* Console.log(summary);
    yield* ActionOutputs.setOutput("publish", String(publish));

    const summaryFile = process.env.GITHUB_STEP_SUMMARY;

    if (summaryFile) {
      const fs = yield* FileSystem.FileSystem;

      yield* fs
        .writeFileString(summaryFile, `${summary}\n`, { flag: "a" })
        .pipe(
          Effect.mapError((error) =>
            failure(`Can't write the job summary: ${error.message}`),
          ),
        );
    }
  },
  Effect.catchTag("CommandError", (error) =>
    Effect.fail(ActionRuntime.toActionFailure(error)),
  ),
);
