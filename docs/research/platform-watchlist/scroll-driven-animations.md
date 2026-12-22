---
kind: candidate
layer: extension
parts:
  - Scroll-driven animations
  - Platform watchlist
  - Research
title: 'Scroll-driven animations'
eleventyNavigation:
  key: Research >> Platform watchlist >> Scroll-driven animations
  title: Scroll-driven animations
  order: 13
  parent: Research
---

# Scroll-driven animations

`animation-timeline: scroll()` and `view()` drive an animation from scroll position or visibility
instead of a scroll listener.

**Status.** Newly available: Chrome 115, Firefox 159, Safari 26.

## Which layer

**Extension.** Motion is not core behaviour: a form field that validates, an overlay that traps focus or a
select that reports its value do not depend on an animation. Scroll-linked motion belongs in an extension
(motion/theming) that a consumer opts into, together with its reduced-motion policy. The watchlist keeps it
because the extension must not reimplement what CSS can do — but it is not part of `@lion/ui`'s core.

## What it replaces in the extension layer

JavaScript-driven motion for drawer and sheet: a scroll listener that computes a progress value and writes
a transform on every frame, plus the cleanup when the overlay closes.

## Requirements

- **Declarative SSR**: the animation is CSS; the element renders in its base state and the timeline is
  attached when the stylesheet loads. No first-paint dependency.
- **Performance**: the animation moves to the compositor; the JS listener and its layout reads
  disappear.
- **Backwards compatibility**: `@supports (animation-timeline: scroll())`; the JS path stays for the
  rest.
- **Accessibility**: `prefers-reduced-motion` still disables it — the rule has to be written for the
  CSS timeline too, not only for the JS path.
- **Theming**: timing becomes a CSS custom property, which is where consumers expect it.
- **Core without custom elements**: a controller can add the timeline, but the effect works without it.

## What we do until then

The JavaScript path stays the default and stays in `*-no-side-effects` entrypoints; the platform path is
detected at runtime and removed when it is Baseline. Nothing in the public API changes when the switch
flips.
