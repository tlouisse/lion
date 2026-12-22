---
kind: candidate
layer: core
parts:
  - field-sizing
  - Platform watchlist
  - Research
title: 'field-sizing'
eleventyNavigation:
  key: Research >> Platform watchlist >> field-sizing
  title: field-sizing
  order: 12
  parent: Research
---

# field-sizing

`field-sizing: content` sizes a form control to its content: a textarea grows with the text and an
input shrinks to its value, in CSS, without a measuring pass.

**Status.** Newly available: Chrome 123, Firefox 152, Safari 26.2.

## What it replaces in Lion

The `autosize` dependency used by `lion-textarea`, and the resize observers around it: a runtime
dependency, a layout read per keystroke and a listener that has to be cleaned up.

## Requirements

- **Declarative SSR**: the size is CSS, so a server-rendered textarea is already the right height.
  Today the first paint is one line and the script grows it — a visible jump.
- **Performance**: removes a dependency and a forced layout per input event; it is the clearest
  "delete code" candidate.
- **Backwards compatibility**: `@supports (field-sizing: content)`; `autosize` stays for engines without
  it until Baseline.
- **Accessibility**: no change in semantics; the resize handle and the announced value stay native.
- **Theming**: sizing becomes a CSS concern, overridable by consumers.
- **Core without custom elements**: nothing to control — it works on a plain `<textarea>`.

## What we do until then

The JavaScript path stays the default and stays in `*-no-side-effects` entrypoints; the platform path is
detected at runtime and removed when it is Baseline. Nothing in the public API changes when the switch
flips.
