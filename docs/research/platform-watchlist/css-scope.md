---
kind: candidate
layer: core
parts:
  - CSS @scope
  - Platform watchlist
  - Research
title: 'CSS @scope'
eleventyNavigation:
  key: Research >> Platform watchlist >> CSS @scope
  title: CSS @scope
  order: 11
  parent: Research
---

# CSS @scope

`@scope (start) to (end)` limits a rule to a subtree without inventing class prefixes. For a design
system it means a component's styles can be scoped to the component's own DOM without relying on a
shadow root for that scoping.

**Status.** Newly available: Chrome 143, Firefox 146, Safari 26.4.

## What it replaces in Lion

Part of the reason to put a component in a shadow root at all: style isolation. With `@scope`, a light
dom component can have the same isolation without the cost of a shadow boundary — which also removes
the cross-root problems on this list.

## Requirements

- **Declarative SSR**: `@scope` is CSS, so it survives a document without script by definition. This is
  the candidate with the best SSR story.
- **Performance**: styles stay in the document, so no per-instance shadow style and no style adoption
  work.
- **Backwards compatibility**: engines without `@scope` ignore the block; a prefixed class fallback
  stays until Baseline.
- **Accessibility**: light dom keeps names and relations in one tree, which is strictly easier for
  assistive technology than a shadow boundary.
- **Theming**: consumers can target the same selectors; scoping is not encapsulation against them, it
  is scoping against siblings.
- **Core without custom elements**: a light dom component with `@scope` is the closest thing to "no
  element overhead" a component can have.

## What we do until then

The JavaScript path stays the default and stays in `*-no-side-effects` entrypoints; the platform path is
detected at runtime and removed when it is Baseline. Nothing in the public API changes when the switch
flips.
