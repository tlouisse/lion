---
kind: gap
parts:
  - ElementInternals does not survive server rendering
  - Platform watchlist
  - Research
title: 'ElementInternals does not survive server rendering'
eleventyNavigation:
  key: Research >> Platform watchlist >> ElementInternals does not survive server rendering
  title: ElementInternals does not survive server rendering
  order: 4
  parent: Research
---

# ElementInternals does not survive server rendering

A server-rendered component that sets its role or ARIA state through `internals` loses it in the
serialised response: there is no serialisation for internals in declarative shadow DOM.

| candidate                                            | serialisable / SSG | status                                                                                      |
| :--------------------------------------------------- | :----------------- | :------------------------------------------------------------------------------------------ |
| role and ARIA attributes on the host in the template | **yes**            | works today                                                                                 |
| `internals.role` and `internals.aria*`               | no                 | [WICG/webcomponents#972](https://github.com/WICG/webcomponents/issues/972), open since 2022 |
| serialising internals into the declarative response  | no                 | no proposal exists                                                                          |

**Today (a):** role and ARIA on the host element, and light dom for the relations the host cannot
express. **Direction (b):** none — there is nothing to adopt yet.
