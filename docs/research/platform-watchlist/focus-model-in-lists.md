---
kind: candidate
layer: core
parts:
  - Focus model in lists
  - Platform watchlist
  - Research
title: 'Focus model in lists'
eleventyNavigation:
  key: Research >> Platform watchlist >> Focus model in lists
  title: Focus model in lists
  order: 6
  parent: Research
---

# Focus model in lists

`focusgroup` is a focus-navigation mechanism, and the explainer is careful about it: it gives
_"focus navigation (**not selection**)"_. Selection tracking, typeahead and active-descendant
management stay ours, which is why the product here is the interactive list system and `focusgroup`
is an enhancement inside it.

| candidate                               | serialisable / SSG | engines                               | relation to Lion                    |
| :-------------------------------------- | :----------------- | :------------------------------------ | :---------------------------------- |
| interactive list system                 | n/a, ours          | all                                   | the system itself                   |
| `focusgroup` attribute                  | yes                | Chrome 150 only, no Firefox or Safari | enhancement where available         |
| `customizable select`                   | yes, markup        | Chrome 135, Safari 27, no Firefox     | future route for `lion-select`      |
| combobox pattern (WAI-ARIA select-only) | n/a                | all                                   | future route for `lion-select-rich` |

Sources: [focusgroup explainer](https://open-ui.org/components/scoped-focusgroup.explainer),
[open-ui on what focusgroup does not do](https://open-ui.org/components/focusgroup-v2.explainer).

**Today (a):** `InteractiveListMixin` speaks the focusgroup vocabulary — `block`, `inline`, scope —
and implements the parts the platform does not, so the swap to the attribute is a wrapper change
rather than a rewrite. See [the playground](https://tlouisse.github.io/lion/playground/#mode=scopedC).
**Direction (b):** the attribute where it exists, our implementation everywhere else.
