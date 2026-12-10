# Global header

`GlobalHeader` is a candidate for formalization as a reusable pattern. It
composes Grommet `Header`, accepts caller-provided identity and actions, and
forwards header props. Its API and defaults should be evaluated against other
application headers before it is formalized.

The directory entry point exports `GlobalHeader`, `GlobalHeaderIdentity`,
`HeaderNav`, `MenuLayer`, `UserAvatar`, `UserContext`, and `useHeaderUser`, along
with their exported types, for composing application-specific headers.
