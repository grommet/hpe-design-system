# Evaluation Run Guide

Use this guide to run the test, save evidence, build and display the results, and score them. The [evaluation protocol](README.md) is the source of truth for the conditions, model, prompt, number of runs, and scoring targets.

## Worked example: Button smoke

Start with the [Button smoke fixture](fixtures/button-smoke/README.md). It uses frame `2133:694` and the mapped Button target `2133:695`. Its reference image and fixture contract are in `fixtures/button-smoke/`.

Run each condition once. For each run, start a new chat in a clean, separate workspace at the same repository commit. Use the same model, locked prompt, output path, viewport, and reference image. Do not let the agent see another run's output or context.

For another fixture, use its guide and contract to find its target URL and node, reference image, expected connected snippets, viewport, and result paths. Keep the shared prompt unchanged. Use a fresh workspace and chat for each run. The Button smoke test needs one valid run per condition; the full-page test needs three.

## Choose a client

You can use any client that supports the steps below. You must save evidence that shows each step worked:

- Select `claude-sonnet-5.5` directly, not Auto.
- Turn off Figma MCP tools for the `screenshot` run and turn them on for the MCP runs. The client's tool list must show whether they are available. A chat message alone is not enough.
- Start a new chat in a chosen workspace without memory of earlier runs.
- Save the tool-call inputs and raw results the agent received. See [Capture received context](#capture-received-context).

The team usually uses Copilot in VS Code or the GitHub Copilot app. Record the client and version in `context.json`. If your client cannot meet these requirements, mark the attempt as blocked. Do not use a substitute setup.

### VS Code (Copilot Chat)

Turn Figma tools on or off before starting each chat:

1. Open the Command Palette and run **Chat: Open Customizations**. You can also select **Open Customizations** in the Chat view title bar.
2. Select **Tools**. Select the Figma MCP tool group to turn it on, or deselect it to turn it off. Expand the group to check tools such as `get_design_context`.
3. Start a new chat. Before sending anything, check that the Figma tools are listed for an MCP run or absent for a screenshot run.

VS Code keeps these tool choices across windows, profiles, and chats. They are not limited to one chat. Check which session and host you are changing, and run one condition at a time. Turn the Figma tools back on after the `screenshot` run.

### GitHub Copilot app and other clients

Use your client's controls to meet the same requirements. The steps for the GitHub Copilot app have not yet been verified for this guide. Add them here once they have been checked.

## Choose a shell

The commands in the main steps use Bash. Bash is available on macOS and Linux.
Windows users can also use Git Bash or WSL, but these steps have not yet been
verified in either one.

If you use PowerShell, follow the same steps but use the
[PowerShell commands](#powershell-commands) in place of the Bash commands. The
PowerShell steps have not yet been verified on Windows.

## Prepare each run

Check that your client meets the requirements above. Sign in to Figma before starting. Use the repository's pinned pnpm version and check that dependencies are available. If a new worktree is missing dependencies, run `pnpm install --frozen-lockfile` at its root.

1. Choose one full repository commit SHA for the whole batch. It must include the fixture and scorer. Record it before you generate code, and use it for every condition.
2. Create a detached worktree for each condition. From the repository root, replace `<commit-sha>` with your chosen SHA, then run:

   ```bash
   SNAPSHOT=<commit-sha>
   git worktree add --detach ../hpe-eval-screenshot "$SNAPSHOT"
   git worktree add --detach ../hpe-eval-mcp-no-cc "$SNAPSHOT"
   git worktree add --detach ../hpe-eval-mcp-cc "$SNAPSHOT"
   ```

   Use paths that do not already exist. Do not overwrite existing worktrees. Choose a commit without earlier test outputs or context. Keep the other workspaces and result archives outside the workspace the agent can access.
3. Open only the current condition's worktree. Set its tools as described below, then start a new chat. Select `claude-sonnet-5.5`. Do not reuse a chat or attach another run's output.
4. Attach `knowledge/code-connect/eval/fixtures/button-smoke/assets/button-primary-small.png` in every condition. For the MCP conditions, also provide the [mapped target URL](https://www.figma.com/design/HDckqS2MWhINfC8EIQPMV1/HPE-Design-System-Components-V2?node-id=2133-695). Do not give the agent the expected snippet from the fixture guide or open a local mapping as design input.
5. Follow the condition steps below, then send the shared prompt unchanged. Keep setup instructions and the attachment or URL separate from the locked prompt. Save both in the transcript.
6. Save the first generated `Example.jsx` without changes. After generation, the person running the test—not the generation agent—adds the temporary harness. If the client returns source without writing the file, save it exactly as returned at the locked output path.

All commands below run from the condition worktree root unless stated otherwise.

## Provide condition-specific context

Run one condition at a time. Use a separate worktree and a new chat for each run. Set Figma tool availability before starting the chat, then check the tool list. Do not switch tools or conditions in an existing chat. VS Code remembers tool choices, so check the list every time. If you need to fix a setting, discard the chat and start a new attempt. Complete the condition's checks before sending the shared prompt, and save the requested evidence.

### `screenshot`

1. In the `screenshot` worktree, turn off Figma MCP using your client's tool controls (in VS Code, see [VS Code (Copilot Chat)](#vs-code-copilot-chat)). Asking the agent not to call MCP is not proof that the tools were off.
2. Start a new chat and select `claude-sonnet-5.5`.
3. Verify before generating: the chat's available tools list includes no Figma tools (for example, no `get_design_context`). Save that tool list or a screenshot of the configuration.
4. Attach only the reference image as design input. Do not supply the Figma URL.
5. Send the shared prompt unchanged.
6. After generation, confirm the tool-call history contains no Figma tool calls.

### `mcp-no-cc`

1. Turn on Figma MCP. If a previous chat turned it off, turn it back on before starting this chat.
2. Start a new chat and select `claude-sonnet-5.5`.
3. Before generating, check that `get_design_context` appears in the available tools and that you are signed in to Figma. Save the tool list or settings.
4. Attach the reference image and provide the mapped target URL.
5. In a separate setup message, ask the agent to request `get_design_context` for target `2133:695` with `disableCodeConnect: true`.
6. Send the shared prompt unchanged.
7. After generation, check that the successful tool call used that exact argument. Check that the actual response has no connected snippet.

### `mcp-cc`

1. Turn on Figma MCP with access to the published repository mappings.
2. Start a new chat and select `claude-sonnet-5.5`.
3. Before generating, check that `get_design_context` appears in the available tools and that you are signed in to Figma. Save the tool list or settings.
4. Attach the reference image and provide the mapped target URL.
5. In a separate setup message, ask the agent to request `get_design_context` for the same target with Code Connect enabled (`disableCodeConnect: false`, or left out when enabled by default).
6. Send the shared prompt unchanged.
7. After generation, check that the successful response contains the connected Button snippet.

### Troubleshooting condition setup

| Symptom | Action |
| --- | --- |
| Figma tools still appear in the `screenshot` chat | Do not proceed. Disable Figma MCP, start a new chat, and re-check the tool list. If the client cannot remove the tools, record the attempt as blocked. |
| Figma tools are missing in an MCP chat | Re-enable the Figma tools using the client's tool controls (a previous `screenshot` run may have left them off), then start a new chat. Confirm the tools are listed before sending anything. |
| Figma prompts for authentication or returns an access error | Authenticate with Figma and confirm access to the target file, then start a new attempt. Preserve the error as a failed attempt; do not score it. |
| `mcp-cc` response lacks the connected Button snippet | Do not supply the mapping manually. Record the attempt as blocked and check that the mappings are published and available to the client. |
| `mcp-no-cc` response contains a connected Button snippet | The condition is invalid. Discard the attempt and rerun with `disableCodeConnect: true`. |

### Condition sequence for a Button smoke batch

Run the conditions in any order, each in its own worktree and new chat, completing the per-condition checklist above:

| Step | Worktree | Figma MCP | `get_design_context` | Check before moving on |
| --- | --- | --- | --- | --- |
| 1. `screenshot` | `../hpe-eval-screenshot` | Unavailable | Not called | No Figma tools listed or called. |
| 2. `mcp-no-cc` | `../hpe-eval-mcp-no-cc` | Available | `disableCodeConnect: true` | Argument verified; no connected snippet in the response. |
| 3. `mcp-cc` | `../hpe-eval-mcp-cc` | Available | Code Connect enabled | Connected Button snippet present in the response. |

Before starting the next condition, save the current condition's tool settings and context export. After step 1, turn Figma MCP back on for the MCP conditions.

Tool names may have different prefixes in different clients. If the client cannot apply the setting, the model is unavailable, or the MCP response is missing or has an error, stop and mark the attempt as blocked. Do not substitute another tool or condition. Do not publish or change mappings during the batch.

For either MCP condition, request design context for the mapped target with its screenshot. If a page or frame request returns only metadata, request context for the relevant child node and save both responses. The expected connected snippet is `import { Button } from 'grommet';` and `<Button label="Label" primary size="small"/>`. Look for it in the saved response to check delivery; do not give it to the agent.

## Capture received context

Save evidence from the generation chat itself, not from a later MCP request. Save it as `context.json`, or as raw transcript files with an index, next to the generated source. Include:

- Every setup and generation message, the image attachment path, and the target URL where supplied.
- The selected model and the model actually used, client and version, condition, repository SHA, and session identifier.
- Tool-call names and inputs, raw results delivered to the agent, and errors. Save the returned code and text, not just a success flag or the agent's summary.
- For screenshot-only runs, the disabled-tool configuration and tool-call history. For MCP runs, the successful `get_design_context` inputs and response.

Check the returned design markup. The connected Button snippet or `CodeConnectSnippet` wrapper must appear only in `mcp-cc`. General MCP instructions may mention Code Connect even when it is off; those mentions are not connected snippets.

Save only evidence needed for the test. Leave out credentials, account metadata, unrelated chats, private reasoning, and private memories. Note any redactions or export limits, but keep the design data needed to check the condition. If the client cannot save the received design context, mark the attempt as blocked.

## Build and render in isolation

Do not use the normal sandbox build as evidence. It displays the existing application, not necessarily `Example.jsx`. After generation, create these temporary files in the disposable worktree. This harness uses the sandbox's HPE v8 theme in light mode. It does not import `App`, its routes, or its styles.

`sandbox/grommet-app/eval.config.js`:

```js
import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite';
import base from './vite.config.js';

export default mergeConfig(base, {
  root: fileURLToPath(new URL('./src/eval/', import.meta.url)),
  build: {
    outDir: fileURLToPath(new URL('./.eval-dist/', import.meta.url)),
    emptyOutDir: true,
  },
});
```

`sandbox/grommet-app/src/eval/index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Button smoke evaluation</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./main.jsx"></script>
  </body>
</html>
```

`sandbox/grommet-app/src/eval/main.jsx`:

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Grommet } from 'grommet';
import { hpe } from 'grommet-theme-hpe-v8';
import { createGlobalStyle } from 'styled-components';
import Example from './Example.jsx';

const GlobalStyle = createGlobalStyle`
  body { margin: 0; }
`;

createRoot(document.getElementById('root')).render(
  <Grommet theme={hpe} themeMode="light">
    <GlobalStyle />
    <Example />
  </Grommet>,
);
```

Create the evidence directory and save the unchanged source. Set `CONDITION` to the current condition. Use a new run number for each extra attempt; do not overwrite evidence.

```bash
CONDITION=screenshot
RUN_NUMBER=1
EVIDENCE="knowledge/code-connect/eval/results/button-smoke/evidence/$CONDITION/run-$RUN_NUMBER"
mkdir -p "$EVIDENCE"
cp sandbox/grommet-app/src/eval/Example.jsx "$EVIDENCE/Example.jsx"
```

Save the context export there. Build the isolated entry and keep the full log. `pipefail` makes sure `tee` does not hide a failed build.

```bash
set -o pipefail
pnpm --filter grommet-app exec vite build --config eval.config.js \
  2>&1 | tee "$EVIDENCE/build.log"
```

After a successful build, serve its output:

```bash
pnpm --filter grommet-app exec vite preview --config eval.config.js \
  --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173/` in a browser. Set the viewport to **63 x 28 CSS pixels** with device scale factor 1, matching the Button reference. Wait for fonts and assets to load. Check that the Button is visible and look for errors in the browser console. Save a screenshot of the viewport as `render.png`; do not use the Figma reference or an MCP screenshot. In `render-notes.txt`, record the browser and version, viewport, scale factor, theme, console result, and what you see. Stop the preview server after taking the screenshot.

A successful build does not prove that the result displays correctly or matches the reference. Record visual differences honestly. A component being present does not prove its props or appearance match. Do not commit the temporary harness or build output.

## Score and collect valid runs

Before scoring, check that the attempt has no tool or context errors, received the right context for its condition, and builds and displays the unchanged component. Repeat failed or broken attempts in a new clean session. Keep their failure notes separately, but do not put their records in the scored `runs/` directory.

Copy the [locked prompt](README.md#locked-inputs) unchanged to `knowledge/code-connect/eval/.scratch/prompt.txt`. Score the saved source so the record points to the committed evidence. The scorer rebuilds the matching sandbox entry. Use a new scratch results directory for each attempt so old records do not mix into a new summary.

The filtered pnpm script runs from `knowledge/code-connect`. The paths for `--fixture`, `--source`, `--prompt-file`, and `--results-dir` below start from that package. `--cwd "$PWD"` runs the build command from the worktree root.

```bash
pnpm --filter @hpe-design/code-connect eval:score -- \
  --fixture eval/fixtures/button-smoke/fixture.json \
  --source "eval/results/button-smoke/evidence/$CONDITION/run-$RUN_NUMBER/Example.jsx" \
  --condition "$CONDITION" \
  --build 'pnpm --filter grommet-app exec vite build --config eval.config.js' \
  --cwd "$PWD" \
  --model claude-sonnet-5.5 \
  --run-number "$RUN_NUMBER" \
  --prompt-file eval/.scratch/prompt.txt \
  --results-dir "eval/.scratch/button-smoke-$CONDITION-run-$RUN_NUMBER"
```

A failed score can still write a record. Check the result and leave out failed attempts when collecting records. Do not fix the saved first draft and call it the same valid run.

After all three generations are finished, collect exactly one valid record per condition from the scratch `runs/` directories into a separate results workspace. Keep the source and context at the paths in those records. The committed layout is:

```text
results/button-smoke/
  evidence/
    screenshot/run-1/{Example.jsx,context.json,build.log,render.png,render-notes.txt}
    mcp-no-cc/run-1/{Example.jsx,context.json,build.log,render.png,render-notes.txt}
    mcp-cc/run-1/{Example.jsx,context.json,build.log,render.png,render-notes.txt}
  runs/
    <three scorer-generated JSON records>
  summaries/
    <condition summary JSON>
```

Use this evidence layout for new runs. Older runs may not have every artifact. The saved `context.json` files and render notes capture the original sessions, so they refer to the old `cases/button-smoke/` paths from before fixtures were renamed. Do not rewrite them. You can also save raw transcripts or configuration files in the matching evidence directory.

Do not put supporting JSON files such as `context.json` directly in `runs/`. The summary reads every top-level JSON file there as a run record. Do not mix earlier batches, invalid attempts, or duplicate scoring records into the three-run smoke summary. If you are replacing a batch on purpose, review and remove only its old records and summary.

Generate the summary in the results workspace:

```bash
pnpm --filter @hpe-design/code-connect eval:summary -- \
  --fixture eval/fixtures/button-smoke/fixture.json
```

Check that each condition has `runCount: 1` and `buildPasses: 1`. Review context and the displayed result separately. The summary does not check either one or remove failed builds automatically. Commit the guide, three records, summary, and evidence together. Do not commit the disposable harness files.

## PowerShell commands

Follow the same setup and evidence steps described above. Use these commands
in place of the Bash commands.

From the repository root, replace `<commit-sha>` with the chosen commit. Then
create the worktrees:

```powershell
$Snapshot = '<commit-sha>'
git worktree add --detach ../hpe-eval-screenshot $Snapshot
git worktree add --detach ../hpe-eval-mcp-no-cc $Snapshot
git worktree add --detach ../hpe-eval-mcp-cc $Snapshot
```

After the agent generates the source and you set up the temporary harness,
open the worktree for the condition. Choose the condition and a run number you
have not used. Save the source without changes:

```powershell
$Condition = 'screenshot'
$RunNumber = 1
$Evidence = "knowledge/code-connect/eval/results/button-smoke/evidence/$Condition/run-$RunNumber"
New-Item -ItemType Directory -Path $Evidence -ErrorAction Stop
Copy-Item sandbox/grommet-app/src/eval/Example.jsx "$Evidence/Example.jsx"
```

Save the context export in the same folder. Run the build and save its log.
If the build passes, start the preview:

```powershell
pnpm --filter grommet-app exec vite build --config eval.config.js *> "$Evidence/build.log"
Get-Content "$Evidence/build.log"
if ($LASTEXITCODE -ne 0) { throw 'Evaluation build failed' }

pnpm --filter grommet-app exec vite preview --config eval.config.js --host 127.0.0.1 --port 4173 --strictPort
```

Save a screenshot and render notes as described above. Then stop the preview.
Copy the locked prompt to `knowledge/code-connect/eval/.scratch/prompt.txt` and
score the saved source from the worktree root:

```powershell
pnpm --filter '@hpe-design/code-connect' eval:score -- --fixture eval/fixtures/button-smoke/fixture.json --source "eval/results/button-smoke/evidence/$Condition/run-$RunNumber/Example.jsx" --condition $Condition --build 'pnpm --filter grommet-app exec vite build --config eval.config.js' --cwd (Get-Location).Path --model claude-sonnet-5.5 --run-number $RunNumber --prompt-file eval/.scratch/prompt.txt --results-dir "eval/.scratch/button-smoke-$Condition-run-$RunNumber"
```

Collect the valid records in the results workspace. Then create the summary:

```powershell
pnpm --filter '@hpe-design/code-connect' eval:summary -- --fixture eval/fixtures/button-smoke/fixture.json
```

## Completion checklist

- [ ] Same model, prompt, snapshot, target, and reference image across all clean sessions.
- [ ] Actual context and tool configuration saved; connected snippet present only in `mcp-cc`.
- [ ] All unchanged outputs built and rendered using the isolated HPE-themed entry.
- [ ] Build logs, generated-render screenshots, and render notes preserved.
- [ ] Invalid attempts excluded; required number of valid records per condition summarized.
- [ ] Guide and evidence committed, reviewed, and merged.
