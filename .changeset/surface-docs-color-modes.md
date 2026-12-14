---
'hpe-design-tokens': major
---

Group the four `color.background.surface` roles under Semantic > Color in All design tokens so they show the correct light and dark values.

If you used the alpha `surface` export from `hpe-design-tokens/docs`, switch to `light` and `dark` and keep the same token keys. For example, replace `surface['hpe.color.background.surface.base']` with `light['hpe.color.background.surface.base']` or `dark['hpe.color.background.surface.base']`. Runtime token exports and Figma collections are unchanged.
