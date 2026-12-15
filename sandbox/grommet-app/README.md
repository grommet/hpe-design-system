This is a testing application for hpe-design-tokens with Grommet.

## Theme previews

The theme switcher offers:

- `v0`: HPE theme v5 with compatibility colors.
- `v1`: HPE theme v6.
- `v2`: HPE theme v8.
- `v3`: HPE theme v9 alpha, using its bundled v3 alpha tokens.
- `qa`: a theme generated from the current design tokens.

The `v0` and `v1` previews use the v8 container, spacing, border width, and
radius scales, including their responsive values. They also use selected v8
layout defaults for Page, PageHeader, cards, and other components. This lets
pages use modern size names across the switcher while retaining legacy colors,
typography, and other version-specific styling. Legacy-only scale entries may
remain available. The QA theme retains its own generated scales.

The sticker sheet compares the hybrid `v1` preview with `v2`; it is not an
exact comparison of the original v6 and v8 themes. Likewise, the legacy
previews do not reproduce the original v5 or v6 layouts. Typography, fixed
dimensions, component-specific defaults, and application-specific logic can
still cause layout differences between versions.

Application layout sizes follow the v6-to-v7 migration mappings. Some legacy
values have no exact modern equivalent, so those mappings can change the
rendered dimensions.

The `v0`-`v2` previews also define sandbox-only surface aliases so modern surface
names can render with legacy colors. These aliases are preview approximations,
not universal mappings between the two token systems. The v3 and QA previews
use their own surface colors; the page background and selected table and form
containers change accordingly. The background toggle still controls
`ContentPane` containment; explicit caller props take precedence.

`ContentPane` accepts `contain={true}` (the default), `contain={false}`, or
`contain="legacy"` to contain only in v0-v2. The background toggle can disable
containment in any preview; explicit background, padding, and rounding props
still take precedence. The sticker sheet continues comparing v1 and v2.
