# Migrating from HPE Theme 8.x to 9.x

<!--
Draft. Proposed arrangement, not yet agreed: this file is reviewed by pull
request and then published as the wiki page
https://github.com/grommet/grommet-theme-hpe/wiki/Migrating-from-HPE-Theme-8.x-to-9.x
To publish, copy everything below the "Draft for review" note into that page.
The wiki supplies the title, so leave out the heading above. Links are absolute
so that the text can be pasted as it is.
-->

> **Draft for review. Not published.** Written on 15 December 2026 against `grommet-theme-hpe@9.0.0-alpha.3`, which uses `hpe-design-tokens@3.0.0-alpha.13`. v9 is still in alpha, so details can change. Passages marked **Not settled yet** are waiting on a decision, and they are collected under [Still to be decided](#still-to-be-decided). Remove this note, those passages and that section before publishing.

`grommet-theme-hpe` v9 brings surfaces to Grommet applications. Surfaces are the backgrounds a page is built from: the page itself, the containers on it, and anything that opens over it, such as a menu or a modal. v9 adds a color for each of those roles and uses them in its components. In light mode, this moves the look from a grey page with white containers to a white page with lightly toned containers.

Upgrading removes nothing. No color has been removed or renamed, the colors you use today keep their values, and no component props have changed. Two things need your attention:

- **A few components look different as soon as you upgrade**, because the theme now gives them a surface color. See [What changes when you upgrade](#what-changes-when-you-upgrade).
- **The page and container backgrounds in your own code should move to the surface colors.** You choose when. This is the part that changes how your application looks in light mode, and that change is intended. See [Upgrading to v9.x](#upgrading-to-v9x).

There is also one detail for code that reads the theme object directly. See [If you read the theme object directly](#if-you-read-the-theme-object-directly).

For the complete list of changes, see the [release notes](https://github.com/grommet/grommet-theme-hpe/releases).

## Contents

- [The surface colors](#the-surface-colors)
- [What changes when you upgrade](#what-changes-when-you-upgrade)
- [Upgrading to v9.x](#upgrading-to-v9x)
  - [Step 1: Install v9](#step-1-install-v9)
  - [Step 2: See what the upgrade changed](#step-2-see-what-the-upgrade-changed)
  - [Step 3: Learn which color replaces which](#step-3-learn-which-color-replaces-which)
  - [Step 4: Let the codemod make the first pass](#step-4-let-the-codemod-make-the-first-pass)
  - [Step 5: Go through each screen](#step-5-go-through-each-screen)
  - [Step 6: Test in light and dark mode](#step-6-test-in-light-and-dark-mode)
- [Common questions](#common-questions)
- [Color reference](#color-reference)

## The surface colors

v9 adds four colors. Each is named for the job a background does, and that job is how you choose between them. They are the same colors designers use in Figma, so a design and its build name backgrounds the same way.

| Color | What it is for |
| --- | --- |
| `background-surface-base` | The page. Content and containers sit on it. |
| `background-surface-tone-1` | A container on the page or on a floating layer, such as a card, a panel or a grouped section. |
| `background-surface-tone-2` | A container inside a `background-surface-tone-1` container. |
| `background-surface-floating` | Anything that opens over the page: modals, drawers, menus, tooltips and toasts. |

The two tones take turns. A container uses the tone that the container behind it does not use: tone 1 on the page, tone 2 inside that, tone 1 again inside that, for as deep as your layout goes. The numbers are only labels. Tone 2 does not mean "second level", and neither tone is stronger than the other.

A floating layer starts the sequence again, so a card inside a modal uses tone 1, the same as a card on a page.

Some backgrounds are not surfaces and stay as they are: status backgrounds such as `background-critical`, accent backgrounds, and `background-contrast` for a small fill inside a component, such as a card footer or a table header band.

[Understanding surfaces](https://design-system.hpe.design/foundation/surfaces) explains the model. [Designing with surfaces](https://design-system.hpe.design/foundation/designing-with-surfaces) helps you decide whether content needs a container at all.

## What changes when you upgrade

These changes arrive with the new version. You get them without editing any code.

| Component | Background in v8 | Background in v9 | Light mode | Dark mode |
| --- | --- | --- | --- | --- |
| Card | `background-front` | `background-surface-tone-1` | White becomes light grey | No change |
| Toast notifications | `background-front` | `background-surface-floating` | No change | Slightly darker |
| Toggle handle, and the tick in a selected CheckBox | `background-front` | `background-surface-floating` | No change | Slightly darker |
| Layer, Tip and Drop, including the drops of Menu, Select, SelectMultiple and Search | `background-floating` | `background-surface-floating` | No change | No change |
| Wizard | `background-back`, with a `background-front` footer | `background-surface-base`, with a `background-surface-tone-1` footer | The wizard's background becomes white and its footer light grey | No change |

Layers, tips and drops move to the new floating color, which has the same value as the color they used before, so they look the same. The overlay behind a modal has not changed.

The theme's `background` color, which Grommet uses for the page when you don't set one, now points to `background-surface-base`. Its value is the same as before in both modes, so `<Grommet theme={hpe}>` and `<Box background="background">` look as they did.

> **Not settled yet:** The Wizard row describes `9.0.0-alpha.3`. In that version the header and the step content are still white, so in light mode they no longer stand out from the wizard's white background. [grommet-theme-hpe#670](https://github.com/grommet/grommet-theme-hpe/pull/670) gives them tone 1.

### Check your cards first

In v8, a common light mode layout was a grey page, set with `background-back`, with white cards on it. In v9 a card is light grey by default, and that is the same grey as `background-back`. On a page that still sets `background-back`, the cards blend into the page after the upgrade.

_Screenshot to add: the same page of cards in v8 and in v9 before migrating, light mode._

That is the main reason to plan the migration below for the same release as the upgrade. Dark mode is not affected, and a card that sets its own `background` keeps it.

### If you read the theme object directly

Most applications pass color names to components and never need this. It matters only if your code looks inside the theme.

In v8, `theme.global.colors.background` was an object with `light` and `dark` values. In v9 it is the name `'background-surface-base'`, so `theme.global.colors.background.light` is `undefined`.

```jsx
// Before
const pageColor = theme.global.colors.background.light;

// After
const pageColor = theme.global.colors['background-surface-base'].light;
```

To get the color for the current mode, `normalizeColor('background', theme)` from `grommet/utils` works in both versions.

## Upgrading to v9.x

### Step 1: Install v9

If you are not on the latest 8.x yet, move to it first. Then the only differences you see next are the ones v9 makes.

| Package manager | Command |
| --- | --- |
| npm | `npm install grommet-theme-hpe@9` |
| Yarn | `yarn upgrade grommet-theme-hpe@9` |
| pnpm | `pnpm update grommet-theme-hpe@9` |

v9 needs Grommet 2.59.0 or later, React 16.13.1 or later, and styled-components 6. These are the same requirements as 8.3, so if you are on 8.3 there is nothing else to update.

The theme brings in `hpe-design-tokens` v3 by itself. If your application also lists `hpe-design-tokens` in its own `package.json`, move that to v3 in the same change, so that your code and the theme read the same design tokens.

> **Not settled yet:** 9.0.0 is not published. Until it is, the prerelease is on the `alpha` tag (`npm install --save-exact grommet-theme-hpe@alpha`) and is not meant for production. The requirements above are those of `9.0.0-alpha.3` and need confirming at release.

### Step 2: See what the upgrade changed

Run your application and look at it in light and dark mode before you edit anything. That shows you what the upgrade alone has changed. The places to look:

- Cards in light mode, above all on pages that set `background-back`.
- Toast notifications and toggles in dark mode.
- Any Wizard.
- Anything that reads `theme.global.colors.background` directly.

If you have visual regression tests, expect them to report differences in these places.

### Step 3: Learn which color replaces which

Now for the backgrounds you set yourself. Start from what each element is, then replace the color it uses today.

| What the element is | The color it probably uses today | Change it to |
| --- | --- | --- |
| The page | `background-back` | `background-surface-base`. Often you can remove the prop, because the theme already supplies this color. |
| A container on the page, or on a floating layer | `background-front` | `background-surface-tone-1`. On a `Card`, remove the prop, because this is now the default. |
| A container inside another container | `background-front`, `background-back` or `background-contrast` | The tone that its parent does not use. |
| Something that opens over the page | `background-floating` or `background-front` | `background-surface-floating` |

**Choose by what the element is, and expect its color to change.** `background-back` and `background-surface-base` are both "the page", but in light mode one is grey and the other is white. That difference is the new look.

It can be tempting to keep today's appearance by matching colors: the grey page to the grey tone, the white card to the white tone. Please don't. Your page would then be using a container color, and components that choose their own surface, such as Card, would no longer stand out from it.

Dark mode is quieter. There, the page, a container on the page and a floating element each already have the value of the surface color that replaces them, so those three changes are invisible. Nested containers can still change, because they now take turns between the two tones.

Two colors to leave alone unless you are sure:

- **`background-default`** is not part of this migration. It keeps its value and is not a surface. Where it is doing the job of a page or a container, give it the surface color for that job. Anywhere else, leave it.
- **`background-contrast`** is still the color for a small fill inside a component. Only change it where the element is really a container in its own right, as in the nested example under Step 5.

### Step 4: Let the codemod make the first pass

A codemod can do the mechanical part for you. It replaces the earlier colors where it can tell from the surrounding code what an element is, and it writes a report of what it changed and what it left for you to decide.

```bash
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --scan
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --dry --report .tmp/preview.md
npx hpe-design-system-codemods migrate-theme-v8-to-v9-surfaces src/ --report .tmp/applied.md
```

The first command only reports. The second shows what would change without writing to your files. The third applies the changes.

Treat what it does as a proposal. The codemod can't see your layout, so it assumes a `background-front` container sits directly on the page, gives it tone 1, and lists it in the report for you to check. It never removes a container or its padding. The [surface codemod guide](https://github.com/grommet/hpe-design-system/blob/master/packages/codemods/migration_guides/MIGRATE_THEME_V8_TO_V9_SURFACES.md) covers its options, its reports and its limits.

> **Not settled yet:** The codemod is in review in [#6921](https://github.com/grommet/hpe-design-system/pull/6921) and is not on npm yet. Its commands and behavior can still change, including whether it replaces `background-front` or only warns about it.

### Step 5: Go through each screen

Work through one screen at a time, and change the page and its containers together. A screen that is half migrated tends to look wrong in light mode: white containers on a white page, or grey cards on a grey page.

The examples below come from the design system's own migration of its documentation site and examples ([#6879](https://github.com/grommet/hpe-design-system/pull/6879), [#6881](https://github.com/grommet/hpe-design-system/pull/6881), [#6904](https://github.com/grommet/hpe-design-system/pull/6904) and [#6906](https://github.com/grommet/hpe-design-system/pull/6906)), simplified to show the change.

#### The page

Where a page or a full-width section sets `background-back`, remove it. The theme supplies the page color.

```jsx
// Before
<PageContent background={{ fill: 'horizontal', color: 'background-back' }}>

// After
<PageContent>
```

Where you do need to name the page color, use `background-surface-base`.

```jsx
// Before
<Grommet theme={hpe} background="background-back">

// After
<Grommet theme={hpe} background="background-surface-base">
```

If the page background is set in one place for the whole application, changing it changes every screen at once. Plan the container changes for the same release, or set the new page background screen by screen while you work through them.

#### Containers and cards

A container that sits on the page takes tone 1.

```jsx
// Before
<Box background="background-front" pad="xlarge">

// After
<Box background="background-surface-tone-1" pad="xlarge">
```

A `Card` is tone 1 without being told, so remove a background that only repeated the old default.

```jsx
// Before
<Card background="background-front">

// After
<Card>
```

#### Containers inside containers

A container inside a tone 1 container takes tone 2, and so on in turn.

```jsx
// Before: a highlighted block inside a card
<Box background="background-contrast" round="small" pad="small">

// After: the card is tone 1, so the block inside it is tone 2
<Box background="background-surface-tone-2" round="small" pad="small">
```

A card does not work this out for you. When a `Card` sits inside a tone 1 container, set the tone where you place it:

```jsx
<Card background="background-surface-tone-2">
```

> **Not settled yet:** Whether `Card` keeps tone 1 as a fixed default or picks its tone when nested is an open question on [#6259](https://github.com/grommet/hpe-design-system/issues/6259). The paragraph above describes `9.0.0-alpha.3`.

#### Floating elements

Layers, drops, menus, tips and toasts already use the floating color, so they need nothing from you. Change only the floating elements you built yourself, and any `Layer` where you set a background.

```jsx
// Before: search results that open over the page
<Box background="background-front" round="medium" gap="xsmall">

// After
<Box background="background-surface-floating" round="medium" gap="xsmall">
```

Inside a floating element the tones start again, so the first container in a modal takes tone 1.

A side navigation or a side panel is not floating. It takes up room in the layout and content sits beside it, so treat it as a container.

#### Containers you may not need any more

On a grey page, a white container was often the only way to make a table or a form stand out. On a white page, many of those containers have no job left. Tables, lists and short forms usually sit directly on the page now.

```jsx
// Before: a white pane so that the table stood out from the grey page
<Box background="background-front" pad="medium" round="xlarge" gap="small">
  <Heading level={2}>Devices</Heading>
  <DataTable columns={columns} data={devices} />
</Box>

// After: the table sits on the page
<Box gap="small">
  <Heading level={2}>Devices</Heading>
  <DataTable columns={columns} data={devices} />
</Box>
```

When you remove a container, also remove the rounding and the padding that only existed to inset it. [Designing with surfaces](https://design-system.hpe.design/foundation/designing-with-surfaces) has four questions that tell you when a container is still earning its place. If you are unsure, ask your designer.

#### Colors the codemod can't follow

Search by hand for colors that reach a component indirectly:

- Constants and helpers, such as `const pageBackground = 'background-back'`.
- Backgrounds chosen by a condition or returned from a function.
- Your own theme overrides. If you extend `hpe` and set a background for `card`, `layer`, `tip`, `notification` or `global.drop`, your value replaces the new default.
- Hard-coded values, such as `#f7f7f7` used as a page background.

### Step 6: Test in light and dark mode

- Look at every migrated screen in both modes. Most of the difference shows in light mode.
- Open modals, drawers, menus and toasts, and check containers inside them.
- Check hover, selected and focus states on rows, list items and cards that sit on a toned container.
- Check narrow widths, where rows of cards become stacks.
- Update visual regression baselines once the screens look right. Differences in light mode are expected.

## Common questions

**Do I have to migrate my own backgrounds straight away?**

No. `background-back`, `background-front` and `background-floating` are still in the theme with the values they had in v8. They are not deprecated in v9, and no removal date has been set. Use the surface colors for new work, and move existing screens when it suits your release plan.

**Can I upgrade now and migrate later?**

Yes. The thing to manage is cards in light mode, because a grey page that has not been migrated hides them. To hold cards at their v8 color until you are ready, override the theme, and remove the override in the release where you migrate:

```jsx
import { deepMerge } from 'grommet/utils';
import { hpe } from 'grommet-theme-hpe';

const theme = deepMerge(hpe, {
  card: { container: { background: 'background-front' } },
});
```

The override applies to every card. If you migrate some screens while it is in place, set `background="background-surface-tone-1"` on the cards of those screens, or they will be white on a white page.

> **Not settled yet:** This override works with `9.0.0-alpha.3`. Whether the design system team wants to recommend it as the way to phase a migration has not been discussed.

**Why does dark mode look almost the same after I migrate?**

In dark mode, the page, a container on the page and a floating element already have the values of the surface colors that replace them. The change is still worth making there. The surface colors are the ones the theme's own components use, so your backgrounds stay in step with them if the values are adjusted later.

**My page uses `background`, or sets no background at all. Do I need to change it?**

No. `background` now points to `background-surface-base`, and Grommet uses it for the page when you don't set one. You are already on the right color.

**I use `hpe-design-tokens` without Grommet. Where do I look?**

See [Migrating from v2 to v3](https://design-system.hpe.design/design-tokens/versioning#migrating-from-v2-to-v3) in the design tokens documentation. The roles are the same. The token names are written with dots, for example `background.surface.base`, and in CSS they are custom properties such as `--hpe-color-background-surface-base`.

**Where can I get help?**

Ask in `#hpe-design-system` on Slack, or open an issue in [grommet/hpe-design-system](https://github.com/grommet/hpe-design-system/issues).

## Color reference

Values at `9.0.0-alpha.3`. They can be adjusted in later releases, which is one more reason to choose a color for its job and not for its value.

| Color | Light | Dark |
| --- | --- | --- |
| `background-surface-base` | `#ffffff` | `#1d1f27` |
| `background-surface-tone-1` | `#f7f7f7` | `#292d3a` |
| `background-surface-tone-2` | `#ffffff` | `#22252e` |
| `background-surface-floating` | `#ffffff` | `#22252e` |

The earlier colors, unchanged from v8:

| Color | Light | Dark |
| --- | --- | --- |
| `background-back` | `#f7f7f7` | `#1d1f27` |
| `background-front` | `#ffffff` | `#292d3a` |
| `background-floating` | `#ffffff` | `#22252e` |

In light mode, tone 2 is the same white as the page and as a floating layer. That is why the first container on either one takes tone 1, and why a container that should match what is behind it takes no background at all.

You may also notice `surface-10`, `surface-20` and `surface-30` among the theme's colors, and `--hpe-color-surface-10` and its neighbors in the CSS. They are internal reference values behind the four surface colors. Don't use them directly.

## Still to be decided

For reviewers. Remove this section before publishing.

- **Card when nested.** A fixed tone 1 default, or a tone chosen from what the card sits on. Open question on [#6259](https://github.com/grommet/hpe-design-system/issues/6259).
- **Wizard.** Header and step content surfaces are in review in [grommet-theme-hpe#670](https://github.com/grommet/grommet-theme-hpe/pull/670). Toast, page background and Wizard are not yet ticked on the validation list in [#6810](https://github.com/grommet/hpe-design-system/issues/6810).
- **Skeleton and Stepper.** The theme does not set a background for Skeleton or for the pending and error Stepper indicators, so they still take `background-back` and `background-front` from Grommet's defaults. Decide whether they move to surface colors in 9.0.
- **A grey page.** Whether v9 offers a supported way to keep a grey page is open on [#6290](https://github.com/grommet/hpe-design-system/issues/6290). If it does, the paragraph in Step 3 about matching colors should point to it.
- **Other v9 changes.** Whether page spacing ([#6706](https://github.com/grommet/hpe-design-system/issues/6706)) or anything else tracked under [#6262](https://github.com/grommet/hpe-design-system/issues/6262) ships in 9.0. At `9.0.0-alpha.3`, the surface changes are the only differences from 8.3.2. Each addition needs its own section here.
- **Codemod.** In review in [#6921](https://github.com/grommet/hpe-design-system/pull/6921). [#6807](https://github.com/grommet/hpe-design-system/issues/6807) asks for warnings in place of automatic replacement, and the pull request replaces. Step 4 follows the pull request.
- **Phasing a migration.** Whether to recommend the Card override under Common questions.
- **Application shell.** Designing with surfaces says the global header, navigation and side panels are not covered yet. This guide says only that side navigation and side panels are containers.
- **CheckBox tick in dark mode.** It changes because the theme's `checkBox.color` reads the Switch handle token. Confirm that this is intended.
- **`surface-10`, `surface-20` and `surface-30`.** Whether the theme should keep exposing these internal values in its colors.
- **Release details.** The final version, the peer dependency ranges and the `hpe-design-tokens` range. The alpha pins `3.0.0-alpha.13` exactly.
- **Links that are not live yet.** Understanding surfaces ([#6653](https://github.com/grommet/hpe-design-system/pull/6653)), Designing with surfaces ([#6655](https://github.com/grommet/hpe-design-system/pull/6655)), the v2 to v3 section of the versioning page, and the surface codemod guide ([#6921](https://github.com/grommet/hpe-design-system/pull/6921)). The release notes link should point at the v9.0.0 release once it exists.
- **Screenshots.** Earlier guides show before and after images. This one needs at least cards in light mode, and a toast and a toggle in dark mode.
