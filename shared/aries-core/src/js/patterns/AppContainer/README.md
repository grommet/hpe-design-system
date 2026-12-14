# App container

`AppContainer` is a candidate for formalization as a reusable layout pattern.
It wraps Grommet `Box` and forwards caller-provided content and props, allowing
its sizing and spacing defaults to be overridden. The overview dashboard is
its current consumer; its defaults and utility across other application
layouts should be evaluated before formalizing it as a pattern.

It is not a Grommet component and has no corresponding
`grommet-theme-hpe` theme object.
