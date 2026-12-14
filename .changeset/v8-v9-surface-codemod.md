---
'hpe-design-system-codemods': minor
---

Add a `migrate-theme-v8-to-v9-surfaces` codemod that conservatively maps legacy
background tokens to v9 page, tone, and floating surfaces, with scan, dry-run,
and apply modes. Surface migrations now include Markdown and adjacent JSON
reports, overwrite protection and source/report preflight checks, guidance for
manual nested-container and containment review, and portable agent-prompt
generation from applied reports. Packaging extracts the latest surface and
containment rules into a static snapshot, with validation that prevents
publishing an incomplete package.
