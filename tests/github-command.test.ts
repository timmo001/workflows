import { it } from "@effect/vitest";
import { Api } from "@timmo001/effect-gh";
import { Release, layer } from "@timmo001/effect-gh/cli";
import {
  ConfigProvider,
  Deferred,
  Effect,
  Fiber,
  Layer,
  Sink,
  Stream,
} from "effect";
import { ChildProcess, ChildProcessSpawner } from "effect/process";
import { afterEach, expect, vi } from "vitest";
import { NodeServices } from "@effect/platform-node";
import { GitHubCommand } from "../src/action/GitHubCommand.js";
import { fakeGitHubApi } from "./support.js";

const fakeSpawner = Effect.fn("test.fakeSpawner")(function* (
  output: (index: number) => Partial<ChildProcessSpawner.ChildProcessHandle>,
) {
  const spawned = yield* Deferred.make<void>();
  const commands: ChildProcess.Command[] = [];
  let releases = 0;

  const spawn = Effect.fn("test.spawn")(function* (
    command: ChildProcess.Command,
  ) {
    const {
      exitCode = Effect.succeed(ChildProcessSpawner.ExitCode(0)),
      exitStatus = Effect.map(exitCode, (code) => ({
        _tag: "Exited" as const,
        code,
      })),
      ...overrides
    } = output(commands.length);

    const handle = ChildProcessSpawner.makeHandle({
      pid: ChildProcessSpawner.ProcessId(1),
      exitCode,
      exitStatus,
      isRunning: Effect.succeed(false),
      kill: () => Effect.void,
      stdin: Sink.drain,
      stdout: Stream.empty,
      stderr: Stream.empty,
      all: Stream.empty,
      getInputFd: () => Sink.drain,
      getOutputFd: () => Stream.empty,
      unref: Effect.succeed(Effect.void),
      ...overrides,
    });

    return yield* Effect.acquireRelease(
      Effect.sync(() => {
        commands.push(command);

        return handle;
      }).pipe(Effect.tap(() => Deferred.succeed(spawned, undefined))),
      () =>
        Effect.sync(() => {
          releases++;
        }),
    );
  });

  return {
    spawned,
    commands,
    releases: () => releases,
    layer: Layer.succeed(
      ChildProcessSpawner.ChildProcessSpawner,
      ChildProcessSpawner.make(spawn),
    ),
  };
});

const text = (value: string) => Stream.succeed(new TextEncoder().encode(value));

afterEach(() => vi.restoreAllMocks());

it.effect(
  "reports gh's stderr as the action failure, passes options through, and does not retry",
  () =>
    Effect.gen(function* () {
      const warning = "upload failed: asset already exists\n";

      const fake = yield* fakeSpawner(() => ({
        stdout: text("upload output"),
        stderr: text(warning),
        exitCode: Effect.succeed(ChildProcessSpawner.ExitCode(17)),
      }));

      const failure = yield* GitHubCommand.run(
        "publish GitHub release",
        Release.upload(
          { tag: "literal $(touch nope)", assets: ["asset with spaces"] },
          { cwd: "/work", env: { GH_TOKEN: "fixture-token" } },
        ),
      ).pipe(
        Effect.provide(layer().pipe(Layer.provide(fake.layer))),
        Effect.flip,
      );

      expect(failure.title).toBe("Command failed");
      expect(failure.message).toBe(warning.trim());
      expect(fake.releases()).toBe(1);
      expect(fake.commands).toHaveLength(1);
      expect(fake.commands[0]).toMatchObject({
        command: "gh",
        args: [
          "release",
          "upload",
          "literal $(touch nope)",
          "asset with spaces",
        ],
        options: {
          cwd: "/work",
          extendEnv: true,
          shell: false,
          env: { GH_TOKEN: "fixture-token" },
        },
      });
    }),
);

it.effect("keeps the exit-code fallback when gh fails silently", () =>
  Effect.gen(function* () {
    const fake = yield* fakeSpawner(() => ({
      exitCode: Effect.succeed(ChildProcessSpawner.ExitCode(7)),
    }));

    const failure = yield* GitHubCommand.run(
      "publish GitHub release",
      Release.upload({ tag: "tag", assets: ["asset"] }),
    ).pipe(
      Effect.provide(layer().pipe(Layer.provide(fake.layer))),
      Effect.flip,
    );

    expect(failure.message).toBe(
      "Command failed with exit code 7: publish GitHub release",
    );
    expect(fake.commands).toHaveLength(1);
    expect(fake.releases()).toBe(1);
  }),
);

it.effect("reports GitHub's message and status without retrying", () =>
  Effect.gen(function* () {
    const api = fakeGitHubApi(() => ({
      status: 422,
      body: { message: "Validation Failed" },
    }));

    const failure = yield* GitHubCommand.run(
      "dispatch",
      Api.empty({ endpoint: "endpoint", method: "POST" }),
    ).pipe(
      Effect.provide(api.layer),
      Effect.provide(NodeServices.layer),
      Effect.flip,
    );

    expect(failure.title).toBe("Command failed");
    expect(failure.message).toBe("Validation Failed (HTTP 422): dispatch");
    expect(api.requests).toHaveLength(1);
  }),
);

it.effect("reads the token only when a request needs it", () =>
  Effect.gen(function* () {
    const failure = yield* GitHubCommand.run(
      "dispatch",
      Api.empty({ endpoint: "endpoint", method: "POST" }),
    ).pipe(Effect.provide(GitHubCommand.layer()), Effect.flip);

    expect(failure.message).toContain("GH_TOKEN");
  }).pipe(
    Effect.provide(NodeServices.layer),
    Effect.provide(ConfigProvider.layer(ConfigProvider.fromUnknown({}))),
  ),
);

it.effect(
  "interruption closes the SDK child scope without producing an action failure",
  () =>
    Effect.gen(function* () {
      const fake = yield* fakeSpawner(() => ({
        stdout: Stream.never,
        exitCode: Effect.never,
      }));

      let failed = false;

      const fiber = yield* GitHubCommand.run(
        "publish GitHub release",
        Release.upload({ tag: "tag", assets: ["asset"] }),
      ).pipe(
        Effect.provide(layer().pipe(Layer.provide(fake.layer))),
        Effect.tapError(() =>
          Effect.sync(() => {
            failed = true;
          }),
        ),
        Effect.forkChild,
      );

      yield* Deferred.await(fake.spawned);
      yield* Fiber.interrupt(fiber);
      expect(failed).toBe(false);
      expect(fake.releases()).toBe(1);
      expect(fake.commands).toHaveLength(1);
    }),
);
