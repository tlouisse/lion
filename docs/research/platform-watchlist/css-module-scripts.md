---
kind: candidate
layer: core
parts:
  - CSS module scripts
  - Platform watchlist
  - Research
title: 'CSS module scripts'
eleventyNavigation:
  key: Research >> Platform watchlist >> CSS module scripts
  title: CSS module scripts
  order: 10
  parent: Research
---

# CSS module scripts

`import sheet from './component.css' with { type: 'css' }` gives a constructable stylesheet directly,
which can be adopted by a shadow root or the document without cloning a `<style>` element.

**Status.** Not Baseline: Chrome 123, Firefox 147, Safari none.

## What it replaces in Lion

The hand-rolled `adoptedStyleSheets` wiring and the inline `<style>` copies inside every shadow root:
one parsed stylesheet shared by every instance, and one place where a consumer can see and override the
tokens.

## Requirements

- **Declarative SSR**: a module script does not exist in a document without script, so a server-rendered
  component still needs its critical CSS inline. The win is on the client, not on the first paint.
- **Performance**: one parse per stylesheet instead of one per instance, and no style-node cloning on
  connect — measurable on pages with many inputs.
- **Backwards compatibility**: build-time fallback to inline styles for engines without import
  attributes; detection is a feature test on the import itself at build level.
- **Accessibility**: no change, but fewer style nodes means fewer opportunities for a style to be
  dropped on hydration.
- **Theming**: tokens keep working through custom properties; the sheet is shared, the variables are
  not.
- **Core without custom elements**: stylesheets are not controller logic; the controller only needs to
  know which sheet to adopt.

## What we do until then

The JavaScript path stays the default and stays in `*-no-side-effects` entrypoints; the platform path is
detected at runtime and removed when it is Baseline. Nothing in the public API changes when the switch
flips.
