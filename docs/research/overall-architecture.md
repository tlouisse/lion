---
parts:
  - Overall architecture
  - Research
title: 'Overall architecture'
eleventyNavigation:
  key: Research >> Overall architecture
  title: Overall architecture
  order: 6
  parent: Research
---

# Overall architecture

How the systems relate to each other, and what a primitive is.

**A primitive** is the smallest unit that owns one platform concern: focus, disclosure, validation,
formatting. It is projected onto a custom element or a directive, holds no html or css of its own,
and is typed — all data lives there, which is why controllers are preferred over mixins.

**A system** is a composition of primitives with a contract: the form system owns validity, value
and registration; the disclosure system owns open state and the top layer; the interactive list
system owns focus navigation and selection.

**A component** is a static template plus a controller that projects the primitives it needs.

```
component  →  template (html + css, logic free, data-part markers)
           →  controller (typed data, binds markers, exposes _…Node)
           →  primitives (focus, disclosure, validation, …)
```

**Todo:** this section needs the naming settled (system vs primitive vs mixin vs controller) and a
diagram before it is published.
