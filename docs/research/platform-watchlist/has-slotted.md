---
kind: candidate
layer: core
parts:
  - Slotted content
  - Platform watchlist
  - Research
title: 'Slotted content'
eleventyNavigation:
  key: Research >> Platform watchlist >> Slotted content
  title: Slotted content
  order: 15
  parent: Research
---

# Slotted content

`::slotted()` styles elements assigned to a slot; `:has-slotted` lets a component style itself based on
whether a slot has content. Together they remove the "is this slot filled" bookkeeping that components
do in JavaScript.

**Status.** `::slotted()` is widely available. `:has-slotted` is not Baseline: Firefox 136, Chrome and
Safari not yet.

## What it replaces in Lion

The `slotchange` listeners and `hasSlot()` refactors that decide whether a wrapper element is rendered.
Every one of those is a synchronous read after a slot change.

## Requirements

- **Declarative SSR**: `:has-slotted` is evaluated by the parser in a supporting engine, so a
  server-rendered component is styled correctly on first paint. Today the class is added on connect.
- **Performance**: removes slotchange listeners and the re-render they trigger.
- **Backwards compatibility**: `@supports selector(:has-slotted)`; the JS bookkeeping stays until
  Baseline.
- **Accessibility**: no semantic change; fewer re-renders means less chance of a focus loss.
- **Theming**: a selector is more themable than a class we add from script.
- **Core without custom elements**: slots only exist with a shadow root, so this candidate is
  explicitly about the adapter layer — the controller does not need to know.

## What we do until then

The JavaScript path stays the default and stays in `*-no-side-effects` entrypoints; the platform path is
detected at runtime and removed when it is Baseline. Nothing in the public API changes when the switch
flips.
