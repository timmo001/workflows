import { Api } from "@timmo001/effect-gh";
import { Effect, FileSystem, Schema } from "effect";
import { Annotations } from "../../action/Annotations.js";
import { GitHubCommand } from "../../action/GitHubCommand.js";
import { CommandExecutor } from "../../services/CommandExecutor.js";
import { dispatchPayload } from "../build-arch-package/workflow.js";

export const Format = Schema.Literals(["deb", "rpm"]);

export type Format = typeof Format.Type;

export const Stage = Schema.Literals([
  "validate-contract",
  "envelope",
  "dispatch",
]);

export const Inputs = Schema.Struct({
  stage: Stage,
  packageName: Schema.String,
  format: Format,
  sourceRepository: Schema.String,
  sourceSha: Schema.String,
  sourceVisibility: Schema.optionalKey(Schema.String),
  allowlistUrl: Schema.optionalKey(Schema.String),
  artifactName: Schema.optionalKey(Schema.String),
  sourceRunId: Schema.optionalKey(Schema.String),
});

export interface Inputs extends Schema.Schema.Type<typeof Inputs> {}

const failure = (message: string, title?: string) => {
  if (title === undefined) return new Annotations.ActionFailure({ message });

  return new Annotations.ActionFailure({ message, title });
};

const requireInput = (value: string | undefined, name: string) =>
  value === undefined
    ? Effect.fail(failure(`Input is required: ${name}`))
    : Effect.succeed(value);

export const validateIdentity = (inputs: Inputs) => {
  if (!/^timmo001\/[A-Za-z0-9._-]+$/.test(inputs.sourceRepository)) {
    return failure(`Unsupported source repository: ${inputs.sourceRepository}`);
  }

  if (!/^[a-f0-9]{40}$/.test(inputs.sourceSha)) {
    return failure("The source revision must be a full commit SHA.");
  }

  if (!/^[a-z0-9@_+][a-z0-9@._+-]*$/.test(inputs.packageName)) {
    return failure(`Invalid package name: ${inputs.packageName}`);
  }

  if (/-(dbg|dbgsym|debuginfo|debugsource)$/.test(inputs.packageName)) {
    return failure("Debug packages cannot be published.");
  }
};

// timmo001/packages reads the format from here; Arch candidates leave it out.
export const provenance = (
  artifact: string,
  format: Format,
  packageName: string,
  sourceRepository: string,
  sourceSha: string,
) => ({
  artifact,
  format,
  package: packageName,
  source_repository: sourceRepository,
  source_sha: sourceSha,
});

// File names match what timmo001/packages accepts as an object key: no "~" or "^".
export const inspectScript = String.raw`set -euo pipefail
fail() { printf '%s\n' "$1" >&2; exit 1; }
mapfile -t packages < <(find "$PACKAGE_FILES_ROOT" -type f -name "*.$FORMAT" -print)
((\${#packages[@]} == 1)) || fail "Expected exactly one .$FORMAT file in the artifact, found \${#packages[@]}."
package="\${packages[0]}"; filename="\${package##*/}"
case "$FORMAT" in
  deb)
    [[ "$filename" =~ ^[A-Za-z0-9._+-]+_[A-Za-z0-9._+-]+_(amd64|all)\.deb$ ]] || fail "Unexpected package file name: $filename"
    name="$(dpkg-deb --field "$package" Package)"
    ;;
  rpm)
    [[ "$filename" =~ ^[A-Za-z0-9._+-]+\.(x86_64|noarch)\.rpm$ ]] || fail "Unexpected package file name: $filename"
    name="$(rpm -qp --nosignature --nodigest --qf '%{NAME}' "$package")"
    ;;
esac
[[ "$name" == "$PACKAGE_NAME" ]] || fail "Built package is $name, expected $PACKAGE_NAME."
mkdir -p -- "$VALIDATED"; cp -- "$package" "$VALIDATED/$filename"
printf '%s' "$filename"`.replaceAll("\\${", "${");

const mapCommand = Effect.mapError((error: CommandExecutor.CommandError) =>
  failure(
    error.stderr.length > 0
      ? error.stderr
      : `Command failed with exit code ${error.exitCode}: ${error.command}`,
    "Command failed",
  ),
);

