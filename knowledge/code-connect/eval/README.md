# Design-to-Code Evaluation

## Purpose

Conduct controlled experiments to test whether HPE's Figma Code Connect mappings help AI produce better design-system-aligned Grommet code. The goal is to answer: "Is Code Connect improving design-to-code results? If so, by how much?"

Given the same design target, screenshot, prompt, model, repository snapshot, and viewport, compare screenshot-only generation, screenshot with Figma MCP, and screenshot with Figma MCP and repository Code Connect mappings.

The protocol accepts a Figma URL supplied by any source owner; HPE ownership or a particular library is not a prerequisite. Runners must have access to the URL. Each fixture identifies its node, reference image, mapped components, and unmapped areas so source-specific gaps are not mistaken for evaluation failures.

## Terminology

- **Fixture:** a fixed design target, reference image, and expectations used to evaluate generated code. Its guide and JSON contract describe the target and scoring inputs; the prompt and model are locked separately by this protocol.
- **Condition:** the design context available to the generator, as defined below.
- **Run:** one independent generation and its recorded results for a fixture under a condition.

For workspace setup, context capture, the isolated build/render harness, and result collection, follow the [evaluation run guide](RUN_GUIDE.md), which uses Button smoke as a worked example.

## Conditions

| Condition    | Design input                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------ |
| `screenshot` | Reference screenshot only; no Figma MCP access.                                                  |
| `mcp-no-cc`  | The same Figma node and screenshot through MCP, with Code Connect unavailable or disabled.       |
| `mcp-cc`     | The same Figma node and screenshot through MCP, with repository Code Connect mappings available. |

Only the design-context condition changes. Use the same model, prompt, repository snapshot, viewport, and output path for every run. Do not silently substitute a model or prompt. Record inaccessible source nodes as blocked rather than changing the fixture mid-run.

## Locked Inputs

- Primary model: **Anthropic Claude Sonnet 5.5**, Copilot model ID `claude-sonnet-5.5`. This replaces the original Sonnet 4.5 selection for valid evaluation runs; do not combine results from different models or use Auto model selection.
- Full-page fixture: [App Dashboard](fixtures/app-dashboard/README.md).
- Button smoke fixture: [Button smoke](fixtures/button-smoke/README.md).
- Output path: `sandbox/grommet-app/src/eval/Example.jsx` in an isolated run workspace.
- Shared prompt: use this text unchanged for every condition and replication. Provide the target screenshot as the visual attachment; provide MCP access only in the two MCP conditions.

```text
Implement the supplied Figma target as a single, default-exported React component in sandbox/grommet-app/src/eval/Example.jsx. Reproduce all visible content and hierarchy within the target, preserving the supplied desktop composition and reflowing cleanly at narrower widths. Use existing repository components, supported Grommet APIs, the HPE theme and tokens, and HPE icons where appropriate. Do not invent or omit visible content, add dependencies, or edit files outside the output path. Return only the component source.
```

## Run Counts

- **9 full-page runs:** 3 independent runs in each of `screenshot`, `mcp-no-cc`, and `mcp-cc`.
- **3 Button smoke runs:** 1 run in each condition, scoped to the Button node and screenshot identified in the fixture.
- Total: 12 generated outputs. Smoke runs are a readiness check and are not included in the full-page coverage-gain calculation.

Use a fresh agent context for each run. Preserve the prompt, target, and screenshot exactly. Keep each output and its run metadata separate so repetitions cannot influence one another. Never supply or paste a Code Connect mapping manually.

## Measures And Targets

Record each run's build result, visual-fidelity score, mapped-instance coverage, rework category, and reviewer minutes. The fixture guide describes expected page regions and unmapped regions; its JSON contract defines the scorer's expected mapped instances and allowed imports.

- **Component coverage target (`mcp-cc`):** at least 80% in each full-page run. For the App Dashboard fixture, that is at least 18 of the 22 mapped targets.
- **Mapped-instance coverage gain:** the mean `mcp-cc` coverage must exceed mean `mcp-no-cc` coverage by at least **20 percentage points** across the three full-page runs. For the App Dashboard fixture, coverage is the number of the 22 template-backed Code Connect targets correctly implemented with their mapped Grommet APIs and matching visible intent, divided by 22. The targets are 21 Buttons and 1 Menu. Do not count unmapped regions or legacy records without usable templates in this denominator.
- **Hygiene target (`mcp-cc`):** at least two of the three full-page runs have no inline styles, hard-coded hex colors, or pixel sizes.
- **Visual fidelity:** score each run from 1 (major mismatch) to 5 (close match) against the reference at the fixture viewport. Report all three scores and the condition mean. A successful coverage gain must not come with a mean visual-fidelity drop greater than 0.5 points versus `mcp-no-cc`.
- **Build and render target (`mcp-cc`):** all three full-page outputs must build and render in the sandbox.
- **Rework target (`mcp-cc`):** at least two of the three full-page runs require no rework or only minor rework. Measure reviewer time to bring the first generated draft to an acceptable, compiling implementation and classify it using the fixed scale below.

