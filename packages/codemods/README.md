# HPE Design System Codemods

A collection of codemods to assist with migrations for the HPE Design System.

## Quick Start

Run codemods directly with npx (no installation required):

```bash
npx hpe-design-system-codemods <transform-name> <path> [options]
```

## Available Transforms

- **[migrate-grommet-icons-to-hpe](#migrate-grommet-icons-to-hpe)** - Migrate from `grommet-icons` to `@hpe-design/icons-grommet`
- **[migrate-theme-v6-to-v7](#migrate-theme-v6-to-v7)** - Migrate Grommet HPE theme v6 to v7 t-shirt sizes
- **[migrate-theme-v8-to-v9-surfaces](#migrate-theme-v8-to-v9-surfaces)** - Review and migrate legacy surface backgrounds

## Features

- ✅ Handles JS, JSX, TS, and TSX files
- ✅ Dry run mode to preview changes
- ✅ Comprehensive test coverage
- ✅ Detailed migration guides

## 📚 Documentation

- **[Complete Documentation](https://github.com/grommet/hpe-design-system/blob/master/packages/codemods/DOCUMENTATION.md)** - Comprehensive guide with advanced features
- **[Migration Guides](https://github.com/grommet/hpe-design-system/tree/6e6aadcf5d2806518c28845cb7d42a5f356bc689/packages/codemods/migration_guides)** - Detailed migration information for each transform

## Codemod transforms

## Transform Details

### migrate-grommet-icons-to-hpe

Migrates icon imports from `grommet-icons` to `@hpe-design/icons-grommet` with automatic name remapping.

**Quick Start:**
```bash
# Basic usage
npx hpe-design-system-codemods migrate-grommet-icons-to-hpe src/

# Preview changes first
npx hpe-design-system-codemods migrate-grommet-icons-to-hpe src/ --dry
```

**Key Features:**
- ✅ Updates library imports
- ✅ Remaps 100+ icon names (e.g., `StatusCriticalSmall` → `StatusCritical`) 
- ✅ Updates JSX elements and references
- ✅ Handles aliased imports
- ✅ Warns about deprecated icons

**📖 [Complete Migration Guide →](https://github.com/grommet/hpe-design-system/blob/6e6aadcf5d2806518c28845cb7d42a5f356bc689/packages/codemods/migration_guides/GROMMET_ICONS_TO_HPE.md)**

**Before/After Example:**
```jsx
// Before
import { StatusCriticalSmall, Next, BarChart } from 'grommet-icons';

// After  
import { StatusCritical, Right, ChartBar } from '@hpe-design/icons-grommet';
```

### migrate-theme-v6-to-v7

Migrates Grommet HPE theme v6 to v7 t-shirt size properties with intelligent pattern recognition.

**Quick Start:**
```bash
# Basic usage
npx hpe-design-system-codemods migrate-theme-v6-to-v7 src/

# Scan for changes without transforming
npx hpe-design-system-codemods migrate-theme-v6-to-v7 src/ --scan

# Preview changes first
npx hpe-design-system-codemods migrate-theme-v6-to-v7 src/ --dry
```

**Key Features:**
- ✅ Migrates spacing properties (`gap`, `margin`, `pad`, `thickness`)
- ✅ Updates container properties (`height`, `width`, `columns`, `rows`) 
- ✅ Handles border and radius properties
- ✅ Scan mode for manual review identification
- ✅ Preserves complex nested structures

**📖 [Complete Migration Guide →](https://github.com/grommet/hpe-design-system/blob/6e6aadcf5d2806518c28845cb7d42a5f356bc689/packages/codemods/migration_guides/MIGRATE_THEME_V6_TO_V7.md)**

**Before/After Example:**
```jsx
// Before
<Box pad="small" margin="large" />

// After
<Box pad="xsmall" margin="xlarge" />
```

---

### migrate-theme-v8-to-v9-surfaces

Maps `background-front` in background props to `background-surface-tone-1`
and `background-floating` to `background-surface-floating`, as well as
identifiable page-root `background-back` to `background-surface-base`.
It also migrates some other locally identifiable surfaces. Review the report,
especially nested surfaces; containment and padding are never removed.

**Before/After Example:**
```jsx
// Before
<Page background="background-back">
  <Box background="background-front">
    <Box background="background-front" />
  </Box>
  <Layer background="background-floating" />
</Page>

// After
<Page background="background-surface-base">
  <Box background="background-surface-tone-1">
    {/* Flagged in the report for manual review due to its nested surface role */}
    <Box background="background-surface-tone-1" />
  </Box>
  <Layer background="background-surface-floating" />
</Page>
```

Nested containers may need alternating tone 2 surfaces based on their role.
Containment, rounding, and padding are not removed automatically.

```bash
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --scan
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --dry --report .tmp/preview.md
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --report .tmp/applied.md
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --report .tmp/applied.md --generate-prompt .tmp/surface-review.md
```

Apply needs `grommet-theme-hpe` 9.0.0 or later. With an earlier theme it stops
with a message and changes nothing; scan and dry modes still run.

The final command generates an agent handoff from the applied report without
rerunning the migration. Give the agent access to the target, report, and
prompt. Migration invocations write Markdown and JSON reports; existing
reports are protected unless `--overwrite-report` is supplied. Prompt files
are never overwritten. See the
[surface migration guide](migration_guides/MIGRATE_THEME_V8_TO_V9_SURFACES.md)
for decisions and limitations.

---

## Need Help?

- 📖 **[Complete Documentation](https://github.com/grommet/hpe-design-system/blob/6e6aadcf5d2806518c28845cb7d42a5f356bc689/packages/codemods/DOCUMENTATION.md)** - Advanced features, troubleshooting, development
- 🔧 **[Migration Guides](https://github.com/grommet/hpe-design-system/tree/6e6aadcf5d2806518c28845cb7d42a5f356bc689/packages/codemods/migration_guides)** - Detailed transformation information
- 🐛 **Issues?** Open an issue in the [HPE Design System repository](https://github.com/grommet/hpe-design-system)
