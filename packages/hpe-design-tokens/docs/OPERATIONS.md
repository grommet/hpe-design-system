# hpe-design-tokens Operations Guide

This guide is for maintainers running sync tooling and release-oriented package scripts.

## Command Matrix

| Command                                                                                                                                                                           | When To Use                                                              | Mutates Remote Figma     | Output                                                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------ | --------------------------------------------------------------- |
| `pnpm sync-tokens-to-figma -- --env=<production\|test> [--dry-run] [--confirm-production] [--bootstrap] [--verbose-plan] [--write-plan <path>] [--plan-stage <stage[,stage...]>]` | Push local JSON tokens to Figma                                          | Yes (unless `--dry-run`) | stage-status and run-summary events, optional stage diff report |
| `pnpm sync-figma-to-tokens -- --env=<production\|test> --output <dir>`                                                                                                            | Pull Figma variables to local JSON for QA or updates                     | No                       | local JSON files + run-summary                                  |
| `pnpm sync-discover-figma-collection-keys -- --env=<production\|test> [--pretty] [--output <path>]`                                                                               | Discover canonical collection keys after bootstrap or during diagnostics | No                       | discovery JSON payload                                          |
| `pnpm test`                                                                                                                                                                       | Validate package unit/integration behavior                               | No                       | vitest results                                                  |
| `pnpm test:contracts`                                                                                                                                                             | Validate schema conformance for sync payloads                            | No                       | vitest results                                                  |
| `pnpm build`                                                                                                                                                                      | Rebuild token outputs                                                    | No                       | dist artifacts                                                  |
| `pnpm release-stable`                                                                                                                                                             | Stable release flow for this package                                     | No                       | release script output                                           |
| `pnpm paddingY:verify`                                                                                                                                                            | Check paddingY consistency                                               | No                       | verification report                                             |
| `pnpm paddingY:update`                                                                                                                                                            | Apply paddingY update automation                                         | No                       | updated token content                                           |

## Recommended Day-To-Day Flow

1. Validate local package behavior:

```bash
pnpm --filter hpe-design-tokens test
pnpm --filter hpe-design-tokens test:contracts
```

2. Preview sync changes in test with dry-run:

```bash
pnpm --filter hpe-design-tokens sync-tokens-to-figma -- --env=test --dry-run
```

To inspect the actual planned variable updates during dry-run:

```bash
pnpm --filter hpe-design-tokens sync-tokens-to-figma -- --env=test --dry-run --verbose-plan
```

To save the planned stage diff as JSON for review:

```bash
pnpm --filter hpe-design-tokens sync-tokens-to-figma -- --env=test --dry-run --write-plan contracts/generated/semantic-dry-run-plan.test.json
```

To limit plan output to specific stages:

```bash
pnpm --filter hpe-design-tokens sync-tokens-to-figma -- --env=test --dry-run --verbose-plan --plan-stage semantic
pnpm --filter hpe-design-tokens sync-tokens-to-figma -- --env=test --dry-run --write-plan contracts/generated/plan.test.json --plan-stage semantic,component
```

3. Apply sync in test when dry-run output is expected:

```bash
pnpm --filter hpe-design-tokens sync-tokens-to-figma -- --env=test
```

4. Pull back to a QA directory and verify expected state:

```bash
pnpm --filter hpe-design-tokens sync-figma-to-tokens -- --env=test --output tokens_qa
```

## Aliases to New Upstream Variables

A sync writes variables to a Figma file. It does not publish the file's library
or accept the update in the next file. A dry run writes nothing, so later stages
do not see the additions it plans.

A stage can alias a variable from an upstream file only after that file has
published it and the variable is already used in the stage's own file, for
example through one alias made by hand. Until then the stage fails with
`ALIAS_NOT_FOUND`.

## v3 Alpha Publishing

The existing `design-tokens-publish.yml` workflow builds the pushed head of
`hpe-design-tokens-v3.0.0-alpha` and runs the full package release preflight. It
generates a CI-only `3.0.0-alpha.<workflow-run-number>` version, validates and packs
the package, and uploads a candidate with the source commit and SHA-256 digest.
It does not commit version changes or synchronize production Figma.

