---
kind: candidate
layer: core
parts:
  - :state() for cross-root styling
  - Platform watchlist
  - Research
title: ':state() for cross-root styling'
eleventyNavigation:
  key: Research >> Platform watchlist >> :state() for cross-root styling
  title: :state() for cross-root styling
  order: 11
  parent: Research
---

# :state() for cross-root styling

`CustomStateSet` and `:state()` are widely available since May 2024 and they let a component be
styled from outside without a `::part` surface. Measured, however:

| scenario                           | result                                                                                                                                |
| :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| plain `<div>.attachInternals()`    | `NotSupportedError`                                                                                                                   |
| autonomous custom element          | works, `:state(open)` matches                                                                                                         |
| customized built-in `<div is="x">` | element upgrades, `attachInternals()` throws `NotSupportedError` in Chromium 156; Safari does not support customized built-ins at all |

So states are reachable only from a defined custom element, only once script has run, and
therefore not from a server-rendered response. `:state()` belongs in the styling story for
extended components; it is not a primitive strategy, because a primitive also runs on plain
elements and must survive SSG.
