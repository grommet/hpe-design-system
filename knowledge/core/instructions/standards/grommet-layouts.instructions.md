---
name: Grommet Layouts
description: 'How to construct HPE Design System application and page layouts with `grommet`.'
applyTo: '**/*.{js,jsx,ts,tsx}'
---

# Instructions: Constructing HPE Design System Layouts with Grommet

When building application and page layouts that align with the HPE Design System using `grommet`, follow these guidelines to ensure consistency and usability across all HPE applications.

## Before Implementing

Before implementing or modifying a layout, query the knowledge-agent to check
current pattern and component coverage. If this guidance was returned by a query,
use that result rather than recursively querying the same request.

In a consumer project with the package installed:

```bash
npx --no-install hpe-design-agent "<feature description>"
```

In the design-system monorepo, query live authoring sources:

```bash
pnpm --filter @hpe-design/knowledge-agent generate -- "<feature description>"
```

Incorporate the components and patterns it returns into your implementation rather than reconstructing layout structure from memory or first principles.

The output ends with a "### Foundation Rules" checklist. Build from the returned patterns and components first. Reach for the checklist when a pattern does not hand you a value — spacing, color, size, breakpoint, container — or when composing patterns together; read only that foundation's block. Before finishing, validate your output against the full checklist once; for any rule you cannot confirm, run `pnpm --filter @hpe-design/knowledge-agent generate -- --rule <id>` and fix or report it. The `foundation-rules` skill has the full workflow.

## Rules and Guidelines

- **Follow page layout structure**: Always place `Page` inside `Main` and `PageContent` inside `Page`, following `layout-use-standard-routed-screen-structure`. Reuse a shell-owned `Main`; never place `Main` inside `Page` or `PageContent`.
- **Implement app layout**: Use Grommet's `Grid` component to create a consistent app layout with header, sidebar, main content area, and optional context panel.
- **Use navigation components**: Utilize Grommet's `Nav`, `Menu`, and `Anchor` components to build intuitive and accessible navigation menus.
- **Ensure light/dark mode support**: Leverage Grommet's theming capabilities to provide seamless light and dark mode experiences.
- **Ensure responsiveness**: Use Grommet's responsive design features to create layouts that adapt to various screen sizes and devices. See [grommet-responsive.instructions.md](grommet-responsive.instructions.md) for more details.
- **Apply surfaces by role**: Follow `color-use-surface-tokens-by-role` and `layout-contain-only-when-needed` for page, container, and floating-layer backgrounds. Do not set `background` on `Main`, `Page`, or `PageContent`: the theme supplies the page background, and content sits directly on it.

## App Layout

An app's primary layout or shell should be created with Grommet's `Grid` and consist of the following key areas:

1. **Header**: Use the `Header` component for the top navigation bar, which typically contains the application title, logo, workspace context switcher, and global services such as notifications, user preferences, and account management.
2. **Sidebar**: See [Navigation](#navigation) for implementing a sidebar navigation. This provides the main navigation for the application.
3. **Main content area**: Use the `Main` component to define the main content area where the primary content of each page will be displayed.
4. **Context panel**: Optionally, use a `Box` or `Layer` component for a context panel that provides additional information or actions related to the main content.

## Navigation

Use Grommet's `Nav`, `Menu`, and `Anchor` components to create intuitive and accessible navigation menus.

1. **Primary navigation**: Compose Grommet's `Nav`, `List`, `Button`, `Collapsible`, and `Layer` primitives to implement sidebar navigation. The nav sidebar takes up space in the layout, so it is a container: give it `background="background-surface-tone-1"`. Do not set a background on `Main`:

   ```jsx
   <Box gridArea="nav" as="aside" background="background-surface-tone-1">
     <Nav>{/* navigation items */}</Nav>
   </Box>
   <Main gridArea="main">
     {/* Page content */}
   </Main>
   ```

2. **Breadcrumbs**: Use the `parent` prop of `PageHeader` to populate breadcrumbs, giving users context about their location within the application.
3. **Skip to content**: Implement a "Skip to Content" link at the top of your pages using `SkipLinks` (container) and `SkipLink` (each link) from `grommet`. Place `<SkipLinks>` before `<Header>` and pair each `SkipLink` `id` with a matching `id` on the target (e.g. `<Main id="main-content">`). `SkipTo` does not exist in grommet 2.x — verify component availability against the installed `grommet` version before assuming it exists.

## Page Layout

This section covers individual pages within the application's `Main` content area.

1. **Page structure**: Inside the existing `Main`, use `Page` containing `PageContent`, with `PageHeader` followed by the page's content. If there is no shell-owned `Main`, wrap `Page` in one. These components provide the main landmark, responsive margins, and page heading.
   - **Never add `pad` to `PageContent`** — its internal padding is managed entirely by `grommet-theme-hpe`. Adding a `pad` prop overrides the theme's responsive page margins.
2. **Layout components**: Use `Box` and `Grid` for content layouts, and contextual `Header` and `Footer` where appropriate. `Main` belongs outside `Page`, not inside the page content.

### Content Containers

When structuring content within pages, use Grommet's `Box`, `Card`, and semantic HTML `as` props to create well-defined content areas.

1. **Box**: Use `Box` for flexible layout and spacing of content sections.
2. **Card**: Use `Card` (with `CardHeader`, `CardBody`, `CardFooter`) to encapsulate related information or actions in a visually distinct manner.
3. **Section**: Use `<Box as="section">` to group related content and provide clear separation between different parts of the page.

## Content Hierarchy and Spacing

- **Spacing rhythm**: Follow `spacing-page-rhythm` and `spacing-card-grid-gaps` in `knowledge/core/data/foundations/spacing.yaml`: `xxlarge` between a page's primary content regions (whether arranged in rows or columns), `xlarge` between content sections, `small` between a section heading and its body, and `small` by default between cards (`spacing-small`, 16px in the default dimension mode; use `gap="small"`). Keep `medium` for other peers inside a section. Let the theme resolve responsive values rather than hardcoding pixels.
- **Consistent margins and padding**: Use consistent margins and padding throughout the application to maintain visual harmony.
- **Typography hierarchy**: Use Grommet's typography components (`Heading`, `Text`) to establish a clear hierarchy of information, making it easier for users to scan and understand content.

---

## Related References

- [coding-guidelines.instructions.md](coding-guidelines.instructions.md): General Grommet component, token, and accessibility rules.
- [grommet-responsive.instructions.md](grommet-responsive.instructions.md): Responsive design patterns for layouts.
- [grommet-data.instructions.md](grommet-data.instructions.md): Presenting and manipulating data collections.