Publishing is disabled until a repository administrator sets the Actions variable
`DESIGN_TOKENS_ALPHA_PUBLISH_ENABLED` to `true`. Before enabling it:

1. Review and land the workflow and its supporting scripts in the default branch and
   the protected alpha branch. A push to the alpha branch creates a candidate even
   while publication is disabled.
2. Verify the npm trusted publisher is configured for
   `grommet/hpe-design-system` and `design-tokens-publish.yml`, and permits both
   direct publishing and dist-tag management. The workflow installs npm 11.21.0
   for trusted dist-tag operations. Coordinate any npm configuration changes with
   the package administrators without disrupting the existing stable publisher.
3. Review the candidate artifact and workflow results, and obtain explicit approval
   for the first public alpha publication. Enable the variable and rerun that
   workflow, or push a new reviewed change to the alpha branch.
4. Verify the workflow summary, npm `alpha` and `latest` tags, registry tarball
   checksum, and a clean consumer install. `latest` must remain the stable release.

The publishing job first uses a temporary `ci-<run-id>` tag, verifies that the
registry tarball matches the candidate, and tests a clean consumer install before
moving `alpha`. The version is publicly accessible as soon as it is published,
even if later verification fails. npm versions cannot be overwritten or reused.
Registry reads bypass cached metadata. Publication visibility (including the
tarball URL and temporary tag), `alpha` promotion, and temporary-tag removal are
each polled every 10 seconds for up to five minutes of waiting, with a 30-second
timeout per HTTP request. Pending checks are logged; exhausted checks fail the job
rather than reporting success before the registry reflects the change.
An older successful run cannot move `alpha` backward; runs serialize tag updates
and compare recorded source-commit ancestry, not workflow completion order.
GitHub queues at most 100 pending jobs in this concurrency group, so inspect
canceled runs and rerun them as needed. A push containing multiple commits
produces a candidate for the pushed head, not one candidate per commit.

If publication fails, inspect the workflow log and retained candidate evidence.
Rerun the failed job to reuse its original artifact. An existing version is reused
only when its registry tarball matches that artifact; a mismatch fails and requires
maintainer investigation, not a forced tag update. If failure occurred after
publishing, the temporary tag may remain until a successful retry. If preflight
fails, the previous `alpha` remains available. Cleanup only removes the current
run's temporary tag; it does not prune tags left by other failed runs. Recover
those runs individually or have an npm maintainer remove their temporary tags
after reviewing the associated evidence. When v3 alpha distribution ends,
disable the repository variable and have an npm maintainer remove the `alpha` tag
and any remaining temporary tags after checking their associated workflow runs.

Consumers can use `npm install --save-exact hpe-design-tokens@alpha` (or
`pnpm add --save-exact hpe-design-tokens@alpha`) to pin the current alpha, and
rerun it deliberately to refresh the dependency and lockfile. Do not rely on
prerelease ranges to identify the newest source commit: GitHub can assign run
numbers out of commit order. Workflow candidate artifacts and summaries map
versions to commits and digests; artifacts are retained for 90 days.

The trusted publisher is configured by workflow filename without a GitHub Actions
environment. Alpha branch protection and workflow event checks do not prevent
someone who can run a modified matching workflow from another branch from using
the same npm publication authority. This is the existing accepted trust model;
the publisher's npm authority is not restricted to the alpha tag.

NOTE: This trust model is a temporary compromise. When GitHub Actions environments are
available, configure a branch-restricted environment and require it in the npm
trusted publisher configuration. Environments are currently unavailable to the
organization; an account or plan update may be required. Confirm availability
with an organization administrator; see GitHub's
[environment documentation](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).

## Release Runbook

The release process uses Changesets for version and changelog preparation. GitHub and NPM
publication remain protected operations and must not be performed from a local clone.

### 1. Prepare the release PR

For every user-visible token package change, add a Changeset using the policy in
`../../.changeset/README.md`. After the change reaches `master`, the
`Prepare design tokens release PR` workflow creates or updates a PR that runs
`pnpm exec changeset version`.

Review the generated package version and `CHANGELOG.md` before merging that PR. The review must
confirm token impact, semantic-version classification, migration guidance, and the generated
release notes.

#### Release PR aggregation

