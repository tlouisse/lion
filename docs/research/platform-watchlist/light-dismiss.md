---
kind: candidate
layer: core
parts:
  - Light dismiss
  - Platform watchlist
  - Research
title: 'Light dismiss'
eleventyNavigation:
  key: Research >> Platform watchlist >> Light dismiss
  title: Light dismiss
  order: 9
  parent: Research
---

# Light dismiss

`closedby` on `<dialog>` is the declarative light-dismiss switch, but it is not Baseline: it is
available in Chromium only, while `popover` gives light dismiss in every engine.

**Today (a):** popover, or a listener that closes the dialog. **Direction (b):** `closedby` where
it exists; not a dependency.