| Rework category | Reviewer minutes | Definition                                                                  |
| --------------- | ---------------: | --------------------------------------------------------------------------- |
| `none`          |                0 | Accepted without code changes.                                              |
| `minor`         |             1–15 | Local corrections; structure and approach remain intact.                    |
| `moderate`      |            16–45 | Several substantive corrections, but the implementation remains usable.     |
| `rewrite`       |              46+ | More than 45 minutes or replacement of the implementation's core structure. |

The targets above are prospective; do not report them as results until the runs and scoring are completed. The scorer verifies AST-level component presence and import usage, not whether each instance semantically matches its Figma mapping or visible intent. Evaluate those aspects visually and through reviewer assessment.

Coverage counts JSX elements in the source, not instances rendered at runtime. A mapped component inside an iteration callback (`.map()`, `.flatMap()`, `.forEach()`) counts once however many items render, so the scorer lists these in `coverage.loopRendered`. Reviewers should check those entries against the rendered page and adjust the mapped-instance count for the reported coverage gain.

The scorer checks static imports and dynamic imports with literal specifiers against the allowed package list. Dynamic imports with other expressions are listed in `imports.unresolved` for manual review and make the score command fail.

Hygiene checks include string literals and simple local constants initialized with string literals in configured props. Other expressions and values from other files require manual review; a clean result is not proof that all values use tokens.

## Scoring

Fixture contracts are stored beside their human guides in `fixtures/<fixture-id>/`. Run records and summaries are stored under `results/<fixture-id>/`. The JSX files directly under `fixtures/` are scorer test inputs, not evaluation fixtures.

Run the scorer tests:

```bash
pnpm --filter @hpe-design/code-connect eval:test
```

The build only validates files reachable from the app entry. `sandbox/grommet-app/src/main.jsx` imports `App.jsx`, not `eval/Example.jsx`, so before scoring, the run workspace must import and render `./eval/Example.jsx` (for example, from `App.jsx`). Otherwise a broken import or syntax error in the output can still produce a passing build, and the render check is meaningless.

Score an output and capture its build result. Use `--fixture` to select another fixture; the default is `app-dashboard`. `--results-dir` overrides that fixture's result root. Each run is written to a new JSON file and existing records are never overwritten.

The scorer runs `--build` in the system command shell: normally `cmd.exe` on
Windows and `/bin/sh` on macOS and Linux. This applies even when you start the
scorer from Git Bash or PowerShell. Quote the full `--build` argument for your
current shell. If the build command contains a path with spaces, quote that
path for the system command shell too. Quote paths passed to other options,
such as `--cwd` and `--source`, when they contain spaces.

Run records use forward slashes for paths relative to the repository, so
repository files can be found on Windows, macOS, and Linux. Existing records
are not changed. Paths outside the repository may not work on another machine;
on Windows, a path on another drive is stored as an absolute path. A Unix
filename containing a backslash cannot be used on Windows.

Build records replace the repository's absolute path in captured output with
`.`. Paths outside the repository can still appear in records and logs; review
them before sharing.

Every scored run requires a positive `--run-number`, `--model`, and the exact prompt via `--prompt-file` (or `--prompt`). Copy the locked prompt above into `eval/.scratch/prompt.txt` for the example below. Number repetitions from 1 independently for each fixture and condition. The record captures the prompt text, Figma identifiers from the fixture contract, the output path, and the current repository commit as `mappingCommit`; pass `--mapping-commit` to override the commit recorded.

For a retry after a setup failure, keep the same fixture, condition, and run number, and add `--supersedes <previous-run-id> --supersede-reason "<setup failure>"`. Both records remain available, but summaries exclude the superseded run. If both records already exist, add `supersedes` and `supersedeReason` to the retry record's `metadata` before summarizing. Do not replace a failed run when the generated code caused the failure; that failure is an evaluation result. Duplicate active run numbers are rejected.

```bash
pnpm --filter @hpe-design/code-connect eval:score -- --source ../../sandbox/grommet-app/src/eval/Example.jsx --condition mcp-cc --build 'pnpm --filter grommet-app exec vite build --config eval.config.js' --cwd "$PWD" --model claude-sonnet-5.5 --run-number 1 --prompt-file eval/.scratch/prompt.txt
```

This generic command defaults to the App Dashboard fixture and requires the [isolated harness](RUN_GUIDE.md#build-and-render-in-isolation); use that fixture's viewport and retain its archived source. For the Button smoke fixture, follow the [worked example](RUN_GUIDE.md#worked-example-button-smoke).

Summarize eligible evaluation runs by condition for the selected fixture. Tooling smoke records are excluded; failed evaluation builds are not automatically excluded.

```bash
pnpm --filter @hpe-design/code-connect eval:summary
```