The `Prepare design tokens release PR` workflow is triggered by a push to `master` that changes
one of its configured paths. A merged pull request is therefore an indirect trigger: GitHub
starts the workflow from the resulting push to `master`, rather than from the pull request event
itself.

The workflow maintains one aggregate release PR for pending Changesets. It does not create a new
release PR for every token pull request:

1. A token pull request is merged with a Changeset.
2. The workflow creates or updates the aggregate release PR.
3. Additional token pull requests can be merged with Changesets.
4. Each resulting push reruns the workflow and adds those pending Changesets to the same release
   PR, updating its version and `CHANGELOG.md`.
5. When the aggregate release PR is merged, `changeset version` consumes the Changesets and the
   release cycle is complete for that group of changes.
6. The next token pull request with a Changeset starts the next release cycle.

The workflow can still run when matching files change without a pending Changeset. The
Changesets action should then leave the release PR unchanged or report that there is nothing to
version. The pull-request Changeset check remains the control that requires a Changeset for
token values, contracts, and published package metadata. For implementation changes, it compares
the published `dist` artifacts generated from the pull request merge base and head revisions.
It also performs this comparison for root dependency-graph changes to `package.json`,
`pnpm-lock.yaml`, or `pnpm-workspace.yaml`; each revision is installed with its own dependency
graph, and a Changeset is required only when the artifacts differ. The version and changelog
update generated by the release workflow is exempt because it consumes the pending Changeset and
is created by GitHub Actions.

```mermaid
flowchart TD
   A[Token PR A merged to master<br/>with Changeset] --> C[Release PR workflow runs]
   B[Token PR B merged to master<br/>with Changeset] --> D[Release PR workflow runs]
   C --> E{Aggregate release PR exists?}
   D --> E
   E -- No --> F[Create release PR<br/>with version and changelog]
   E -- Yes --> G[Update existing release PR<br/>with pending Changesets]
   F --> H[Maintainer reviews aggregate release PR]
   G --> H
   H --> I[Release PR merged]
   I --> J[Changesets consumed<br/>release cycle complete]
   J --> K[Next Changeset starts next cycle]
```

### 2. Run candidate preflight

Before merging the version PR, review its Changesets-derived version and changelog. After the
version PR is merged, run `HPE Design Tokens Release Preflight` manually with the approved
commit or branch. The workflow builds the package, runs package tests, validates generated
exports and package metadata, and uploads one candidate tarball. At this point the Changesets
have already been consumed by the version PR.

The equivalent local checks are:

```bash
pnpm --filter hpe-design-tokens release:preflight
pnpm --filter hpe-design-tokens release:validate -- --version=<X.Y.Z>
pnpm --filter hpe-design-tokens release:pack
```

Do not continue if the candidate version, changelog heading, generated exports, or tarball
contents do not match the approved release.

For the detailed reviewer procedure, including local checks, Changeset enforcement tests,
candidate smoke tests, publisher negative paths, and rerun testing, see
[Release Testing](./RELEASE-TESTING.md).

### 3. Publish through the two-stage GitHub Actions handoff

Run `Release hpe-design-tokens` manually with:

- `ref`: the approved commit or branch.
- `version`: the exact version from `package.json`.
- Record the candidate workflow run ID and the checked-out commit SHA from the candidate
  `release-metadata.json` artifact. Do not use the workflow run's `head_sha` when the workflow is
  dispatched on `master` with a separate commit supplied through `ref`.

Have a second maintainer review the candidate artifact, version, changelog, test results, and
stable-sync result. Then manually dispatch `Publish hpe-design-tokens` from the default branch
with:

- `candidate_run_id`: the successful candidate workflow run ID.
- `version`: the exact candidate version.
- `commit_sha`: the exact candidate commit SHA.

The publisher verifies the candidate run and immutable artifact before using npm trusted publishing via GitHub OIDC, then
publishes the artifact to NPM with provenance, verifies the registry version and a clean consumer
install, compares the registry tarball checksum with the approved candidate tarball, and
publishes the GitHub release. Release notes and Slack highlights are extracted from
the changelog inside the immutable candidate tarball; publication stops if the requested version
section is missing or empty. It uploads release notes and a Slack announcement draft as workflow
evidence. A maintainer must post the Slack announcement manually.

