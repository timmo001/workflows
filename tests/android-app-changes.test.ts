import { join } from "node:path";
import { describe, expect, it } from "@effect/vitest";
import { Effect, FileSystem, Layer } from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { Annotations } from "../src/action/Annotations.js";
import { reachable, run } from "../src/actions/android-app-changes/workflow.js";
import {
  inDirectory,
  initRepo,
  platformLayer,
  tempDirectory,
  withEnv,
} from "./support.js";

// Trailing commas and all, as Bun writes it
const lock = `{
  "lockfileVersion": 1,
  "workspaces": {
    "packages/android": {
      "name": "@app/android",
      "dependencies": { "ui": "1.0.0", },
      "devDependencies": { "linter": "1.0.0", },
    },
  },
  "packages": {
    "shared": ["shared@1.0.0", "", {}, "sha512-a"],
    "linter": ["linter@1.0.0", "", {}, "sha512-b"],
    "ui": ["ui@1.0.0", "", {
      "dependencies": { "shared": "2.0.0" },
      "peerDependencies": { "lit": "3.0.0", "vite": "8.0.0" },
      "optionalPeers": ["vite"],
    }, "sha512-c"],
    "ui/shared": ["shared@2.0.0", "", {}, "sha512-d"],
    "lit": ["lit@3.0.0", "", {}, "sha512-e"],
    "vite": ["vite@8.0.0", "", {}, "sha512-f"],
  },
}`;

describe("android-app-changes", () => {
  it.effect("walks nested keys and leaves optional peers out", () =>
    Effect.gen(function* () {
      const found = yield* reachable(lock, "packages/android");

      expect([...found]).toEqual(["ui@1.0.0", "shared@2.0.0", "lit@3.0.0"]);
    }),
  );

  it.effect("publishes with a warning when the baseline tag is missing", () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const root = yield* tempDirectory("android-app-changes-");
      const output = join(root, "output");

      yield* initRepo(root);
      yield* inDirectory(root);
      yield* withEnv("GITHUB_OUTPUT", output);
      yield* withEnv("GITHUB_STEP_SUMMARY", join(root, "summary"));

      yield* run({
        "index-url": "https://fdroid.example/index-v2.json",
        "app-id": "dev.example.app",
        paths: "packages/android",
        workspace: "packages/android",
        "release-tag": "0.2.0",
      });

      const annotations = yield* Annotations.TestService;

      expect((yield* annotations.lines()).join("")).toContain(
        "there's no 0.1.0 tag",
      );
      expect(yield* fs.readFileString(output)).toContain("\ntrue\n");
    }).pipe(
      Effect.provide(
        Layer.mergeAll(
          platformLayer,
          Annotations.testLayer,
          Layer.succeed(
            HttpClient.HttpClient,
            HttpClient.make((request) =>
              Effect.succeed(
                HttpClientResponse.fromWeb(
                  request,
                  Response.json({
                    packages: {
                      "dev.example.app": {
                        versions: {
                          a: {
                            manifest: {
                              versionName: "0.1.0",
                              versionCode: 100,
                            },
                          },
                        },
                      },
                    },
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
});
