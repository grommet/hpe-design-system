# Assistant panel

`CopilotPanel` is a candidate for a reusable AI assistant pattern. It stays in
this example until its hardcoded controls can be configured.

Evaluated against the pattern criteria:

- **Reusable:** Yes. Its API is not tied to subscription data, and
  `UserMessage` and `AssistantMessage` compose any transcript.
- **Broad utility:** Likely, since an assistant pane can accompany many pages,
  but this example is its only consumer.
- **Configurable API:** Partly. Callers provide the title, transcript,
  follow-up prompts, placeholder, disclaimer, surfaces, close and prompt
  handlers, and Box props.
- **Free of hardcoded values that cannot be configured:** No. The options menu
  items are fixed and have no handlers. The composer's attachment, Act, and
  Send controls have no handlers, so a message cannot be submitted. The
  transcript label and the derived control labels are also fixed.
- **Composed from Grommet primitives:** Yes. It composes Grommet `Box`,
  `Button`, `Header`, `Menu`, `Paragraph`, `Text`, and `TextArea`.

It is not a Grommet-importable component and has no corresponding HPE theme
object.
