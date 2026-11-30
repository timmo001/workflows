import { spawn, execFileSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { isolatedGitEnv, restRelease } from "./support.js";

const releaseBundle = resolve(".github/actions/release-bun-cli/dist/index.js");

const dispatchBundle = resolve(
  ".github/actions/build-arch-package/dist/index.js",
);

const version = "20260101.0";

const sha = "0123456789abcdef0123456789abcdef01234567";

const releasesPath = "/repos/org/repo/releases";

const tagPath = `${releasesPath}/tags/${version}`;

/** A TCP server's address; only a pipe or socket server has a string one. */
const isTcpAddress = (
  address: AddressInfo | string | null,
): address is AddressInfo => address !== null && Object(address) === address;

/** A request as the fake GitHub API saw it. */
interface ApiCall {
  readonly method: string;
  readonly path: string;
  readonly authorization: string | undefined;
  readonly body: string;
}

/** A fake GitHub API that has the release, unless `missing`, and fails the requests `fail` names. */
const fakeApi = async () => {
  const calls: ApiCall[] = [];

  const settings = {
    fail: "",
    addAsset: "",
  };

  const server = createServer((request, response) => {
    let body = "";
    request.on("data", (chunk: Buffer) => {
      body += chunk.toString();
    });
    request.on("end", () => {
      const method = request.method ?? "GET";
      const path = request.url ?? "/";

      calls.push({
        method,
        path,
        authorization: request.headers.authorization,
        body,
      });

      const failing =
        (settings.fail === "view" && method === "GET") ||
        (settings.fail === "create" && method === "POST") ||
        (settings.fail === "edit" && method === "PATCH") ||
        settings.fail === "api";

      if (failing) {
        response.writeHead(500, { "content-type": "application/json" });
        response.end(JSON.stringify({ message: "Server Error" }));

        return;
      }

      if (method === "PATCH" && settings.addAsset !== "")
        writeFileSync(settings.addAsset, "asset");

      if (path.endsWith("/dispatches")) {
        response.writeHead(204);
        response.end();

        return;
      }

      response.writeHead(method === "POST" ? 201 : 200, {
        "content-type": "application/json",
      });
      response.end(JSON.stringify(restRelease(version)));
    });
  });

  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  const address = server.address();

  if (!isTcpAddress(address))
    throw new Error("The fake GitHub API has no port");

  return {
    url: `http://127.0.0.1:${address.port}`,
    calls,
    settings,
    close: () => new Promise<void>((done) => server.close(() => done())),
  };
};

const fixture = async () => {
  const root = mkdtempSync(join(tmpdir(), "github-action-runtime-"));
  const bin = join(root, "bin");
  mkdirSync(bin);
  mkdirSync(join(root, "assets"));
  writeFileSync(join(root, "assets", "asset with spaces.tar.gz"), "asset");
  writeFileSync(join(root, "assets", "SHA256SUMS"), "checksum");
  writeFileSync(join(root, "assets", ".hidden"), "hidden");
  writeFileSync(
    join(bin, "gh"),
    `#!/bin/bash
set -euo pipefail
printf '%s\\0' "$@" >> "$GH_TRACE"
printf '\\0' >> "$GH_TRACE"
printf '%s\\n' "$PWD" "$GH_TOKEN" "$GITHUB_TOKEN" "$INHERITED_VALUE" >> "$GH_CONTEXT"
printf '%s stdout\\n' "$2"
printf '%s stderr\\n' "$2" >&2
if [[ "$2" == "$GH_FAIL" ]]; then exit 17; fi
`,
  );
  chmodSync(join(bin, "gh"), 0o755);
  const api = await fakeApi();

  const env = {
    ...process.env,
    ...isolatedGitEnv,
    LC_ALL: "C",
    PATH: `${bin}:${process.env.PATH}`,
    GH_TOKEN: "fixture-gh-token",
    GITHUB_TOKEN: "fixture-github-token",
    GH_CONFIG_DIR: join(root, "gh-config"),
    GH_REPO: "org/repo",
    GITHUB_API_URL: api.url,
    GH_TRACE: join(root, "trace"),
    GH_CONTEXT: join(root, "context"),
    GH_FAIL: "",
    INHERITED_VALUE: "inherited",
    INPUT_STAGE: "publish-release",
    INPUT_ASSETROOT: "assets",
    INPUT_RELEASEVERSION: version,
    INPUT_SOURCESHA: sha,
    INPUT_EXISTINGRELEASE: "false",
    INPUT_PRERELEASE: "true",
  };

  return {
    root,
    env,
    api,
    git: (args: string[]) =>
      execFileSync("git", args, { cwd: root, encoding: "utf8", env }).trim(),
    // Async, so the fake API in this process can answer while the action runs.
    run: (runtime: string, bundle: string) =>
      new Promise<{ status: number | null; stdout: string; stderr: string }>(
        (done, fail) => {
          const child = spawn(runtime, [bundle], { cwd: root, env });
          let stdout = "";
          let stderr = "";
          child.stdout.on("data", (chunk: Buffer) => {
            stdout += chunk.toString();
          });
          child.stderr.on("data", (chunk: Buffer) => {
            stderr += chunk.toString();
          });
          const timer = setTimeout(() => child.kill(), 10_000);
          child.on("error", fail);
          child.on("close", (status) => {
            clearTimeout(timer);
            done({ status, stdout, stderr });
          });
        },
      ),
    calls: () =>
      existsSync(env.GH_TRACE)
        ? readFileSync(env.GH_TRACE, "utf8")
            .split("\0\0")
            .filter(Boolean)
            .map((call) => call.split("\0"))
        : [],
    requests: () => api.calls.map(({ method, path }) => `${method} ${path}`),
    cleanup: async () => {
      await api.close();
      rmSync(root, { recursive: true, force: true });
    },
  };
};

const initRepo = (test: Awaited<ReturnType<typeof fixture>>) => {
  test.git(["init", "-b", "main"]);
  test.git([
    "-c",
    "user.name=Test",
    "-c",
    "user.email=test@example.com",
    "commit",
    "--allow-empty",
    "-m",
    "fixture",
  ]);
  test.env.INPUT_SOURCESHA = test.git(["rev-parse", "HEAD"]);
};

const upload = (...assets: string[]) => [
  "release",
  "upload",
  version,
  ...assets,
  "--repo",
  "org/repo",
  "--clobber",
];

describe.each(["node", "bun"])("GitHub action bundles on %s", (runtime) => {
  it.each(["true", "false"])(
    "creates a release with prerelease=%s, then uploads literal asset arguments",
    async (prerelease) => {
      const test = await fixture();

      try {
        initRepo(test);
        test.env.INPUT_PRERELEASE = prerelease;
        writeFileSync(join(test.root, "assets", "newline\nasset"), "asset");
        const result = await test.run(runtime, releaseBundle);
        expect(result.status).toBe(0);
        expect(test.requests()).toEqual([`POST ${releasesPath}`]);
        expect(test.api.calls[0]?.authorization).toBe(
          "Bearer fixture-gh-token",
        );
        expect(JSON.parse(test.api.calls[0]?.body ?? "")).toEqual({
          tag_name: version,
          name: version,
          body: `Rolling release ${version} from commit ${test.env.INPUT_SOURCESHA}.`,
          target_commitish: test.env.INPUT_SOURCESHA,
          prerelease: prerelease === "true",
        });
        expect(test.calls()).toEqual([
          upload(
            "assets/SHA256SUMS",
            "assets/asset with spaces.tar.gz",
            "assets/newline\nasset",
          ),
        ]);
        // Successful gh output is captured, not echoed.
        expect(result.stdout).toBe("");
        expect(result.stderr).toBe("");
        expect(readFileSync(test.env.GH_CONTEXT, "utf8")).toBe(
          `${test.root}\nfixture-gh-token\nfixture-github-token\ninherited\n`,
        );
      } finally {
        await test.cleanup();
      }
    },
  );

  it("uploads to an explicitly existing release without a local tag or edit", async () => {
    const test = await fixture();

    try {
      test.env.INPUT_EXISTINGRELEASE = "true";
      const result = await test.run(runtime, releaseBundle);
      expect(result.status).toBe(0);
      expect(test.requests()).toEqual([`GET ${tagPath}`]);
      expect(test.calls()).toEqual([
        upload("assets/SHA256SUMS", "assets/asset with spaces.tar.gz"),
      ]);
      expect(result.stdout).toBe("");
      expect(result.stderr).toBe("");
    } finally {
      await test.cleanup();
    }
  });

  it("checks the tag before probing, then edits before enumerating upload assets", async () => {
    const test = await fixture();

    try {
      initRepo(test);
      test.git(["tag", version]);
      test.env.INPUT_PRERELEASE = "false";
      test.api.settings.addAsset = join(test.root, "assets", "after-edit");
      const result = await test.run(runtime, releaseBundle);
      expect(result.status).toBe(0);
      expect(test.requests()).toEqual([
        `GET ${tagPath}`,
        `GET ${tagPath}`,
        `PATCH ${releasesPath}/1`,
      ]);
      expect(JSON.parse(test.api.calls[2]?.body ?? "")).toEqual({
        name: version,
        body: `Rolling release ${version} from commit ${test.env.INPUT_SOURCESHA}.`,
        target_commitish: test.env.INPUT_SOURCESHA,
        prerelease: false,
      });
      expect(test.calls()).toEqual([
        upload(
          "assets/SHA256SUMS",
          "assets/after-edit",
          "assets/asset with spaces.tar.gz",
        ),
      ]);
      expect(result.stdout).toBe("");
      expect(result.stderr).toBe("");
    } finally {
      await test.cleanup();
    }
  });

  it("creates after a same-commit release probe fails", async () => {
    const test = await fixture();

    try {
      initRepo(test);
      test.git(["tag", version]);
      test.api.settings.fail = "view";
      const result = await test.run(runtime, releaseBundle);
      expect(result.status).toBe(0);
      expect(test.requests()).toEqual([
        `GET ${tagPath}`,
        `POST ${releasesPath}`,
      ]);
      expect(test.calls().map((call) => call[1])).toEqual(["upload"]);
      expect(result.stdout).toBe("");
      expect(result.stderr).toBe("");
    } finally {
      await test.cleanup();
    }
  });

  it.each([
    { failing: "view", requests: [`GET ${tagPath}`] },
    { failing: "create", requests: [`POST ${releasesPath}`] },
    {
      failing: "edit",
      requests: [`GET ${tagPath}`, `GET ${tagPath}`, `PATCH ${releasesPath}/1`],
    },
  ])(
    "stops on a $failing failure without retrying it",
    async ({ failing, requests }) => {
      const test = await fixture();

      try {
        initRepo(test);

        if (failing === "edit") test.git(["tag", version]);

        if (failing === "view") test.env.INPUT_EXISTINGRELEASE = "true";
        test.api.settings.fail = failing;
        const result = await test.run(runtime, releaseBundle);
        expect(result.status).toBe(1);
        expect(test.requests()).toEqual(requests);
        expect(test.calls()).toEqual([]);
        expect(result.stdout).toContain(
          "::error title=Command failed::Server Error (HTTP 500): publish GitHub release",
        );
      } finally {
        await test.cleanup();
      }
    },
  );

  it("stops on an upload failure and shows gh's stderr", async () => {
    const test = await fixture();

    try {
      test.env.INPUT_EXISTINGRELEASE = "true";
      test.env.GH_FAIL = "upload";
      const result = await test.run(runtime, releaseBundle);
      expect(result.status).toBe(1);
      expect(test.calls().map((call) => call[1])).toEqual(["upload"]);
      expect(result.stdout).toContain(
        "::error title=Command failed::upload stderr",
      );
      expect(result.stderr).toContain("upload stderr\n");
    } finally {
      await test.cleanup();
    }
  });

  it("rejects a mismatched tag before reaching GitHub", async () => {
    const test = await fixture();

    try {
      initRepo(test);
      test.git(["tag", version]);
      test.env.INPUT_SOURCESHA = sha;
      const result = await test.run(runtime, releaseBundle);
      expect(result.status).toBe(1);
      expect(test.calls()).toEqual([]);
      expect(test.requests()).toEqual([]);
      expect(result.stdout).toContain(
        `::error title=Command failed::Release tag ${version} already points to another commit.`,
      );
      expect(result.stderr).toBe(
        `Release tag ${version} already points to another commit.\n`,
      );
    } finally {
      await test.cleanup();
    }
  });

  it("retains Bash's unmatched asset glob", async () => {
    const test = await fixture();

    try {
      test.env.INPUT_EXISTINGRELEASE = "true";
      test.env.INPUT_ASSETROOT = "missing assets";
      const result = await test.run(runtime, releaseBundle);
      expect(result.status).toBe(0);
      expect(test.calls()).toEqual([upload("missing assets/*")]);
    } finally {
      await test.cleanup();
    }
  });

  it.each([false, true])(
    "sends a single dispatch POST with a JSON body (failure=%s)",
    async (fail) => {
      const test = await fixture();

      try {
        const env = Object.assign(test.env, {
          INPUT_STAGE: "dispatch",
          INPUT_PACKAGENAME: "example-git",
          INPUT_SOURCEREPOSITORY: "timmo001/example",
          INPUT_SOURCERUNID: "123",
          INPUT_ARTIFACTNAME: 'candidate "quote"\n$(touch should-not-exist)',
        });

        if (fail) test.api.settings.fail = "api";
        const result = await test.run(runtime, dispatchBundle);
        expect(result.status).toBe(fail ? 1 : 0);
        expect(test.requests()).toEqual([
          "POST /repos/timmo001/arch-repo/dispatches",
        ]);
        expect(test.calls()).toEqual([]);
        expect(JSON.parse(test.api.calls[0]?.body ?? "")).toEqual({
          event_type: "publish-package",
          client_payload: {
            artifact_name: env.INPUT_ARTIFACTNAME,
            package: env.INPUT_PACKAGENAME,
            source_repository: env.INPUT_SOURCEREPOSITORY,
            source_run_id: env.INPUT_SOURCERUNID,
            source_sha: sha,
          },
        });
        expect(existsSync(join(test.root, "should-not-exist"))).toBe(false);
        expect(result.stderr).toBe("");

        if (fail) {
          expect(result.stdout).toContain(
            "::error title=Command failed::Server Error (HTTP 500): dispatch the arch-repo build",
          );
        } else expect(result.stdout).toBe("");
      } finally {
        await test.cleanup();
      }
    },
  );
});