#### One-Time Repository Configuration

Before the first publication, a repository administrator must confirm:

- [ ] The repository contains the candidate and publish workflows on the default branch.
- [ ] Configure npm trusted publishing via GitHub OIDC for package `hpe-design-tokens`, repository `grommet/hpe-design-system`, workflow `.github/workflows/design-tokens-publish.yml`, and default branch `master`; configure any required npm environment. No NPM token is required after migration, and a stage-only token is incompatible with this direct `npm publish` workflow.
- [ ] Actions are allowed to create contents and releases for this repository.
- [ ] The package is public on NPM and `latest` is the intended distribution tag.
- [ ] NPM provenance is enabled for the package and organization policy permits it.
- [ ] `Update design-tokens-stable` has completed successfully for the approved commit.

Run the candidate workflow once and inspect the candidate tarball and workflow evidence. Only
after that smoke run passes should a maintainer dispatch the publish workflow. Prefer an
immutable commit SHA for the candidate `ref`; the publisher always requires that exact SHA.

### 4. Handle partial failures

- Candidate failure: fix the version, changelog, build, or test issue and rerun preflight.
- Existing tag: stop and compare the tag target with the approved commit; do not force-move it.
- NPM publication failure after draft creation: inspect the draft release and rerun the publish
  workflow with the same candidate run ID, immutable commit SHA, and version. The workflow
  reuses a matching draft and rejects a published or conflicting release. If the NPM version
  already exists, it verifies that registry artifact before completing the release.
- Registry verification failure: wait for propagation, then verify the exact version and tarball
  before publishing the GitHub release.
- Figma or stable-branch failure: record and recover that side effect separately; it must not
  be silently treated as evidence that NPM publication completed.

## Bootstrap Runbook (Fresh Figma Files)

Use only when collection keys are not established yet.

Prerequisites:

- [ ] Fresh Figma files created
- [ ] Figma file keys added to .env

1. First push in bootstrap mode:

```bash
pnpm --filter hpe-design-tokens sync-tokens-to-figma -- --env=test --bootstrap
```

2. Discover assigned keys:

```bash
pnpm --filter hpe-design-tokens sync-discover-figma-collection-keys -- --env=test --pretty --output contracts/generated/figma-collection-key-discovery.test.json
```

3. Populate `TEST_FIGMA_*_COLLECTION_KEY` values in `.env`.
4. Re-run without bootstrap and continue normal operations.

Policy: do not use bootstrap for routine production syncs.

## Troubleshooting Quick Reference

- `PREFLIGHT_FAILED`
  - Cause: collection key mismatch, guardrail failure, or invalid cross-file references.
  - Actions: verify `--env`, ensure expected collection keys are correct, and inspect reference validation output.

- `ALIAS_NOT_FOUND`
  - Cause: alias target is missing from resolved lookup.
  - Actions: verify canonical token paths, upstream dependency file state, and stage ordering assumptions.

- `ALIAS_COLLISION`
  - Cause: duplicate alias candidates after normalization.
  - Actions: resolve duplicate naming and rerun stage.

- Production mutation blocked
  - Local: add `--confirm-production`.
  - CI: set `ALLOW_PRODUCTION_WRITES=true`.

See `../contracts/figma-sync-failure-codes.md` for full error semantics.

## Machine-Readable Outputs

Primary events emitted by sync scripts:

- `preflight-validation`
- `stage-status`
- `run-summary`

Optional human-readable / file outputs for push planning diagnostics:

- `--verbose-plan`: print per-stage planned variable changes as formatted JSON (typically used with `--dry-run`).
- `--write-plan <path>`: write a `planned-stage-diff` JSON report with the per-stage payload details (available in both `--dry-run` and mutating runs).
- `--plan-stage <stage[,stage...]>`: filter plan output to one or more stages (`primitive`, `semantic`, `component`) for both `--verbose-plan` and `--write-plan`.
- `planned-stage-diff` is a plan artifact. Use the final `run-summary` event (`mutationsApplied`) to determine whether writes actually occurred.

Schemas and contracts:

- `../contracts/schemas/`
- `../contracts/figma-sync-cli-contract.md`
- `../contracts/figma-sync-failure-codes.md`
