import { describe, expect, it } from "@effect/vitest";
import { join } from "node:path";
import { Effect, Exit, FileSystem } from "effect";
import {
  type Inputs,
  inspectScript,
  provenance,
  validateIdentity,
} from "../src/actions/publish-linux-package/workflow.js";
import { exec, platformLayer, tempDirectory } from "./support.js";

const validInputs = {
  stage: "envelope",
  packageName: "example",
  format: "deb",
  sourceRepository: "timmo001/example",
  sourceSha: "0123456789abcdef0123456789abcdef01234567",
} satisfies Inputs;

describe("publish-linux-package contract", () => {
  it("accepts the repository, package and SHA contract", () => {
    expect(validateIdentity(validInputs)).toBeUndefined();
  });

  it.each([
    [
      { ...validInputs, sourceRepository: "other/example" },
      "Unsupported source repository",
    ],
    [{ ...validInputs, sourceSha: "abc" }, "full commit SHA"],
    [{ ...validInputs, packageName: "Example" }, "Invalid package name"],
    [{ ...validInputs, packageName: "example-dbgsym" }, "Debug packages"],
    [{ ...validInputs, packageName: "example-debuginfo" }, "Debug packages"],
  ])("rejects unsafe identity input %#", (inputs, message) => {
    expect(validateIdentity(inputs)?.message).toContain(message);
  });

  // The timmo001/packages publisher reads exactly these keys
  it("names the format in the provenance", () => {
    expect(
      provenance(
        "example-1.0-1.x86_64.rpm",
        "rpm",
        "example",
        "timmo001/example",
        validInputs.sourceSha,
      ),
    ).toEqual({
      artifact: "example-1.0-1.x86_64.rpm",
      format: "rpm",
      package: "example",
      source_repository: "timmo001/example",
      source_sha: validInputs.sourceSha,
    });
  });
});

const inspect = (root: string, format: "deb" | "rpm") =>
  Effect.exit(
    exec("bash", ["-c", inspectScript], {
      env: {
        FORMAT: format,
        PACKAGE_FILES_ROOT: root,
        PACKAGE_NAME: "example",
        VALIDATED: join(root, "validated"),
      },
    }),
  );

describe("publish-linux-package candidate files", () => {
  it.effect.each([
    ["no package", []],
    ["two packages", ["example_1.0_amd64.deb", "example_1.1_amd64.deb"]],
    ["a name the publisher can't store", ["example_1.0~rc1_amd64.deb"]],
    ["another architecture", ["example_1.0_arm64.deb"]],
  ] as const)("rejects an artifact with %s", ([, files]) =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const root = yield* tempDirectory("linux-package-test-");

      for (const file of files) yield* fs.writeFileString(join(root, file), "");

      expect(Exit.isFailure(yield* inspect(root, "deb"))).toBe(true);
    }).pipe(Effect.provide(platformLayer)),
  );
});
