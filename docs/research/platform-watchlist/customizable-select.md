---
kind: candidate
layer: core
parts:
  - Customizable select
  - Platform watchlist
  - Research
title: 'Customizable select'
eleventyNavigation:
  key: Research >> Platform watchlist >> Customizable select
  title: Customizable select
  order: 7
  parent: Research
---

# Customizable select

`appearance: base-select` turns the native `<select>` into a styleable element: the popup is a real
element tree, `<selectedcontent>` mirrors the selected option inside the button, and the platform does
the positioning, the light dismiss and the typeahead.

**Status.** Not Baseline: Chrome 135, Safari 27, Firefox none
([web-features](https://web-platform-dx.github.io/web-features-explorer/features/customizable-select/)).

## What it replaces in Lion

`lion-select-rich` and its invoker/listbox dropdown: our overlay configuration, the option list, the
keyboard handling and the accessible-name wiring around the closed control. The native element already
carries the form participation, the value and the validity.

## Requirements

- **Declarative SSR**: the closed control must render its label and selected value in markup, not after
  hydration. If `<selectedcontent>` only fills in on upgrade, the first paint is empty — fallback stays
  until that is measured.
- **Performance**: removes the listbox, the overlay controller and Popper from the critical path for a
  select — the largest single win on this list per component.
- **Backwards compatibility**: `lion-select-rich` keeps its API; the customisable element becomes an
  upgraded rendering of the same model, not a new component.
- **Accessibility**: the native popup is operated by the platform; we lose the ability to override the
  announced text. That is acceptable only if the platform's output matches what our screen reader tests
  pin today.
- **Theming**: the popup is styleable but its internals are the browser's; a design system that needs a
  different structure keeps the rich component.
- **Core without custom elements**: the value/validation logic already lives in the form controller;
  the select is a rendering of it either way.

## What we do until then

The JavaScript path stays the default and stays in `*-no-side-effects` entrypoints; the platform path is
detected at runtime and removed when it is Baseline. Nothing in the public API changes when the switch
flips.
