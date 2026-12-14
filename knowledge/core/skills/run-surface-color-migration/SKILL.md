---
name: run-surface-color-migration
description: 'Perform a scoped migration (e.g., example, story, or page) from the earlier background design tokens (`background-back`, `background-front`, `background-floating`) to the Landmark surface design tokens. Use when asked to migrate existing work to the surface design tokens.'
argument-hint: '[the example, story or page to migrate] [most related issue]'
license: Apache-2.0
version: 1.0.0
---

Migrate the target to the Landmark surface design tokens.

- Target: [the example, story, page, or application to migrate]
- Issue: [most related issue]

Before you start

- Work on a branch created from hpe-design-tokens-v3.0.0-alpha:
  https://github.com/grommet/hpe-design-system/tree/hpe-design-tokens-v3.0.0-alpha
  That branch has the knowledge base rules and the theme this migration needs.
- Make sure the target renders with the alpha theme, grommet-theme-hpe v9,
  which that branch installs. Earlier themes do not have the surface design
  tokens.
- Read the issue. Where it says what an element should become, do that. If
  the rules point elsewhere, say so in the report.
- Read these two knowledge base rules in full:
  color-use-surface-tokens-by-role and layout-contain-only-when-needed.
  To print a rule: `pnpm --filter @hpe-design/knowledge-agent generate -- --rule <id>`

Then work in this order.

1. Replace the earlier background design tokens.
   The earlier design tokens are background-back, background-front and
   background-floating. Replace each one with the surface design token for the
   role the element plays, as the first rule describes. Match by role, not by
   value.
   Where the theme already supplies the background, remove the prop instead:
   Page, Main, PageContent, a wrapper around the whole page, and a Card that
   sits on the page.

2. Check the container around a table, a list or a form.
   Some containers existed only to separate content from the page behind
   it. Find each container that used an earlier design token and whose main
   content is a table, a list or a form. Test it against the second rule.
   This check is part of the migration.
   - If the container is needed, keep it.
   - If the container is not needed, remove its background and rounding, and
     the padding that only set its content in from its edge.

   Keep padding that does another job: padding the theme supplies, page
   margins, the space between regions such as navigation and main content,
   and the space inside a border that stays.
   Leave every other container and filled element in place, with its design
   token from step 1. If you think one is not needed, say so in the report.

3. Leave everything else as it is.

4. Report what changed.
   List each container you kept and each container you removed, with the
   reason, and any padding you removed. The appearance will change. That is
   expected.