const validateContract = Effect.fn("PublishLinuxPackage.validateContract")(
  function* (inputs: Inputs) {
    const commands = yield* CommandExecutor.Service;
    const fs = yield* FileSystem.FileSystem;

    const allowlistUrl = yield* requireInput(
      inputs.allowlistUrl,
      "allowlist-url",
    );

    const visibility = yield* requireInput(
      inputs.sourceVisibility,
      "source-visibility",
    );

    if (visibility !== "public")
      return yield* failure("Source repository must be public.");

    // GitHub sometimes answers this with a brief 403 or 5xx, so retry it
    const allowlist = yield* commands
      .run("curl", [
        "--fail",
        "--location",
        "--silent",
        "--show-error",
        "--retry",
        "5",
        "--retry-all-errors",
        allowlistUrl,
      ])
      .pipe(mapCommand);

    const allowlistFile = yield* fs
      .makeTempFileScoped({ prefix: "allowlist-" })
      .pipe(
        Effect.mapError((error) =>
          failure(String(error), "File operation failed"),
        ),
      );

    yield* fs
      .writeFileString(allowlistFile, allowlist)
      .pipe(
        Effect.mapError((error) =>
          failure(String(error), "File operation failed"),
        ),
      );

    const allowed = yield* commands
      .exitCode("jq", [
        "-e",
        "--arg",
        "package",
        inputs.packageName,
        "--arg",
        "repository",
        inputs.sourceRepository,
        "--arg",
        "format",
        inputs.format,
        '.packages[$package].repository == $repository and ((.packages[$package].formats // ["arch"]) | index($format) != null)',
        allowlistFile,
      ])
      .pipe(mapCommand);

    if (allowed !== 0)
      return yield* failure(
        `${inputs.packageName} is not allowlisted for ${inputs.sourceRepository} as ${inputs.format}.`,
      );
  },
);

const envelope = Effect.fn("PublishLinuxPackage.envelope")(function* (
  inputs: Inputs,
) {
  const commands = yield* CommandExecutor.Service;
  const fs = yield* FileSystem.FileSystem;
  const runnerTemp = process.env.RUNNER_TEMP;
  const validated = `${runnerTemp}/validated`;

  const output = yield* commands
    .run("bash", ["-c", inspectScript], {
      env: {
        FORMAT: inputs.format,
        PACKAGE_FILES_ROOT: `${runnerTemp}/linux-packages`,
        PACKAGE_NAME: inputs.packageName,
        VALIDATED: validated,
      },
    })
    .pipe(mapCommand);

  const filename = output.trim();

  yield* fs
    .writeFileString(
      `${validated}/provenance.json`,
      `${JSON.stringify(provenance(filename, inputs.format, inputs.packageName, inputs.sourceRepository, inputs.sourceSha), null, 2)}\n`,
    )
    .pipe(
      Effect.mapError((error) =>
        failure(String(error), "File operation failed"),
      ),
    );

  yield* commands
    .stream("tar", [
      "-C",
      validated,
      "-cf",
      `${runnerTemp}/candidate.tar`,
      "--",
      filename,
      "provenance.json",
    ])
    .pipe(mapCommand);
});

const dispatch = Effect.fn("PublishLinuxPackage.dispatch")(function* (
  inputs: Inputs,
) {
  const artifactName = yield* requireInput(
    inputs.artifactName,
    "artifact-name",
  );

  const sourceRunId = yield* requireInput(inputs.sourceRunId, "source-run-id");

  yield* GitHubCommand.run(
    `dispatch the packages ${inputs.format} publication`,
    Api.empty({
      endpoint: "repos/timmo001/packages/dispatches",
      method: "POST",
      body: dispatchPayload(
        artifactName,
        inputs.packageName,
        inputs.sourceRepository,
        sourceRunId,
        inputs.sourceSha,
      ),
    }),
  );
});

export const run = Effect.fn("PublishLinuxPackage.run")(function* (
  inputs: Inputs,
) {
  const invalid = validateIdentity(inputs);

  if (invalid !== undefined) return yield* invalid;

  switch (inputs.stage) {
    case "validate-contract":
      return yield* validateContract(inputs);
    case "envelope":
      return yield* envelope(inputs);
    case "dispatch":
      return yield* dispatch(inputs);
  }
});
