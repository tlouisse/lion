---
kind: gap
parts:
  - Cross-root ARIA
  - Platform watchlist
  - Research
title: 'Cross-root ARIA'
eleventyNavigation:
  key: Research >> Platform watchlist >> Cross-root ARIA
  title: Cross-root ARIA
  order: 2
  parent: Research
---

# Cross-root ARIA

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
