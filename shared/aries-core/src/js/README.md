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

Storybook copies the docs site's public assets for examples. Its build removes
the docs-specific Netlify `_headers` file from the Storybook output because
that policy prevents Storybook from loading. The docs site's policy is unchanged.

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
`examples/dashboards/overview/`. Its story lives alongside the other dashboard
stories in `../stories/`.
The example imports reusable patterns directly and is not exported from the
library entry point.

The shared card compositions live in `patterns/cards/`, and the global header
building blocks live in `patterns/navigation/GlobalHeader/`. Dashboard
building blocks such as `AppContainer`, `MetricValue`, `ServiceCard`, and the
status helpers are also under `patterns/`. Their placement is assessed against
the categorization criteria below:

- **Components:** None of these additions are Grommet components with
  corresponding `grommet-theme-hpe` theme objects, so they do not belong in
  the component category.
- **Patterns:** `ChartCard`, `MetricValue`, `ServiceCard`, and the global
  header are compositions of Grommet primitives with APIs that
  accept caller content or data. They are reusable beyond this dashboard, so
  patterns are appropriate. They do set opinionated presentation defaults,
  such as card spacing, the service tag treatment, and the status palette;
  these defaults are intentional for the pattern. If a use case needs a
  different treatment, expose that choice through the pattern API rather than
  adding use-case data or styling to the pattern.
- **App container:** `AppContainer` wraps Grommet `Box` and forwards content
  and props, including overrides for its sizing and spacing defaults. It is
  currently used by the overview dashboard; broader utility is not yet
  demonstrated. See its [README](patterns/AppContainer/README.md) for its
  candidacy as a reusable pattern.
- **Status helpers:** `StatusIcon` and `StatusCount` are composed from Grommet
  primitives and accept a status and display data, but their status taxonomy
  and presentation are dashboard-oriented. Keep them in `patterns/status/`
  while they are intended for reuse across dashboard use cases; if they remain
  specific to this overview, move them alongside the example instead.
- **Examples:** The overview page, its health and section compositions, and
  its fixtures demonstrate a particular dashboard scenario. They use the
  reusable patterns and Grommet components but do not define broad, caller-
  configurable APIs, so they belong under `examples/dashboards/overview/`.
  Their sample data stays with the example and is not exported from the
  library entry point.
  The Storybook story is grouped under `Patterns/Dashboards/Overview` to
  showcase the reusable patterns composed in the example; that title does not
  classify the full dashboard composition as a reusable pattern.

The library entry point exports the dashboard's `MetricValue` as
`DashboardMetricValue` to distinguish it from the data-collection pattern.

The example's `GlobalHeader/OverviewHeader.tsx` supplies the header pattern
with its identity, user data, navigation, and actions. Its example-specific
fixtures and health presentation remain alongside the dashboard. The overview
sample user lives in `examples/shared/` and is not exported from the library
entry point; the docs dashboard defines its own sample user.

## Devices collection example

The devices collection and its use-case-specific content live in
`examples/data-collections/devices/`. The example includes copies of the docs
global header content, HPE logo assets, AppContainer, ContentPane, and server
mock data. Its header uses the configurable `patterns/navigation/GlobalHeader`
layout with example-provided identity and actions. The copied docs content
remains local to the example; its originals remain in the docs for other
consumers and can be removed after those consumers have been migrated.

The `LegendItem`, `MetricValue`, and `SummaryCard` helpers are in
`patterns/data-collections/` because their APIs are not tied to device data and
are intended for reuse in other chart and dashboard examples. Their current
consumer is the Devices example, so broader utility is not yet demonstrated.
All three accept caller-provided values or content and use Grommet primitives.
`LegendItem` is chart-specific; `MetricValue` currently displays an ascending
trend icon; and the patterns use fixed internal layout and typography. They are
not Grommet-importable components and have no corresponding HPE theme objects.

## Add resource wizard

The add-resource wizard, its steps, and sample data live in
`examples/wizard/add-resource/`. Its Storybook story remains in
`../stories/wizard.stories.js`. Its form sections use the theme's wizard
content surface. The reusable cancellation dialog lives in
`patterns/dialogs/CancellationLayer/` and is used by both the add-resource and
docs wizard examples. The add-resource example is not exported from the library
entry point.

## Subscription details example

The subscription details example and its use-case-specific content live in
`examples/data-collections/subscription-details/`: the page, summary cards,
subscribed devices collection, assistant conversation, and sample data. Its
story lives in `../stories/subscriptionDetails.stories.tsx`. The example is
not exported from the library entry point.

The example imports the `patterns/navigation/GlobalHeader` building blocks
and the `AppContainer` and `MetricValue` patterns directly, and uses the
sample user in `examples/shared/`. Its `GlobalHeader/SubscriptionHeader.tsx`
supplies the header pattern with its identity, user data, navigation, and
actions, and places the AI assistant toggle beside the header navigation so
the toggle stays available on small screens.

The example also includes copies of the docs ContentPane and server mock
data; their originals remain in the docs for other consumers. `CopilotPanel`
stays in the example's `assistant/` directory; its README evaluates it
against the pattern criteria.
