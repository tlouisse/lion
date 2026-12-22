---
kind: candidate
layer: extension
parts:
  - View transitions
  - Platform watchlist
  - Research
title: 'View transitions'
eleventyNavigation:
  key: Research >> Platform watchlist >> View transitions
  title: View transitions
  order: 14
  parent: Research
---

# View transitions

`document.startViewTransition()` and, in cross-document form, a same-origin navigation that animates
between two documents without a client-side router.

**Status.** Newly available: same-document Chrome 111, Firefox 144, Safari 18; cross-document Chrome
126, Firefox 162, Safari 18.2.

## Which layer

**Extension**, with one core exception: the portal's page transitions are an extension concern, while a
dialog that morphs from its invoker is behaviour a component may own. The extension ships the page-level
choreography; the core only exposes the hooks it needs (an element that can be named as a transition source).

## What it replaces in the extension layer

The JS choreography around overlays and page changes: measuring the old and new box, animating a clone,
and hoping the focus lands in the right place afterwards.

## Requirements

- **Declarative SSR**: cross-document transitions are declared with `@view-transition { navigation: auto }`
  and work on a static document — the best case. Same-document transitions need script and are an
  enhancement.
- **Performance**: the browser snapshots instead of us cloning nodes; no layout reads in our code.
- **Backwards compatibility**: detection is `'startViewTransition' in document`; without it the change
  is instant, which is a valid experience.
- **Accessibility**: focus and announcement have to be verified per transition; a moving page can
  disorient, so reduced motion and a stable focus target are requirements, not polish.
- **Theming**: the transition is CSS (`::view-transition-*`), so consumers can restyle it.
- **Core without custom elements**: the controller only calls the API; any element or document can use
  it.

## What we do until then

The JavaScript path stays the default and stays in `*-no-side-effects` entrypoints; the platform path is
detected at runtime and removed when it is Baseline. Nothing in the public API changes when the switch
flips.
