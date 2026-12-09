# HPE Design System Site

For HPE designers and developers, this is the documentation site for the HPE Design System. 

## Structure Validation Policy

The docs structure data is validated during build and in CI.

- Default behavior is strict: validation errors fail the process.
- CI should remain strict and fail on data integrity issues.
- Warn-only mode is for local migration/debug workflows only.

Environment flags supported by the structure runtime:

- `STRICT_STRUCTURE_VALIDATION=false` enables warn-only behavior.
- `STRUCTURE_VALIDATION_WARN_ONLY=true` enables warn-only behavior.

Common commands:

```bash
# Validate build-time structure constraints
pnpm --filter docs validate:structure

# Full strict build (default)
pnpm --filter docs build

# Local warn-only build (do not use in CI)
STRICT_STRUCTURE_VALIDATION=false pnpm --filter docs build
```

CI workflow behavior:

- `docs-validate-and-test`: structure validation + unit tests
- `docs-build` (pull requests only): full docs production build gate

## Content Security Policy

The site's Content Security Policy is configured as a response header in
[`public/_headers`](./public/_headers), which is copied to the static export.
A normal Next.js development server does not apply this header. Use a Netlify
deploy preview to test the policy and verify that the export is the publish
directory. Netlify Dev can also apply the production policy, which may restrict
development tooling.

## Contributing Content

TODOs:
- Add background on markdown, .mdx files
- Include instructions for how to find and edit documentation
for templates, components, and any other MDX-based pages.

## Editing "What's New" Page

The ["What's New" page](https://design-system.hpe.design/whats-new) acts as a journal for which Design System stakeholders may 
keep informed with the latest enhancements to the HPE Design System.

Contributors to the HPE Design System should share their contributions with 
community members and stakeholders by adding a brief note about the contribution 
and hyperlinks to relevant content or GitHub issues

The "What's New" page can be found at [src/pages/whats-new.mdx](https://github.com/grommet/hpe-design-system/blob/master/apps/docs/src/pages/whats-new.mdx).
- The file may be [edited directly](https://github.com/grommet/hpe-design-system/blob/master/apps/docs/src/pages/whats-new.mdx) in GitHub.
  1. Enter edit mode
  1. Make Markdown edits
  1. Select "Preview changes" to ensure your edits appear as desired.
  1. Commit changes by selecting "Create a new branch ..." and clicking "Propose changes" button.
- Content may be added / modified within the file by using [basic Markdown syntax](https://www.markdownguide.org/basic-syntax/).

### "What's New" Entry Template

Entries follow the Markdown format:

```
## Week of entry in Month Days, Year format

### Feature 1

- Note highlighting item 1 and [text link](url demonstrating item1)
- Item 2
- ...
- Item n

### Feature 2

- Item 1
- ...
- Item n

...

### Feature n

- Item 1
- ...
- Item n

---------------------------

```
