# Migrating v8 backgrounds to v9 surfaces

Surface tokens describe roles, not equivalent colors. The page uses its
theme-supplied background; floating roots use `background-surface-floating`.
Containers on a root use `background-surface-tone-1`, with nested containers
alternating tone 2 and tone 1. Expect the appearance to change.

## Run

```bash
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --scan
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --dry --report .tmp/preview.md
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --report .tmp/applied.md
```

The default reports are `.tmp/surface-migration-report.md` and the adjacent
`.json`; `--report` changes the Markdown path and derives the JSON path.
Reports are never intentionally overwritten unless `--overwrite-report` is
provided. Scan and dry modes do not modify sources. Report destinations and
all source files are checked before source writes; parsing or report errors
stop the command. If a later source write fails, earlier writes may already
have succeeded: review the error and the working tree.

The reports identify locations, actions, original and replacement values,
reasons, retained padding, and review items. In scan or dry mode, actions are
proposals, not completed changes. `--quote single` or `--quote double`
controls printing. Directory scans skip `node_modules`, `.git`, `.tmp`, `dist`,
`build`, `coverage`, and symlinks.

## Automated changes

The transform recognizes named imports from `grommet`, including aliases, and
literal `background` strings or objects with a static `color`. It removes
theme-supplied backgrounds from `Page`, `Main`, `PageContent`, and known
on-page `Card` cases, and maps known `Layer` roots and locally provable nested
`Box`/`Card` surfaces. Object options are retained; backgrounds with other
options are not removed. JavaScript and TypeScript files are parsed separately.

It does not infer a surface across custom component boundaries, spreads,
dynamic backgrounds, or shadowed imports. Containers with known or potentially
hidden tables, lists, and forms are reported for review. Review also covers
legacy token references outside supported background props. No padding or
container is automatically removed. A clean report is not proof that every
surface role has been identified, particularly for custom components and
generated styling.

## Manual review

For each table, list, or form container, decide whether it groups content,
provides an interaction boundary, or needs to match peer surfaces. If not,
remove its surface, rounding, and padding used only to inset that surface.
Preserve page margins, region spacing, theme padding, padding inside a retained
border, and unrelated props. Keep other filled elements and map them by role.
Record each decision, its reason, and any removed padding, and review unresolved
cases with a designer. Validate page, nested, floating, light/dark, and
responsive states after migration.
