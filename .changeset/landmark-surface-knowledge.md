---
'@hpe-design/knowledge-agent': minor
---

Added instructions for how to apply surface design tokens to pages and content 
containers. Guidance for page, container, and
floating-layer backgrounds now uses `background-surface-base`,
`background-surface-tone-1`, `background-surface-tone-2`, and
`background-surface-floating`, chosen by role. These design tokens need
grommet-theme-hpe 9 and hpe-design-tokens 3.

Breaking: the foundation rule `color-pick-one-background-approach` is replaced
by `color-use-surface-tokens-by-role`. A new rule,
`layout-contain-only-when-needed`, says when content takes a container.
Components, patterns, examples, and the layout instructions no longer
recommend `background-back`, `background-front`, or `background-floating`.
