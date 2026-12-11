import { Api, type GitHubError } from "@timmo001/effect-gh";
import { Config, Effect, Match, Schema } from "effect";
import { ActionOutputs } from "../../action/ActionOutputs.js";
import { Annotations } from "../../action/Annotations.js";

const SourceRepository = Schema.String.check(
  Schema.isPattern(/^timmo001\/[A-Za-z0-9._-]+$/),
);

export const Format = Schema.Literals(["arch", "deb", "rpm"]);

export type Format = typeof Format.Type;

const packageFilePatterns: Record<Format, RegExp> = {
  arch: /^[A-Za-z0-9@._+:~-]+\.pkg\.tar\.zst$/,
  deb: /^[A-Za-z0-9._+-]+_[A-Za-z0-9._+-]+_(amd64|all)\.deb$/,
  rpm: /^[A-Za-z0-9._+-]+\.(x86_64|noarch)\.rpm$/,
};

const StartInputs = Schema.Struct({
  stage: Schema.Literal("start"),
  sourceRepository: SourceRepository,
  sourceSha: Schema.String.check(Schema.isPattern(/^[a-f0-9]{40}$/)),
  packageName: Schema.String.check(
    Schema.isPattern(/^[a-z0-9@_+][a-z0-9@._+-]*$/),
  ),
  // Arch when left out, as before formats
  format: Schema.optionalKey(Format),
  packageFile: Schema.String,
}).check(
  Schema.makeFilter((inputs) =>
    packageFilePatterns[inputs.format ?? "arch"].test(inputs.packageFile)
      ? undefined
      : `Unexpected ${inputs.format ?? "arch"} package file: ${inputs.packageFile}`,
  ),
);

const FinishInputs = Schema.Struct({
  stage: Schema.Literal("finish"),
  sourceRepository: SourceRepository,
  deploymentId: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
  environmentUrl: Schema.String,
  jobStatus: Schema.Literals(["success", "failure", "cancelled"]),
});

export const Inputs = Schema.Union([StartInputs, FinishInputs]);

export type Inputs = typeof Inputs.Type;

const Deployment = Schema.Struct({ id: Schema.Number });

// One environment per package and format keeps -git and release channels,
// and the RPM and APT repositories, apart.
export const environmentName = (
  packageName: string,
  format: Format = "arch",
) => {
  if (format !== "arch") return `${format}/${packageName}`;

  return packageName.endsWith("-git")
    ? `arch-git/${packageName}`
    : `arch-bin/${packageName}`;
};

// The APT pool directory follows Debian's: lib packages by their first four
// letters, the rest by their first.
const poolPrefix = (packageName: string) =>
  /^lib./.test(packageName) ? packageName.slice(0, 4) : packageName.slice(0, 1);

export const environmentUrl = (
  packageFile: string,
  format: Format = "arch",
  packageName = "",
) => {
  const file = encodeURIComponent(packageFile);

  return Match.value(format).pipe(
    Match.when("arch", () => `https://packages.timmo.dev/x86_64/${file}`),
    Match.when("rpm", () => `https://packages.timmo.dev/rpm/x86_64/${file}`),
    Match.when(
      "deb",
      () =>
        `https://packages.timmo.dev/apt/pool/main/${poolPrefix(packageName)}/${packageName}/${file}`,
    ),
    Match.exhaustive,
  );
};

export const deploymentRequest = (inputs: typeof StartInputs.Type) => ({
  ref: inputs.sourceSha,
  environment: environmentName(inputs.packageName, inputs.format),
  auto_merge: false,
  required_contexts: [],
  description: `Publish ${inputs.packageName}`,
  payload: {
    package: inputs.packageName,
    file: inputs.packageFile,
    format: inputs.format ?? "arch",
  },
});

export const finishStatus = (
  inputs: typeof FinishInputs.Type,
  logUrl: string,
) =>
  Match.value(inputs.jobStatus).pipe(
    Match.when("success", () => ({
      state: "success",
      log_url: logUrl,
      environment_url: inputs.environmentUrl,
    })),
    Match.when("failure", () => ({ state: "failure", log_url: logUrl })),
    Match.when("cancelled", () => ({ state: "error", log_url: logUrl })),
    Match.exhaustive,
  );

const toActionFailure = (error: GitHubError) =>
  new Annotations.ActionFailure({
    title: "GitHub request failed",
    message: Match.value(error).pipe(
      Match.tag(
        "GitHubHttpError",
        (error) =>
          `${error.message || "GitHub request failed"} (HTTP ${error.status})`,
      ),
      Match.tag("GitHubGraphQLError", (error) =>
        error.errors.map((entry) => entry.message).join("; "),
      ),
      Match.tag(
        "GitHubTimeoutError",
        (error) => `GitHub request timed out after ${error.timeoutMs}ms`,
      ),
      Match.tag(
        "GitHubNetworkError",
        "GitHubDecodeError",
        "GitHubInvalidOptionsError",
        "GitHubFileError",
        (error) => String(error.cause),
      ),
      Match.exhaustive,
    ),
  });

const runLogUrl = Effect.gen(function* () {
  const server = yield* Config.String("GITHUB_SERVER_URL");
  const repository = yield* Config.String("GITHUB_REPOSITORY");
  const runId = yield* Config.String("GITHUB_RUN_ID");

  return `${server}/${repository}/actions/runs/${runId}`;
});

const postStatus = (
  sourceRepository: string,
  deploymentId: string | number,
  body: Readonly<Record<string, string>>,
) =>
  Api.empty({
    method: "POST",
    endpoint: `repos/${sourceRepository}/deployments/${deploymentId}/statuses`,
    body,
  });

export const run = Effect.fn("ArchSourceDeployment.run")(function* (
  inputs: Inputs,
) {
  const logUrl = yield* runLogUrl.pipe(
    Effect.mapError(
      (error) =>
        new Annotations.ActionFailure({
          title: "Missing GitHub run context",
          message: String(error),
        }),
    ),
  );

  if (inputs.stage === "finish") {
    yield* postStatus(
      inputs.sourceRepository,
      inputs.deploymentId,
      finishStatus(inputs, logUrl),
    ).pipe(Effect.mapError(toActionFailure));

    return;
  }

  const deployment = yield* Api.json(
    {
      method: "POST",
      endpoint: `repos/${inputs.sourceRepository}/deployments`,
      body: deploymentRequest(inputs),
    },
    Deployment,
  ).pipe(Effect.mapError(toActionFailure));

  yield* postStatus(inputs.sourceRepository, deployment.id, {
    state: "in_progress",
    log_url: logUrl,
  }).pipe(Effect.mapError(toActionFailure));

  yield* ActionOutputs.setOutput("deployment-id", String(deployment.id));
  yield* ActionOutputs.setOutput(
    "environment-url",
    environmentUrl(inputs.packageFile, inputs.format, inputs.packageName),
  );
});
