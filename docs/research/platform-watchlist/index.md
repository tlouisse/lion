---
parts:
  - Platform watchlist
  - Research
title: 'Platform watchlist'
eleventyNavigation:
  key: Research >> Platform watchlist
  title: Platform watchlist
  order: 1
  parent: Research
---

# Platform watchlist

One table for everything platform-related: what the platform does not do (a **gap**, we ship a
workaround and pay for it), what it ships and we can adopt (a **candidate**), and how likely we are to
implement it. The two kinds are marked in a column instead of split into separate lists, so they can be
compared and ranked together.

Engine versions come from [web-features](https://web-platform-dx.github.io/web-features-explorer/)
unless another source is named. Baseline is quoted as `high` (widely available), `low` (newly
available) or `no` (not Baseline).

## How to read the table

- **Kind** — `gap`: the platform has no (complete) answer; we own a workaround and the entry states what
  it costs. `candidate`: the feature exists and can replace work we do in JavaScript. A candidate can
  still contain a gap (e.g. `:state()` ships, styling a state across a shadow boundary does not); that
  is named in its entry.
- **SSG compatible** — fully serialisable: the markup is the whole feature, and the first paint is correct
  with no script. Infra that needs hydration for its first visual effect does not count — that is a flash
  of unstyled content, and the hydration cost then cancels the performance win it was supposed to buy.
  `partial` means the declaration survives but a script-authored part does not; `n/a` means the feature is
  an event with no markup.
- **Our own baseline** — what `@lion/ui` still has to support, which is wider than Baseline: we also
  carry Safari 4 versions back, not just the newest Baseline entry. `in baseline` = works in the versions
  we support today; `newest only` = ships only in the current engine versions and needs a fallback for
  ours; `no` = one engine or none, so there is nothing to detect against.
- **Stability** — shipped does not mean bug-free, and it certainly does not mean accessible. `stable` =
  years of shipping and no open correctness issues that affect us; `known issues` = shipping with open
  bugs or a11y gaps we would inherit (e.g. `focusgroup` keyboard/anatomy issues, `popover` dismissing by
  touch on iOS, `@scope` and slotted content); `spec churn` = the shape of the API is still moving.
- **Likeliness** — our assessment of us implementing it. `unlikely`: we do not expect to ship it in this
  architecture (engine support too narrow, a11y risk, or the gap cannot be worked around acceptably).
  `maybe`: worth a spike, blocked on one engine, stability, or a fallback that still needs proving.
  `likely`: plan to adopt once detection and the fallback path are in place.
- **Replaces in Lion** — the code or the workaround it would remove.

## The table

| entry                                                                                              | kind      | SSG compatible                                 | our own baseline                     | stability                        | likeliness | replaces in Lion                                              |
| :------------------------------------------------------------------------------------------------- | :-------- | :--------------------------------------------- | :----------------------------------- | :------------------------------- | :--------- | :------------------------------------------------------------ |
| [Customizable `<select>`](/research/platform-watchlist/customizable-select/)                       | candidate | yes                                            | newest only (Safari 27, no Firefox)  | known issues (one engine)        | maybe      | `lion-select-rich`, its listbox dropdown and positioning      |
| [Anchor positioning](/research/platform-watchlist/anchor-positioning/)                             | candidate | partial (dynamic anchors are script)           | newest only (Safari 27, Firefox 162) | known issues (new)               | likely     | Popper inside the overlay controller                          |
| [Scoped registries](/research/platform-watchlist/scoped-registries/)                               | candidate | yes                                            | newest only (Safari 26)              | stable                           | likely     | the registry polyfill and per-shadow registries               |
| [Disclosure and the top layer](/research/platform-watchlist/disclosure-and-top-layer/)             | candidate | yes                                            | in baseline (popover Safari 17)      | known issues (iOS touch dismiss) | likely     | the overlay container and its JS placement                    |
| [Invoker commands](/research/platform-watchlist/invoker-commands/)                                 | candidate | yes                                            | newest only (Safari 26.2)            | stable                           | likely     | `@click` handlers that toggle `opened`                        |
| [Light dismiss](/research/platform-watchlist/light-dismiss/)                                       | candidate | yes                                            | newest only (Safari 27.3)            | known issues (new)               | maybe      | the outside-click listener                                    |
| [Focus model in lists](/research/platform-watchlist/focus-model-in-lists/)                         | candidate | yes                                            | no (Chrome only)                     | known issues (keyboard/anatomy)  | unlikely   | roving tabindex in menu, tabs, listbox                        |
| [Hover intent](/research/platform-watchlist/hover-intent/)                                         | candidate | yes                                            | no (Chrome only)                     | spec churn                       | unlikely   | the tooltip open/close timers                                 |
| [`::state()`](/research/platform-watchlist/state-pseudo-class/)                                    | candidate | partial (states set after upgrade)             | in baseline (Safari 17.4)            | stable                           | likely     | attribute-classes as the styling contract                     |
| [`ariaNotify()`](/research/platform-watchlist/aria-notify/)                                        | candidate | n/a (event)                                    | newest only (Safari 27)              | known issues (reader wording)    | maybe      | `aria-live` plumbing in form feedback and toasts              |
| [CSS module scripts](/research/platform-watchlist/css-module-scripts/)                             | candidate | no (script)                                    | no (no Safari)                       | known issues (new)               | maybe      | hand-rolled `adoptedStyleSheets` wiring                       |
| [Serializable adopted stylesheets](/research/platform-watchlist/serializable-adopted-stylesheets/) | gap       | no                                             | no                                   | spec churn (whatwg/html#11364)   | maybe      | duplicated inline styles in every server-rendered shadow root |
| [`@scope`](/research/platform-watchlist/css-scope/)                                                | candidate | yes                                            | newest only (Safari 26.4)            | known issues (slotted content)   | likely     | per-component style scoping workarounds                       |
| [`field-sizing`](/research/platform-watchlist/field-sizing/)                                       | candidate | yes                                            | newest only (Safari 26.2)            | stable                           | likely     | the `autosize` dependency                                     |
| [Scroll-driven animations](/research/platform-watchlist/scroll-driven-animations/) (extension)     | candidate | yes                                            | newest only (Safari 26)              | stable                           | maybe      | JS animation for drawer and sheet                             |
| [View transitions](/research/platform-watchlist/view-transitions/) (extension)                     | candidate | partial (cross-document yes, same-document no) | in baseline (Safari 18)              | stable                           | maybe      | JS page and dialog transitions                                |
| [`::slotted` and `has-slotted`](/research/platform-watchlist/has-slotted/)                         | candidate | yes                                            | no (Firefox only)                    | known issues (new)               | unlikely   | slot-inspection workarounds                                   |
| [SSR and the text tree](/research/platform-watchlist/ssr/)                                         | gap       | no (that is the gap)                           | n/a                                  | spec churn                       | likely     | client-only composition; the text tree workaround             |
| [Cross-root ARIA](/research/platform-watchlist/cross-root-aria/)                                   | gap       | no                                             | n/a                                  | spec churn (AOM)                 | unlikely   | idref-free aria workarounds and element reflection            |
| [Styles inside a shadow root](/research/platform-watchlist/styles-in-a-shadow-root/)               | gap       | partial                                        | n/a                                  | spec churn                       | maybe      | duplicated styles and `::part` forwarding                     |
| [ElementInternals](/research/platform-watchlist/element-internals/)                                | gap       | no (lost on the server)                        | n/a                                  | spec churn                       | maybe      | re-applied roles and states after hydration                   |
| [Attribute forwarding](/research/platform-watchlist/attribute-forwarding/)                         | gap       | no                                             | n/a                                  | spec churn                       | maybe      | host-attribute reflection into the shadow tree                |

## Which layer

A candidate is either **core** or **extension**. Core behaviour is what a component promises: a field
validates, a dialog traps focus, a select reports a value. Extension behaviour is what a consumer opts
into: motion, page transitions, a themed skin. That decides where a candidate lands when it is adopted —
core candidates replace code inside `@lion/ui`, extension candidates replace code in an extension package
that ships separately, so the core bundle does not grow with them.

Scroll-driven animations and view transitions are extension candidates for that reason. The portal's page
transitions are an extension concern; a dialog that morphs from its invoker is behaviour a component may
own.

## What this adds up to

- **SSG first.** Anything that can be a static document is a static document; an entry that only works
  after hydration is not SSG compatible, however new the feature is.
- **Light dom by default**, shadow dom where encapsulation earns its cost.
- **Serialisable relations** are the ones we can promise; JavaScript-only relations are an enhancement,
  never the contract.
- **Enhancement, not dependency**, for every candidate: each system detects and upgrades, so the
  baseline build stays small and treeshakable.
- **The core is a controller**, not a component: anything that can run without a custom element or a
  shadow root runs that way first, and the element is an adapter on top of it.

Every candidate answers the [requirements](/research/platform-watchlist/requirements/) before it can
replace code, and the core/extension split is what the
[controllers and directives](/research/platform-watchlist/controllers-and-directives/) page is for.
