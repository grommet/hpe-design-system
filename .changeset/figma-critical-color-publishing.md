---
'hpe-design-tokens': patch
---

Keep three critical color variables published in Figma in every mode: `color.background.critical.strong.REST`, `color.background.critical.strong.hover`, and `color.icon.critical.DEFAULT.hover`. Their publishing setting differed between the default theme and the v1 and v0 modes, so they switched between published and hidden on each sync. This fix is separate from surfaces. No design token value or package output changes.
