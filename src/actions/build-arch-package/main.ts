import { Effect } from "effect";
import { ActionInputs } from "../../action/ActionInputs.js";
import { ActionRuntime } from "../../action/ActionRuntime.js";
import { GitHubCommand } from "../../action/GitHubCommand.js";
import { Inputs, run } from "./workflow.js";

const program = Effect.gen(function* () {
  const inputs = yield* ActionInputs.decodeInputs(Inputs, [
    "stage",
    "packageName",
    "packageFilesArtifactName",
    "pkgbuildPath",
    "sourceRepository",
    "sourceSha",
    "sourceVisibility",
    "allowlistUrl",
    "artifactName",
    "sourceRunId",
  ]).pipe(Effect.mapError(ActionRuntime.toActionFailure));

  yield* run(inputs);
});

ActionRuntime.runAction(
  program.pipe(Effect.provide(GitHubCommand.layer())),
  ActionRuntime.platformLayer,
);
