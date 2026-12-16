---
'hpe-design-tokens': major
---

Introduce surfaces, a set of four background design tokens for the page, the containers on it, and the layers that float above it.

Surfaces are chosen by role, not by level or color. The earlier design tokens described three fixed levels: the page, a container on it, and a layer above both. The surface design tokens say what each part of a page is for. Containers alternate between two tones, so they can nest to any depth, on a page or inside a floating layer. To learn the model, read [Understanding surfaces](https://design-system.hpe.design/foundation/surfaces). To apply it, read [Designing with surfaces](https://design-system.hpe.design/foundation/designing-with-surfaces).

**Why this is a major version**

Nothing is removed or renamed, and no existing color design token changes value. It is a major version because adopting surfaces changes the look and feel of a product. [Design token versioning](https://design-system.hpe.design/design-tokens/versioning#semantic-versioning) explains how versions are chosen.

**The surface design tokens**

| Design token | Use it for | Light | Dark |
| --- | --- | --- | --- |
| `color.background.surface.base` | The page or canvas. Content and containers sit on it. | `#ffffff` | `#1d1f27` |
| `color.background.surface.tone.1` | A container that sits on the page, on a floating layer, or on tone 2. | `#f7f7f7` | `#292d3a` |
| `color.background.surface.tone.2` | A container that sits on tone 1. | `#ffffff` | `#22252e` |
| `color.background.surface.floating` | Anything that appears over the page rather than in it: modals, drawers, menus, and tooltips. | `#ffffff` | `#22252e` |

The numbers are labels, not levels: neither tone is deeper than the other, and there is no third tone.

Some of these values are the same color, and they differ between light and dark, so choose a surface for the role it plays.

**Where to find them**

The surface design tokens are in a new `surface` collection, and in every output of the package:

- CSS: `--hpe-color-background-surface-base`, `--hpe-color-background-surface-tone-1`, `--hpe-color-background-surface-tone-2`, and `--hpe-color-background-surface-floating`. They are in `color.light.css` and `color.dark.css`, so there is no new stylesheet to import.
- JavaScript: a new `surface` export beside `color`, `dimension`, and the others. For example, `import { surface } from 'hpe-design-tokens'`, then `surface.hpe.color.background['surface-base']`. The `hpe-design-tokens/docs` export has a matching `surface` entry.
- Grommet: `background-surface-base`, `background-surface-tone-1`, `background-surface-tone-2`, and `background-surface-floating`, in the `light` and `dark` exports of `hpe-design-tokens/grommet`. Grommet applications get them through `grommet-theme-hpe` 9.

Three reference design tokens, `color.surface.10`, `color.surface.20`, and `color.surface.30`, hold the colors that the surface design tokens point to. They ship in the CSS, JavaScript, and Grommet outputs, for example as `--hpe-color-surface-10`, and only Figma hides them. They are still internal, so use the four surface design tokens rather than applying these directly.

**What changes when you upgrade**

Very little. `color.background.back`, `color.background.front`, `color.background.floating`, and `color.background.default` keep the values they had in 2.5.0, so pages and containers styled with them look the same.

The one change you will see is the Switch handle in dark mode. It is described with the component changes in this release.

**What changes when you migrate**

Moving onto surfaces is opt-in, and can happen one screen at a time. Replace each earlier design token with the surface design token that has the same role:

| Earlier design token | Surface design token | Light | Dark |
| --- | --- | --- | --- |
| `color.background.back` | `color.background.surface.base` | `#f7f7f7` becomes `#ffffff` | Stays `#1d1f27` |
| `color.background.front` | `color.background.surface.tone.1` | `#ffffff` becomes `#f7f7f7` | Stays `#292d3a` |
| `color.background.floating` | `color.background.surface.floating` | Stays `#ffffff` | Stays `#22252e` |

Match by role, not by value. In light mode the look is meant to change: a grey page with white containers becomes a white page with toned containers. In dark mode these three replacements keep their colors.

`color.background.default` is not a surface, and it stays. Where an existing design uses it for a page or a container, review that use rather than replacing it automatically.

For the steps, see [Migrating from v2 to v3](https://design-system.hpe.design/design-tokens/versioning#migrating-from-v2-to-v3). For Grommet applications, see also [Migrating from HPE Theme 8.x to 9.x](https://github.com/grommet/grommet-theme-hpe/wiki/Migrating-from-HPE-Theme-8.x-to-9.x).

**Nothing is deprecated**

No design token is deprecated or removed in this release, and no removal version is set. The earlier background design tokens stay available and keep working. Their descriptions now point to the surface design tokens.

**In Figma**

- The Semantic library has a new `surface` collection holding the four surface design tokens. It has one mode, `default`. The colors follow light and dark through the `color` collection.
- `color.background.back`, `color.background.front`, and `color.background.floating` are no longer suggested when you fill a frame or a shape. You can still find them by searching, and apply them. They are planned to be hidden from the published library in a later release.
- In the v2, v1, and v0 modes, existing design tokens keep their released values. The surface design tokens are transparent in those modes, because those themes came before surfaces.

**Design token reference**

Names are shortened here, as they are in the documentation. In the token files, the surface design tokens and the three references end in `.DEFAULT.REST`, for example `color.background.surface.base.DEFAULT.REST`.

Surface (new collection)

- Added `color.background.surface.base` with value `color.surface.10`.
- Added `color.background.surface.tone.1` with value `color.surface.30`.
- Added `color.background.surface.tone.2` with value `color.surface.20`.
- Added `color.background.surface.floating` with value `color.surface.20`.

Color (light)

- Added `color.surface.10` with value `base.color.white.100`.
- Added `color.surface.20` with value `base.color.white.100`.
- Added `color.surface.30` with value `base.color.grey.50`.
- Updated the descriptions of `color.background.back`, `color.background.front`, `color.background.floating`, and `color.background.default`. Values unchanged.

Color (dark)

- Added `color.surface.10` with value `base.color.grey.1300`.
- Added `color.surface.20` with value `base.color.grey.1200`.
- Added `color.surface.30` with value `base.color.grey.1000`.
- Updated the same four descriptions. Values unchanged.

For the reasoning behind each change, see the [change inventory](https://github.com/grommet/hpe-design-system/issues/6469#issuecomment-5301243833).
