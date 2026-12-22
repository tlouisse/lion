---
kind: candidate
layer: core
parts:
  - Invoker commands
  - Platform watchlist
  - Research
title: 'Invoker commands'
eleventyNavigation:
  key: Research >> Platform watchlist >> Invoker commands
  title: Invoker commands
  order: 8
  parent: Research
---

# Invoker commands

`commandfor` and `command` make a button's action declarative — **Baseline 2025**, all engines.
For Lion this is the declarative trigger that `popovertarget` only partly provides, and it removes
script from the disclosure path.

| candidate                | serialisable / SSG | engines                            |
| :----------------------- | :----------------- | :--------------------------------- |
| `popovertarget`          | yes                | Chrome 116, Firefox 125, Safari 17 |
| `commandfor` + `command` | yes                | Baseline 2025, all engines         |

**Today (a):** `popovertarget`, for reach. **Direction (b):** `commandfor` once our overlay system
can rely on it, with `popovertarget` as the fallback.
