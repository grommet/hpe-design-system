---
description: 'Cross-platform guidance for scripts, paths, tests, and command-line tools'
applyTo: '**'
---

# Cross-Platform Development

Keep repository scripts, tests, documentation commands, and developer tooling
operable on macOS, Linux, and Windows.

## Paths

- Use `node:path` APIs such as `path.join()` and `path.resolve()` instead of
  concatenating paths with `/` or `\`.
- Use `fileURLToPath()` when converting URLs to filesystem paths.
- Avoid assumptions about drive letters, case sensitivity, or path separators.
- Treat symlinks as platform-sensitive behavior. Do not use them solely to
  provide package or module dependencies.

## Commands and Scripts

- Prefer Node.js scripts and package-manager commands over OS-specific shell
  syntax.
- Do not use Unix-only utilities or constructs in scripts run across platforms.
- Resolve executables through the package manager or Node.js where possible.
- Use cross-env to set environment variables in package.json scripts so they work across operating systems.
- When shell commands are unavoidable, keep them separate from cross-platform
  Node.js code and document the platform requirement.

## Tests

- Use Node APIs and temporary directories for fixtures.
- Copy fixture dependencies instead of creating symlinks when symlinks are not
  the behavior under test.
- For tests that explicitly cover symlinks, handle Windows junctions with
  `fs.symlinkSync(..., 'junction')` and do not require administrator privileges.
- Do not assume executable permissions or Unix-only tar, grep, sed, find, or
  process behavior.

## Validation

- Run targeted tests and lint checks through the repository package manager.
- When changing scripts or test setup, verify both behavior and path handling
  without relying on a single operating system.
