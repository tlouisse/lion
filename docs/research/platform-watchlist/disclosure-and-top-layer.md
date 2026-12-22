---
kind: candidate
layer: core
parts:
  - Disclosure and the top layer
  - Platform watchlist
  - Research
title: 'Disclosure and the top layer'
eleventyNavigation:
  key: Research >> Platform watchlist >> Disclosure and the top layer
  title: Disclosure and the top layer
  order: 5
  parent: Research
---

# Disclosure and the top layer

| candidate                      | serialisable / SSG | engines                                       | what it does not solve                        |
| :----------------------------- | :----------------- | :-------------------------------------------- | :-------------------------------------------- |
| `popover` + `popovertarget`    | yes, attributes    | Chrome 116, Firefox 125, Safari 17 / iOS 18.3 | cross-root targets                            |
| `dialog.showModal()`           | no, JavaScript     | all                                           | top layer only via script, focus trap is ours |
| `popover` + anchor positioning | no                 | Chrome, partly elsewhere                      | replaces popper.js; needs feature detection   |

Chrome's own guidance is explicit that a menu, dropdown, tooltip, hovercard or toast belongs on
`popover`, not on `<dialog>`.

**Today (a):** `OverlayController` on `dialog` plus popper.js. The focus trap is already gone with
`dialog`; popper.js moves behind a dynamically imported entry point selected by feature detection,
so it is only loaded where anchoring is not available.
**Direction (b):** `popover` as the disclosure mechanism, with anchor positioning where supported
and popper.js as the fallback — fewer bytes, no own focus trap.
