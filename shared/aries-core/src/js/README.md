# Aries Core source organization

Organize code by its intended reuse:

- `components/` contains focused reusable building blocks. Keep component
  folders flat, with each component's implementation, tests, and supporting
  files together. Closely related component families may share a folder.
- `patterns/<domain>/<pattern>/` is the intended location for reusable
  compositions that solve a broader design or interaction need. Their APIs
  accept caller-provided content and data.
- `examples/<domain>/<use-case>/` is the intended location for use-case
  demonstrations, including their sample content and data. Examples may use
  components and patterns but are not themselves reusable library components.
- `../stories/` contains Storybook stories showcasing components, patterns,
  and examples. Storybook titles and documentation may group content for
  browsing independently of its source directory.

The `patterns/` and `examples/` directories are created as needed; existing
stories and their supporting examples do not need to be moved as part of this
organization change. Export reusable APIs through the library entry point;
keep use-case examples out of the public library API.
