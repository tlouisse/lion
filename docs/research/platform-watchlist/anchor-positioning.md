---
kind: candidate
layer: core
parts:
  - Anchor positioning
  - Platform watchlist
  - Research
title: 'Anchor positioning'
eleventyNavigation:
  key: Research >> Platform watchlist >> Anchor positioning
  title: Anchor positioning
  order: 8
  parent: Research
---

# Anchor positioning

`anchor-name` and `position-anchor` let an element position itself against another element in CSS, with
`position-area`, `position-try-fallbacks` and `anchor()` for the edge cases. The browser does the
measuring, the flipping and the viewport clamping that Popper does for us today.

**Status.** Newly available: Chrome 157, Firefox 162, Safari 27.

## What it replaces in Lion

Popper inside `OverlayController` — the 19 kB lazy chunk behind every positioned overlay, and the
scroll/resize listeners that keep it in place.

## Requirements

- **Declarative SSR**: the position is a style, so a server-rendered overlay needs the anchor name in
  markup. Until `anchor-name` can be authored in a template without script, the rule is written on
  connect and the first paint may be unpositioned — measure before switching the default.
- **Performance**: removes a dependency from the overlay path and replaces scroll-linked JS with
  browser layout. This is the clearest win on the list.
- **Backwards compatibility**: the controller keeps Popper as the fallback; detection is
  `CSS.supports('anchor-name: --a')`.
- **Accessibility**: none directly, but fewer listeners means less chance of a stolen focus or a stuck
  scroll lock.
- **Theming**: positioning becomes a CSS concern, which is what consumers already expect to override.
- **Core without custom elements**: this is controller logic by nature — it works on any positioned
  element, not only on a Lion overlay.

## What we do until then

The JavaScript path stays the default and stays in `*-no-side-effects` entrypoints; the platform path is
detected at runtime and removed when it is Baseline. Nothing in the public API changes when the switch
flips.
