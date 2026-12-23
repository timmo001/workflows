---
name: effect-gh
description: Use @timmo001/effect-gh for GitHub REST and GraphQL integration in Effect TypeScript code. Apply when adding or changing GitHub API requests, repository, issue, pull request or workflow operations, uploads, retries, or migrating hand-written GitHub fetch, Octokit or gh subprocess wrappers to Effect.
compatibility: Requires TypeScript, @timmo001/effect-gh with its compatible Effect peer, and a GitHub token. The main entry uses fetch. Every token layer needs a FileSystem for uploads, such as NodeServices.layer. Only Auth.layerFromGhCli and the @timmo001/effect-gh/cli subpath need the GitHub CLI and a ChildProcessSpawner. Consumers choose the runtime and platform.
---

# Effect GH

Prefer `@timmo001/effect-gh` when an Effect application needs GitHub's REST or
GraphQL APIs. Use its `GitHub` service and operations instead of rebuilding
requests, authentication, pagination, JSON decoding, rate-limit handling and
cancellation. The commands that need the `gh` executable or git live on the
`@timmo001/effect-gh/cli` subpath.

## Read the current contract

1. Inspect the consumer's manifest and lockfile for the SDK and Effect versions.
   Read the installed SDK README and declarations. If adding the dependency,
   verify its available release and peer requirements before choosing versions.
2. Read the relevant current docs before coding:
   - [README](https://github.com/timmo001/effect-gh/blob/main/README.md): setup,
     operations, errors, retries, attachments and the migration notes.
   - [Package manifest](https://github.com/timmo001/effect-gh/blob/main/package.json)
     and [exports](https://github.com/timmo001/effect-gh/blob/main/src/index.ts):
     dependency requirements and public surface.
   - [Notification example](https://github.com/timmo001/effect-gh/blob/main/examples/notifications.ts):
     nullable responses and mutations with empty output.
   - [Workflow example](https://github.com/timmo001/effect-gh/blob/main/examples/workflow-runs.ts):
     REST page envelopes and run attempts.
     These links follow development. Prefer the installed release's docs and source
     when they differ.

## Use the package

1. Choose the smallest public operation that fits. Typed operations live in
   namespaces named after their area, such as `Repository`, `Issue`,
   `IssueArtifact`, `PullRequest`, `Workflow`, `Cache`, `Secret`, `Variable`,
   `Release`, `Project`, `Gist`, `Search`, `Review`, `Comment` and
   `Discussion`; the README lists them all. Select `fields` where the operation
   takes them. Use `Graphql.query` with a data schema for other GraphQL, and
   `Api.json`, `Api.pages`, `Api.empty`, `Api.text` or `Api.headers` with a
   response schema for other REST endpoints. When something needs the `gh`
   executable, git or local files, use the `/cli` subpath rather than spawning
   `gh` yourself. Confirm signatures from the current exports.
2. Provide the `GitHub` layer from a token. Keep runtime execution at the
   application boundary:

   ```ts
   import { NodeServices } from "@effect/platform-node";
   import { Api, Auth } from "@timmo001/effect-gh";
   import { Effect, Layer, Schema } from "effect";

   const github = Auth.layerFromEnv({ timeout: "30 seconds" }).pipe(
     Layer.provide(NodeServices.layer),
   );

   const viewer = Api.json(
     { endpoint: "user", method: "GET" },
     Schema.Struct({ login: Schema.String }),
   ).pipe(Effect.provide(github));
   ```

   This constructs an effect; the caller decides when to run it. Use
   `Auth.layerFromEnv` for `GH_TOKEN` or `GITHUB_TOKEN`, `layer({ token })` with a
   `Redacted` token you hold, or `Auth.layerFromGhCli` to reuse a signed-in
   `gh` (which also needs a `ChildProcessSpawner`). Every one of them needs a
   `FileSystem` for uploads. Never retrieve or log tokens.
   Pass `repo` as `OWNER/REPO` (or `HOST/OWNER/REPO`); there is no
   working-directory fallback. Pull requests and issues are numbers or URLs.
   A layer's token is only sent to its own host (github.com, or `baseUrl`'s), and
   a request that a `hostname`, repository or URL would send elsewhere fails with
   `GitHubInvalidOptionsError`. Build one layer for each host.

3. Preserve boundary semantics:
   - Decode JSON with a response Schema. Use `Api.text`, `Api.empty` or `Api.raw`
     for empty or non-JSON responses, and JSON request bodies.
   - Specify API methods explicitly. Paginated results are arrays of decoded
     pages; flatten only after decoding each endpoint's page shape.
   - Treat pending and failed PR checks as structured results where the
     operation supports them. Preserve genuine typed failures and Effect
     interruption.
   - Consume `Workflow.watch` and other streams as Streams. Keep their scope
     owned by the caller.
   - Keep retries explicit and bounded at a known-idempotent boundary. A failed
     mutation may already have taken effect, and `send`, `rest` and `graphql`
     never retry. Use `GitHub.retryTransient` (which waits out a rate limit up to
     `maxWait`), `isTransient`, `isRateLimited` and `RateLimit.cached` rather than
     local message lists or rate-limit caches, then map `GitHubError` into the
     consumer's own error type.
   - Upload images and videos with `attachments` on text writes or
     `Attachment.upload`. A 404 from an upload means the token can't write to the
     repository.
4. Verify the integration through the public SDK boundary. Typecheck layer and
   Schema requirements, test request construction and relevant failure paths
   against a fake `HttpClient` through `layerHttpClient`, and run the consumer's
   normal checks. When replacing an existing wrapper, account for its
   pagination, retry, timeout and error contracts rather than assuming it is a
   drop-in replacement.
