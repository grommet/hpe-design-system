---
'hpe-design-tokens': minor
---

Add a v2 theme for Figma, so that designers can keep working in the version 2 look while the default theme moves on.

The v2 theme is a snapshot of every design token as released in 2.5.0. It adds a `v2` mode to the primitives and component collections, `v2-light` and `v2-dark` to color, and `v2-default` and `v2-small` to dimension, beside the existing v1 and v0 modes.

This is for Figma only. Like v1 and v0, the v2 files are not part of the published package, so the CSS, JavaScript, and Grommet outputs do not change and there is nothing to migrate. To stay on version 2 in code, keep `hpe-design-tokens` on a 2.x version.
