# hpe-design-system

## HPE Design System Resources

| Version | Packages | Resources |
| :-----: | :------- | :-------- |
| v3 | `hpe-design-tokens v3.x.x`<br /> `grommet v2.6x.x`<br /> `grommet-theme-hpe v9.x.x`<br /> `@hpe-design/icons-grommet v1.3.x`<br /> `@hpe-design/icons-svg v0.3.1` | [Docs](https://design-system.hpe.design/) [![Netlify Status](https://api.netlify.com/api/v1/badges/39e37d4a-4f9f-4946-8aeb-b8328b1821cd/deploy-status)](https://app.netlify.com/sites/keen-mayer-a86c8b/deploys) <br /> [Storybook ](https://hpe-design-storybook.netlify.app) [![Netlify Status](https://api.netlify.com/api/v1/badges/9a6e56d9-3b78-4c46-98f0-c93ae690821e/deploy-status)](https://app.netlify.com/projects/hpe-design-storybook/deploys) |
| v2 | `hpe-design-tokens v2.x.x`<br /> `grommet v2.x.x`<br /> `grommet-theme-hpe v8.x.x`<br /> `@hpe-design/icons-grommet v1.2.x`<br /> `@hpe-design/icons-svg v0.2.x` |  [Docs](https://v2--keen-mayer-a86c8b.netlify.app/) [![Netlify Status](https://api.netlify.com/api/v1/badges/39e37d4a-4f9f-4946-8aeb-b8328b1821cd/deploy-status)](https://app.netlify.com/sites/keen-mayer-a86c8b/deploys?branch=v2) <br /> [Storybook](https://v2--hpe-design-storybook.netlify.app/) [![Netlify Status](https://api.netlify.com/api/v1/badges/9a6e56d9-3b78-4c46-98f0-c93ae690821e/deploy-status)](https://app.netlify.com/projects/hpe-design-storybook/deploys?branch=v2) |

## Welcome to HPE Design System

hpe-design-system is a monorepo containing core assets and documentation for the HPE Design System.

- docs (apps/docs): The documentation site for the design system.
- design-tokens (packages/hpe-design-tokens): The source code for [hpe-design-tokens](https://www.npmjs.com/package/hpe-design-tokens).
- aries-core (shared/aries-core): Used for accessibility testing.

The monorepo is installed using [pnpm](https://pnpm.io/), and relies on [pnpm workspaces](https://pnpm.io/workspaces).

Packages are automatically linked together, meaning you can do cross-package work within the repo. woot-woot!

### Basic structure and configurations

```
hpe-design-system/
  aries-*/
    src/js/
      index.js
    package.json         // package-specific deps and scripts
    README.md            // shown in npmjs.com. included in npm artifact

.eslintignore            // eslint (linter) ignored directories/files
.eslintrc                // eslint (linter) configuration based on @hpe/project-scripts
.gitignore               // github's default node gitignore with customizations
.prettierrc.js           // prettier (formatter) configuration based on @hpe/project-scripts
package.json             // common dev deps and workspace-wide scripts WIP
README.md                // workspace-wide information. shown in github
pnpm-lock.yaml           // the only lock file in the repo. all packages combined
pnpm-workspace.yaml      // list of workspaces/packages and common dependency catalogs
```

## design-tokens structure

- `design-tokens/`
  - `tokens/`: The design tokens source files.
  - `src/`:
    - `formats/`: Custom [style-dictionary format functions](https://styledictionary.com/reference/hooks/formats/).
    - `scripts/`: Build, pre-commit, and Github Actions related scripts.
    - `tests/`: Vitests that run pre-commit to ensure no unexpected changes to tokens output formats. These tests do not test the actual design token outputs, but rather use mock design token objects to ensure predictable, consistent output.
    - `transforms/`: Custom [style-dictionary transforms](https://styledictionary.com/reference/hooks/transforms/).
    - `types/`: Type declarations for package exports. These should be enhanced in future to include auto-generated type definitions that match the full outputs.

## Getting started

```
pnpm install
```

Running 'pnpm install' anywhere in the monorepo hierarchy will always install ALL the modules in the workspaces.

Note: When installing, you may get and error saying "Integrity check failed for 'grommet' (computed integrity doesn't match our records...".
`docs` references the latest stable branch of grommet. Any new commits added to grommet's stable branch cause its SHA hash to be updated and become out of sync with the SHA in the pnpm-lock.yaml file.

To fetch the latest grommet stable, remove pnpm-lock.yam and clean cache (TBD), then pnpm install. For example: `rm pnpm-lock.yaml && pnpm install`

Run docs in development mode:

```
pnpm start:docs
```

Run in production mode:

```
pnpm build
pnpm --filter docs start-server
```

## Docs Structure Validation

Structure validation policy and modes are documented in [apps/docs/README.md](apps/docs/README.md).

Useful commands:

```
pnpm --filter docs validate:structure
pnpm --filter docs build
STRICT_STRUCTURE_VALIDATION=false pnpm --filter docs build
```
