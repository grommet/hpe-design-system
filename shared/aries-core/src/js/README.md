# Aries Core source organization

Organize code by its intended reuse:

- **Components** are focused reusable building blocks. Grommet provides the
  HPE Design System-supported components; Aries Core does not currently have a
  separate `components/` directory.
- `patterns/<domain>/<pattern>/` is the intended location for reusable
  compositions that solve a broader design or interaction need. Their APIs
  accept caller-provided content and data. Patterns provide reference
  implementations for components that do not yet exist in the HPE Design
  System, and serve as an incubator for evaluating patterns that may graduate
  to become officially supported HPE Design System components.
- `examples/<domain>/<use-case>/` is the intended location for demonstrations
  with sample content and data. An example can show a component or pattern in
  a specific scenario, or how to implement a product feature with available
  HPE Design System components.
- `../stories/` contains Storybook stories showcasing components (imported from
  `grommet`), patterns, and examples. Storybook titles and documentation may
  group content independently of its source directory.

## Categorization

Use the following criteria when evaluating where code belongs:

- **Components**
  - Is it importable from `grommet`?
  - Does it have an accompanying theme object customized in
    `grommet-theme-hpe`?
- **Patterns**
  - Is it reusable?
  - Does it have broad utility across multiple use cases?
  - Does it have a proposed API that allows configuration, including
    caller-provided content and data?
  - Is it free of hardcoded values that cannot be configured?
  - Is it composed from Grommet component primitives?
- **Examples**
  - Does it demonstrate a component or pattern applied to a particular use
    case or scenario?
  - Does it show how to implement a product feature using available HPE Design
    System components?

Existing Aries Core items are placed in `patterns/` for now; this placement
does not mean every item meets these criteria. Naming and organization into
domains can be refined later. Document uncertain cases in a nearby README,
evaluating each criterion and explaining any uncertainty or ambiguity.

Create `examples/` as needed; existing stories and their supporting examples
do not need to move as part of this change. Preserve reusable exports through
the library entry point, but keep use-case examples out of it. An export alone
does not imply an officially supported design-system API.

## Overview dashboard

The overview dashboard and its sample data live in
`examples/dashboards/overview/`. Its story lives in `../stories/examples/`.
The example imports reusable patterns directly and is not exported from the
library entry point.

The shared card compositions live in `patterns/cards/`, and the global header
building blocks live in `patterns/navigation/GlobalHeader/`. Dashboard
building blocks such as `AppContainer`, `MetricValue`, `ServiceCard`, and the
status helpers are also under `patterns/`; their placement can be refined
alongside the other existing items.

The example's `GlobalHeader/OverviewHeader.tsx` supplies the header pattern
with its identity, user data, navigation, and actions. Its example-specific
fixtures and health presentation remain alongside the dashboard. The overview
sample user lives in `examples/shared/` and is not exported from the library
entry point; the docs dashboard defines its own sample user.
