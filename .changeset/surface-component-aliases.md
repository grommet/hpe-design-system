---
'hpe-design-tokens': minor
---

Move Drop and the Switch handle onto `color.background.surface.floating`. The Switch handle changes color in dark mode. Nothing else changes appearance.

**Switch handle: check it in dark mode**

The four enabled states of the handle now share one background. Before, they were split across two design tokens, so in dark mode the handle was a different color at rest than in its other states. This is the only change you will see on upgrade without migrating anything.

| `switch.default.control.handle` | Before | Now | Light | Dark |
| --- | --- | --- | --- | --- |
| `rest.background` | `color.background.front` | `color.background.surface.floating` | Stays `#ffffff` | `#292d3a` becomes `#22252e` |
| `hover.background` | `color.background.default` | `color.background.surface.floating` | Stays `#ffffff` | `#1d1f27` becomes `#22252e` |
| `selected.rest.background` | `color.background.default` | `color.background.surface.floating` | Stays `#ffffff` | `#1d1f27` becomes `#22252e` |
| `selected.hover.background` | `color.background.default` | `color.background.surface.floating` | Stays `#ffffff` | `#1d1f27` becomes `#22252e` |

`grommet-theme-hpe` uses the rest background for the handle in every state, so Grommet applications see one change in dark mode: `#292d3a` becomes `#22252e`. The other three rows matter when you use the design tokens directly.

`switch.default.control.handle.disabled.rest.background` is unchanged.

**Drop: no visible change**

`drop.default.background` now points to `color.background.surface.floating`, where it pointed to `color.background.floating`. The color is the same in light and dark. `menu.default.drop.background` and `select.default.drop.background` follow it, as they did before.

**In Figma only**

Seven Figma-only backgrounds move to `color.background.surface.floating` in the same way, with no change of color: Tip, the Calendar drop container, and the five notification toast statuses. They are not part of the published package.
