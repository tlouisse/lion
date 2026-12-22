---
kind: candidate
layer: core
parts:
  - Hover intent
  - Platform watchlist
  - Research
title: 'Hover intent'
eleventyNavigation:
  key: Research >> Platform watchlist >> Hover intent
  title: Hover intent
  order: 10
  parent: Research
---

# Hover intent

`interestfor` is the declarative hover/focus intent relationship that tooltips need. The
specification change is open in [whatwg/html#11006](https://github.com/whatwg/html/pull/11006);
nothing ships it yet.

**Today (a):** our own timers and listeners. **Direction (b):** an explicit ask to implementers —
this is one of the gaps where the right answer is a platform answer, and it is cheap to specify.
