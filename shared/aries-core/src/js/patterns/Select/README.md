# Select helpers

The Select helpers support compositions using Grommet's Select. Whether they
are patterns or example support is a gray area; they remain here for now
pending further classification.

## SelectGroupLabel evaluation

- **Component:** It is not importable from `grommet` and does not have its own
  customized theme object in `grommet-theme-hpe`. It does read the active theme
  to resolve option padding.
- **Pattern:** It can be reused for grouped Select options and accepts a label
  and Box props. Its broader utility beyond grouped Select scenarios is unclear.
  It composes Grommet's Box and Text, but some values, including the heading
  level and text styling, are hardcoded and cannot be configured through its
  API.
- **Example:** It is used in the grouped-options story, which demonstrates a
  specific Select scenario. The helper itself accepts caller-provided content
  rather than implementing a complete product feature.

These mixed signals leave its classification uncertain. The other Select
helpers have not yet been individually evaluated against these criteria.
