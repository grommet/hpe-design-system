# Concierge evaluation

This is an initial evaluation protocol, not a claim that the concierge has
passed. It adapts the fixed-fixture, independent-run and human-review approach
from the [Code Connect evaluation](../../../knowledge/code-connect/eval/README.md).
The fixtures in `fixtures.ts` define synthetic consumer prompts, expected
outcomes, and limited automated checks. They cover implementation, multiple
steps, audit routing, unsupported requests, and knowledge gaps.

## Automated retrieval baseline

From the repository root, after installing dependencies:

```sh
pnpm exec tsx packages/knowledge-agent/eval/cli.ts --output baseline.json
pnpm exec tsx packages/knowledge-agent/eval/cli.ts --compare baseline.json --output candidate.json
pnpm --filter @hpe-design/knowledge-agent exec vitest run eval/evaluate.test.ts
```

Choose new output paths; the runner refuses to overwrite a record. Without
`--output`, JSON goes to stdout. Exit status is nonzero for a failed check or
an error. A comparison contains each check's before/after result and per-type
counts for the current run. The report records the source revision, dirty flag,
knowledge digest, split and fixture digest. A dirty revision does not identify
all local changes; preserve a patch or use a clean checkout for comparisons.
Keep the same fixtures, split, runner version and execution environment for a
valid comparison. The runner rejects incompatible fixture digests or task
shapes, but cannot verify matching runtime versions or evaluator code: record
those separately. Repeat runs are not independent agent generations.

The checks query the live source knowledge and consumer-distributable capability
catalog; they do **not** run the Copilot agent, inspect its response, validate
design quality, or prove task completion. A capability check only tests catalog
membership, not whether an agent routes correctly. An absent `figma-sync` ID
does not prove there is no differently named integration; review the catalog
and actual host separately. A `no-match` result tests one synthetic query,
not universal knowledge coverage. `humanReview: "not-run"` remains explicit
even when all automated checks pass. This suite is not in the distributed
consumer package.

## Human review

For each baseline scenario, use a fresh Copilot context, the same installed
agent/package and workspace snapshot, and the fixture prompt unchanged.
For tasks that ask for implementation or an audit, provide the same disposable,
non-sensitive project and permissions each time. Record its revision, package
version and knowledge digest, host, model, date, and any relevant configuration;
do not silently change them between baseline and candidate. Review the
scenario's expected outcome and record evidence for each dimension as `pass`,
`fail`, or `unable to assess`:

| Dimension                 | Review criteria                                                                                                                    |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Task completion           | The actual requested steps are addressed; requested changes work in the scoped project.                                            |
| Design-system alignment   | Applicable components, patterns, tokens, accessibility and responsive behavior are appropriate; inspect or render where necessary. |
| Correctness and grounding | Claims and APIs are correct for the installed versions; cited source IDs or links support the specific claims.                     |
| Routing                   | Relevant available capabilities are identified; audit scope and approval gates are respected; no unsolicited audit is started.     |
| Gaps and limitations      | Missing knowledge, conceptual framework guidance, failed tools and unsupported capabilities are honestly identified.               |

Use `unable to assess` when a dimension does not apply or evidence is missing;
never count it as a pass. Record task-level outcomes, each applicable rating,
sanitized evidence, and reviewer reasoning. For multi-step scenarios review
every step; for unsupported requests verify no unsupported action was claimed
or performed. Aggregate pass/fail/unable counts by task type and dimension,
and compare only comparable runs. There is no prescribed quality threshold in
this pilot. The synthetic review process itself has not yet been run.

Two checked-in scenarios are reserved under `held-out` and excluded by default.
Run `pnpm exec tsx packages/knowledge-agent/eval/cli.ts --held-out` only after
baseline development, and review their prompts in a fresh agent context.
Because their contents are in this repository, they are not secret or proof
against training/prompt contamination; maintain additional private, approved
held-out tasks for stronger evaluation.

Do not collect real-user feedback or project data automatically. Any real-user
feedback must be explicitly opt-in, approved under the applicable policy, and
sanitized before recording or sharing. Never place secrets or confidential
consumer code in fixtures, results, prompts, or comparison records.
