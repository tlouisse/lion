---
kind: candidate
layer: core
parts:
  - ariaNotify
  - Platform watchlist
  - Research
title: 'ariaNotify'
eleventyNavigation:
  key: Research >> Platform watchlist >> ariaNotify
  title: ariaNotify
  order: 9
  parent: Research
---

# ariaNotify

`element.ariaNotify(message)` speaks a message through the screen reader without a live region: no
node to insert, no polite/assertive attribute to manage, and no risk of a live region being read twice
when it is moved or re-rendered.

**Status.** Newly available: Chrome 141, Firefox 150, Safari 27.

## What it replaces in Lion

The `aria-live` plumbing in `FormControlMixin` (polite for feedback, assertive for errors) and the same
mechanism in toasts. It also removes the `aria-live` + visually-hidden node pair that every live region
needs today.

## Requirements

- **Declarative SSR**: nothing to render — a message is by definition an event after load, so this is
  the one candidate where SSR does not apply. The initial error text still has to be in the document.
- **Performance**: less DOM churn per validation cycle; a message no longer needs a duplicated live
  region that survives re-renders - the visible text still has to.
- **Backwards compatibility**: detection is `'ariaNotify' in Element.prototype`; the live region stays
  as the fallback.
- **Accessibility**: this is an accessibility feature, but its wording is reader-specific. Our screen
  reader tests have to pin the phrase, not just the fact that something was announced.
- **Visible and announced output stay together**: `ariaNotify` may only announce something that has a
  visible counterpart in the UI - the error text under the field, the toast on screen, the state change
  the user can see. It is never the only channel, otherwise sighted users lose the message and screen
  reader users get information nobody else has. What changes is the delivery, not the content.
- **Core without custom elements**: the controller can call it on any element, which is exactly the
  point.

## What we do until then

The JavaScript path stays the default and stays in `*-no-side-effects` entrypoints; the platform path is
detected at runtime and removed when it is Baseline. Nothing in the public API changes when the switch
flips.
