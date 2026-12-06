---
parts:
  - Platform gaps
  - Research
title: 'Platform gaps'
eleventyNavigation:
  key: Research >> Platform gaps
  title: Platform gaps
  order: 1
  parent: Research
---

# Platform gaps

What the platform does, what it does not do, and the direction that follows from it. Engine
versions come from [web-features](https://web-platform-dx.github.io/web-features-explorer/)
unless another source is named. Nothing here is a future we are waiting for: every gap carries
the workaround we ship today and what that workaround costs.

## The measurement that decides the rendering strategy

The same sentence, twice: once in the light DOM, once in a declarative shadow root. Nothing
else differs.

```html
<div>LIGHT — Lion form components validate input.</div>
<div>
  <template shadowrootmode="open">
    <p>SHADOW — Lion form components validate input.</p>
  </template>
</div>
```

Reading the page back through the paths a crawler or an assistant uses:

| extraction path                                   | LIGHT | SHADOW |
| :------------------------------------------------ | :---: | :----: |
| raw HTML                                          |  yes  |  yes   |
| regex tag strip                                   |  yes  |  yes   |
| `html2text`                                       |  yes  |  yes   |
| `markdownify` over bs4                            |  yes  |  yes   |
| `lxml` `text_content()`                           |  yes  |  yes   |
| `parse5` (spec parser, no scripting)              |  yes  |  yes   |
| bs4 `html.parser`                                 |  yes  |   no   |
| browser `document.body.textContent` / `innerText` |  yes  |   no   |
| accessibility tree                                |  yes  |  yes   |

Measured: in ChatGPT and Claude the shadow-root copy did not come back, while the light-dom copy
did. That matches the last two rows — the browser-derived text tree is the path those tools use,
and a declarative shadow root is not part of it. In a supporting engine the `<template>` element
is consumed by the parser and its contents move into the shadow root, so the text exists, is
announced to assistive technology, and is not in the document's text.

This is the reason light dom is the default rendering target rather than an accessibility
fallback: it is the only placement that survives every reader, and the only one that can be
authored in markup.

Google is the documented exception on the crawler side, and it says so itself: _"When Google
renders a page, it flattens the shadow DOM and light DOM content."_
([Search Central](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)).
Discovery is therefore pipeline-dependent, not a platform guarantee — which is exactly why the
strategy cannot rest on it.

## Gaps

### 1. Cross-root ARIA

A relation written from the light tree into a shadow tree, or between two shadow trees. Element
`id` in an attribute (`aria-labelledby`, `for`, `aria-activedescendant`) never crosses a shadow
boundary in any engine, and there is no serialisable mechanism that changes that.

| candidate                            | serialisable / SSG                | engines                                                       | what it does not solve                                                     |
| :----------------------------------- | :-------------------------------- | :------------------------------------------------------------ | :------------------------------------------------------------------------- |
| light DOM + `renderLight()`          | **yes**                           | all                                                           | nothing, but gives up encapsulation                                        |
| `ariaLabelledByElements` and friends | no, JavaScript only               | Chrome 135+, Firefox 136+, Safari 16.4+                       | markup, crawlers, the hydration window, `aria-owns` in Chrome              |
| `ShadowRoot.referenceTarget`         | no, JavaScript property           | Chrome 152 unflagged; Firefox 144 and Safari 26 behind a flag | one target per host; no `aria-activedescendant` to an option inside a root |
| `exportid`                           | was the only declarative proposal | —                                                             | withdrawn, replaced by reference target                                    |
| native `id` references across roots  | —                                 | never shipped                                                 | everything                                                                 |

Sources: [Export ID explainer](https://github.com/WICG/aom/blob/gh-pages/exportid-explainer.md)
(withdrawn), [Reference Target explainer](https://github.com/WICG/webcomponents/blob/gh-pages/proposals/reference-target-explainer.md),
[Alice Boxhall on what reference target does and does not solve](https://blogs.igalia.com/alice/reference-target-having-your-encapsulation-and-eating-it-too).

> Verify before publishing: the branch notes say Chrome 152 unflagged, web-features and the
> Chrome 151 beta notes say otherwise. One of the two is stale.

**Today (a):** light dom, so the relation is markup a consumer can read, a crawler can index and a
test can assert on — no hydration window. See [the playground](https://tlouisse.github.io/lion/playground/#mode=ssr)
for the rendered output.
**Direction (b):** reference target once it is unflagged in every engine we support, plus element
reflection where a JavaScript relation is acceptable.

### 2. Styles inside a shadow root

A shadow root cannot have a render-blocking resource. Stylesheets added by `<link>` or `<style>`
may therefore paint after the content they style, and declarative shadow DOM has no way to opt
into blocking.

| candidate                                               | serialisable / SSG    | engines                            | what it does not solve                   |
| :------------------------------------------------------ | :-------------------- | :--------------------------------- | :--------------------------------------- |
| `<style>` inline in the template                        | yes                   | every DSD engine                   | no caching or dedup, no `@import`        |
| `<link rel=stylesheet>` inside the root                 | yes, but not blocking | Chrome blocks, WebKit does not     | first-paint flash, spec ambiguity        |
| declarative adopted stylesheets                         | no                    | proposal only                      | `@import` forbidden, fetches nothing new |
| CSS module scripts (`import sheet … with {type:'css'}`) | no                    | Chrome 123, Firefox 147, no Safari | needs hydration                          |
| constructable stylesheets via JS                        | no                    | widely available                   | first paint is unstyled                  |

Sources: [whatwg/html#9232](https://github.com/whatwg/html/issues/9232) (open),
[WebKit 255640](https://bugs.webkit.org/show_bug.cgi?id=255640),
[Mozilla standards position #1081](https://github.com/mozilla/standards-positions/issues/1081):
_"A shadowroot cannot have a render blocking resource."_

**Today (a):** light dom, so the styles are in the document and block the first paint the ordinary
way. `UIBaseElement.adoptStyles()` still carries a `TODO: fix SSR` for the shadow-root path.
**Direction (b):** declarative adopted stylesheets, so a component can ship its css once and have
it shared and cached — at the cost of `@import` and of a fetch that must already be warm.

### 3. `ElementInternals` does not survive server rendering

A server-rendered component that sets its role or ARIA state through `internals` loses it in the
serialised response: there is no serialisation for internals in declarative shadow DOM.

| candidate                                            | serialisable / SSG | status                                                                                      |
| :--------------------------------------------------- | :----------------- | :------------------------------------------------------------------------------------------ |
| role and ARIA attributes on the host in the template | **yes**            | works today                                                                                 |
| `internals.role` and `internals.aria*`               | no                 | [WICG/webcomponents#972](https://github.com/WICG/webcomponents/issues/972), open since 2022 |
| serialising internals into the declarative response  | no                 | no proposal exists                                                                          |

**Today (a):** role and ARIA on the host element, and light dom for the relations the host cannot
express. **Direction (b):** none — there is nothing to adopt yet.

### 4. Disclosure and the top layer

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

### 5. Focus model in lists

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

### 6. Scoped registries, from v0 to v1

Not two exclusive options but one path with two challenges: migrating v0 smoothly onto the native
contract, and making that contract work under SSG/SSR. All scenarios are exercised in the branch.

| candidate                                         | serialisable / SSG | engines                                                                                                      |
| :------------------------------------------------ | :----------------- | :----------------------------------------------------------------------------------------------------------- |
| `shadowrootcustomelementregistry` on `<template>` | **yes**            | Chrome and Edge 146, Firefox 159, Safari 26 (Baseline since 2026-10-27)                                      |
| `ScopedElementsMixin` with the polyfill           | no                 | works today, ~84% global usage                                                                               |
| Lit SSR with scoped registries                    | —                  | [lit/lit#5359](https://github.com/lit/lit/issues/5359), open: only the global registry renders on the server |

**Today (a):** `ScopedElementsMixin`, with the polyfill where the platform is missing. It is the
most efficient workaround available and it is the compatibility route, not a temporary trick.
**Direction (b):** the native registry, declared on the template, so the registry travels with the
markup — which is also what makes it survivable through SSG. See
[the playground](https://tlouisse.github.io/lion/playground/#mode=scopedA).

### 7. Invoker commands

`commandfor` and `command` make a button's action declarative — **Baseline 2025**, all engines.
For Lion this is the declarative trigger that `popovertarget` only partly provides, and it removes
script from the disclosure path.

| candidate                | serialisable / SSG | engines                            |
| :----------------------- | :----------------- | :--------------------------------- |
| `popovertarget`          | yes                | Chrome 116, Firefox 125, Safari 17 |
| `commandfor` + `command` | yes                | Baseline 2025, all engines         |

**Today (a):** `popovertarget`, for reach. **Direction (b):** `commandfor` once our overlay system
can rely on it, with `popovertarget` as the fallback.

### 8. Light dismiss

`closedby` on `<dialog>` is the declarative light-dismiss switch, but it is not Baseline: it is
available in Chromium only, while `popover` gives light dismiss in every engine.

**Today (a):** popover, or a listener that closes the dialog. **Direction (b):** `closedby` where
it exists; not a dependency.

### 9. Hover intent

`interestfor` is the declarative hover/focus intent relationship that tooltips need. The
specification change is open in [whatwg/html#11006](https://github.com/whatwg/html/pull/11006);
nothing ships it yet.

**Today (a):** our own timers and listeners. **Direction (b):** an explicit ask to implementers —
this is one of the gaps where the right answer is a platform answer, and it is cheap to specify.

### 10. `:state()` for cross-root styling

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

Cross-root attribute forwarding (`popovertarget` on a host applied to the element inside) is a
separate gap with its own open issue in
[WICG/webcomponents](https://github.com/WICG/webcomponents) — it is not a UIBaseElement concern.

## What this adds up to

- **SSG first.** Anything that can be a static document is a static document.
- **Light dom by default**, shadow dom where encapsulation earns its cost.
- **Serialisable relations** are the ones we can promise; JavaScript-only relations are an
  enhancement, never the contract.
- **Enhancement, not dependency**, for every feature that is not Baseline: each system detects and
  upgrades, so the baseline build stays small and treeshakable.
