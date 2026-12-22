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

What the platform gives us, what it does not, and what is on its way. This page is a watchlist, not a
status report: it separates the things the platform does _not_ do yet (we ship a workaround and pay for
it) from the things that _do_ exist and that we are waiting to adopt (we ship less code once they are
safe to depend on).

Engine versions come from [web-features](https://web-platform-dx.github.io/web-features-explorer/)
unless another source is named. Baseline is quoted as `high` (widely available), `low` (newly
available) or `no` (not Baseline).

## Two kinds of entry

| kind          | what it means                                                                                            | what we do                                                                        |
| :------------ | :------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------- |
| **Gap**       | the platform has no answer, or an incomplete one (e.g. declarative cross-shadow-root idrefs in the AOM). | we own a workaround, and the entry states what it costs.                          |
| **Candidate** | the feature exists in at least one engine and can replace work we do in JavaScript.                      | we track readiness, name the requirements, and keep the old path as the fallback. |

A candidate can contain a gap: `:state()` ships, styling a state _across_ a shadow boundary does not.
Such an entry is listed as a candidate and names the remaining gap in its own text.

Every candidate is judged against the same list of
[requirements](/research/platform-watchlist/requirements/): declarative server rendering, a measurable
performance win, backwards compatibility, accessibility, theming, and a core that works without custom
elements or shadow roots. That last one is why the
[controller and directive primitives](/research/platform-watchlist/controllers-and-directives/) matter:
the logic has to be usable in a plain document too, or the platform win only benefits one deployment
shape.

## Gaps

| #   | gap                                                                                  | what it decides                                              |
| :-- | :----------------------------------------------------------------------------------- | :----------------------------------------------------------- |
| 0   | [SSR and the text tree](/research/platform-watchlist/ssr/)                           | where the markup ends up, and therefore who can read it      |
| 1   | [Cross-root ARIA](/research/platform-watchlist/cross-root-aria/)                     | whether a relation can be written in markup at all           |
| 2   | [Styles inside a shadow root](/research/platform-watchlist/styles-in-a-shadow-root/) | whether the first paint is styled                            |
| 3   | [ElementInternals](/research/platform-watchlist/element-internals/)                  | whether a server-rendered component keeps its role and state |
| 4   | [Attribute forwarding](/research/platform-watchlist/attribute-forwarding/)           | whether a host attribute can reach the element inside        |

## Candidates

| #   | candidate                                                                              | layer     | Baseline                           | replaces in Lion                                  |
| :-- | :------------------------------------------------------------------------------------- | :-------- | :--------------------------------- | :------------------------------------------------ |
| 0   | [Scoped registries](/research/platform-watchlist/scoped-registries/)                   | core      | low (146 / 159 / 26)               | the registry polyfill and its per-shadow registry |
| 1   | [Disclosure and the top layer](/research/platform-watchlist/disclosure-and-top-layer/) | core      | dialog high, popover low           | the overlay container and its JS placement        |
| 2   | [Invoker commands](/research/platform-watchlist/invoker-commands/)                     | core      | low (135 / 144 / 26.2)             | `@click` handlers that toggle `opened`            |
| 3   | [Light dismiss](/research/platform-watchlist/light-dismiss/)                           | core      | low (`closedby`, 134 / 141 / 27.3) | the outside-click listener                        |
| 4   | [Focus model in lists](/research/platform-watchlist/focus-model-in-lists/)             | core      | no (`focusgroup`, Chrome 150)      | roving tabindex in menu, tabs, listbox            |
| 5   | [Hover intent](/research/platform-watchlist/hover-intent/)                             | core      | no (`interestfor`, Chrome 149)     | the tooltip open/close timers                     |
| 6   | [`::state()`](/research/platform-watchlist/state-pseudo-class/)                        | core      | high (125 / 126 / 17.4)            | attribute-classes as the styling contract         |
| 7   | [Customizable `<select>`](/research/platform-watchlist/customizable-select/)           | core      | no (135 / – / 27)                  | `lion-select-rich` and its listbox dropdown       |
| 8   | [Anchor positioning](/research/platform-watchlist/anchor-positioning/)                 | core      | low (157 / 162 / 27)               | Popper inside the overlay controller              |
| 9   | [`ariaNotify()`](/research/platform-watchlist/aria-notify/)                            | core      | low (141 / 150 / 27)               | `aria-live` plumbing in form feedback and toasts  |
| 10  | [CSS module scripts](/research/platform-watchlist/css-module-scripts/)                 | core      | no (123 / 147 / –)                 | hand-rolled `adoptedStyleSheets` wiring           |
| 11  | [`@scope`](/research/platform-watchlist/css-scope/)                                    | core      | low (143 / 146 / 26.4)             | per-component style scoping workarounds           |
| 12  | [`field-sizing`](/research/platform-watchlist/field-sizing/)                           | core      | low (123 / 152 / 26.2)             | the `autosize` dependency                         |
| 13  | [Scroll-driven animations](/research/platform-watchlist/scroll-driven-animations/)     | extension | low (115 / 159 / 26)               | JS animation for drawer and sheet                 |
| 14  | [View transitions](/research/platform-watchlist/view-transitions/)                     | extension | low (111 / 144 / 18)               | JS page and dialog transitions                    |
| 15  | [`::slotted` and `has-slotted`](/research/platform-watchlist/has-slotted/)             | core      | has-slotted no (Firefox 136)       | slot-inspection workarounds                       |

## Which layer

A candidate is either **core** or **extension**. Core behaviour is what a component promises: a field
validates, a dialog traps focus, a select reports a value. Extension behaviour is what a consumer opts
into: motion, page transitions, a themed skin. The distinction decides where a candidate lands when it is
adopted — a core candidate replaces code inside `@lion/ui`, an extension candidate replaces code in an
extension package that ships separately, so the core bundle does not grow with it.

Scroll-driven animations and view transitions are extension candidates for that reason; the portal's own
page transitions are an extension concern, while a dialog that morphs from its invoker is behaviour a
component may own.

## What this adds up to

- **SSG first.** Anything that can be a static document is a static document.
- **Light dom by default**, shadow dom where encapsulation earns its cost.
- **Serialisable relations** are the ones we can promise; JavaScript-only relations are an
  enhancement, never the contract.
- **Enhancement, not dependency**, for every candidate: each system detects and upgrades, so the
  baseline build stays small and treeshakable.
- **The core is a controller**, not a component: anything that can run without a custom element or a
  shadow root runs that way first, and the element is an adapter on top of it.
