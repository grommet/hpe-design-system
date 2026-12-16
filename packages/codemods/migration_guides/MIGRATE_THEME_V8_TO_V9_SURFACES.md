# Migrating v8 backgrounds to v9 surfaces

## Scope

This codemod is for applications that use Grommet with `grommet-theme-hpe`.
It reads `.js`, `.jsx`, `.ts`, and `.tsx` files. In them it changes
`background` props whose value is `background-back`, `background-front`, or
`background-floating`, and reports those three names where they appear as
strings elsewhere.

It does not cover:

- **Other files.** CSS, MDX, JSON, and every other file type are not read.
- **Other forms of the tokens.** A CSS custom property
  (`--hpe-color-background-back`), a Tailwind class (`bg-background-back`),
  and the dotted design token name (`background.back`) are not recognized.
- **`background.default`.** In Grommet this is `background` or
  `background-default`. It is not reported. Review each use by hand against
  the [design token versioning guidance](https://design-system.hpe.design/design-tokens/versioning#migrating-from-v2-to-v3).

A scan with no findings therefore means that no supported use was found, not
that the legacy tokens are absent. Code that uses them only through CSS or
Tailwind always scans clean.

## Surface roles

Surface tokens describe roles, not equivalent colors. The page uses its
theme-supplied background; floating roots use `background-surface-floating`.
Containers on a root use `background-surface-tone-1`, with nested containers
alternating tone 2 and tone 1. Expect the appearance to change.

## Run

Move the application to `grommet-theme-hpe` 9.0.0 or later first. An earlier
theme does not define the surface tokens, so a migrated background does not
render, and a root background that does not resolve also stops dark mode from
being detected.

The command looks for the nearest installed `grommet-theme-hpe` from the
target and names its version in the reports. When that version is earlier
than 9.0.0:

- Scan and dry modes run and print a warning, so the changes can be previewed
  before the theme is moved.
- Apply stops with a message that says why. It changes no source file and
  writes no report.

If the application gets the theme another way, such as a package alias, add
`--skip-theme-check` to apply anyway. When no installed theme is found, the
reports say so and the run continues.

```bash
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --scan
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --dry --report .tmp/preview.md
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --report .tmp/applied.md
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --report .tmp/applied.md --generate-prompt .tmp/surface-review.md
```

After applying, the final command creates a self-contained review prompt
using the applied Markdown report and its adjacent JSON report. It does not
run the transform or change source files, and it refuses to overwrite an
existing prompt. Give the generated prompt to an agent with access to the
target and report. Review the agent's changes before accepting them.
The prompt instructs the agent to write adjacent Markdown and JSON audit
artifacts (named from the prompt with `-audit.md` and `-audit.json`). The
review should start tables, lists, and forms uncontained, and retain or add
containment only when the layout rule's exception conditions are justified.

When packaging this codemod from the repository, `prepack` extracts the
surface and containment rules from the knowledge base. Packaging fails if
either rule is missing or invalid. The package carries a static snapshot;
repository use reads the current knowledge base. Do not disable lifecycle
scripts when packaging, or the snapshot will be absent.

The default reports are `.tmp/surface-migration-report.md` and the adjacent
`.json`; `--report` changes the Markdown path and derives the JSON path.
Reports are never intentionally overwritten unless `--overwrite-report` is
provided. Scan and dry modes do not modify sources. Report destinations and
all source files are checked before source writes; parsing or report errors
stop the command. If a later source write fails, earlier writes may already
have succeeded: review the error and the working tree.

The reports identify locations, actions, original and replacement values,
reasons, retained padding, and review items. A location is the line of the
`background` prop. When the element is a table, list, or form, or contains
one, the reason says so and the JSON record names it in `collection`, so that
these containers can be found for the manual review below. In scan or dry
mode, actions are proposals, not completed changes.

By default each change is written into the original text, so quotes,
indentation, and line endings are kept. `--quote single` or `--quote double`
reprints the changed code in that style instead. Directory scans skip
`node_modules`, `.git`, `.tmp`, `dist`, `build`, `coverage`, and symlinks.

## Automated changes

The transform maps `background-front` to `background-surface-tone-1` in
`background` props, including custom components, static object colors and
conditional values. This is a default, not a role inference: the report marks
these mappings for review. Check nested surfaces (which may need tone 2),
whether a container is needed, and any spread overrides.

It also maps `background-floating` to `background-surface-floating` in those
same supported background values, regardless of component identity.

A `Layer` or `Drop` imported from Grommet is a floating root, so any of the
three legacy tokens in its `background` maps to `background-surface-floating`.

For named Grommet imports, including aliases, it maps `background-back` to
`background-surface-base` on `Grommet`, `Main`, and `Page`, and on a `Box`
directly inside `Grommet` or with `as="main"`. Other static `Box` and `Card`
backgrounds retain role-based handling, with a base fallback when the
surrounding role is unknown. Existing props and their order are retained; no
padding or container is automatically removed.

`PageContent` is a layout component, and a background on it is usually not
needed. Some regions do need one, such as a full-width band. The transform
therefore keeps the background and maps it as a default (`background-back` to
`background-surface-base`, `background-front` to `background-surface-tone-1`),
and the report marks it for review. Remove it where the region matches the
page, and choose it by role where it stays.

A dynamic value the transform cannot resolve is reported for review only when
a legacy token is involved: the token appears in the prop, as when it is passed
to a function, or the prop reads a variable, a default, or a template that this
file sets to one. A value that arrives from another file is not reported at the
prop.

Legacy token references outside supported background values are also reported
without modification. Some page-shaped custom components or boxes cannot be
identified locally. JavaScript and TypeScript files are parsed separately;
validate all reported changes.

## Manual review

Start with the rows listed under "Resolve first" in the Markdown report, which
the JSON report marks with `resolveFirst`. Each one leaves `background-back` in
place, because its role could not be established. In `grommet-theme-hpe`
9.0.0-alpha.4 the light value of `background-back` is the same as that of
`background-surface-tone-1`. A container mapped to tone 1 on top of such a row
therefore does not show in light mode until the row is resolved, and the
result should not be judged before then.

For each table, list, or form container, decide whether it groups content,
provides an interaction boundary, or needs to match peer surfaces. If not,
remove its surface, rounding, and padding used only to inset that surface.
Preserve page margins, region spacing, theme padding, padding inside a retained
border, and unrelated props. Keep other filled elements and map them by role.
Record each decision, its reason, and any removed padding, and review unresolved
cases with a designer. Validate page, nested, floating, light/dark, and
responsive states after migration.
