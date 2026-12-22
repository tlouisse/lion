---
kind: gap
parts:
  - Serializable adopted stylesheets
  - Platform watchlist
  - Research
title: 'Serializable adopted stylesheets'
eleventyNavigation:
  key: Research >> Platform watchlist >> Serializable adopted stylesheets
  title: Serializable adopted stylesheets
  order: 16
  parent: Research
---

# Serializable adopted stylesheets

`adoptedStyleSheets` lets one parsed stylesheet be shared by every shadow root that adopts it — but only
from script. There is no way to _declare_ an adopted stylesheet in HTML, so a server-rendered document
cannot share one: every shadow root gets its own `<style>` copy, or the sheet is created on hydration and
the first paint has no styles at all.

**Status.** No platform answer. The proposal is explored in
[whatwg/html#11364](https://github.com/whatwg/html/issues/11364) ("Exploration of exposing stylesheets
across scopes"), where the stated need is exactly ours: a way to serialise and deserialise
`adoptedStyleSheets` to and from HTML without JavaScript. WPT carries tentative tests for a
`shadowrootadoptedstylesheets` attribute that `getHTML()` would emit, with the rule that
script-constructed sheets are _not_ serialised (they have no authored representation).

## What the platform does

- `new CSSStyleSheet()` + `shadowRoot.adoptedStyleSheets = [sheet]` shares one parsed sheet across
  instances, changes included.
- Declarative shadow DOM serialises the shadow tree — including `<style>` elements — but not the
  adopted-sheet list: an adopted sheet has no markup representation.

## What it does not do

- No declarative way to point a `<template shadowrootmode>` at a shared sheet, so the first paint of a
  server-rendered document either duplicates the CSS per instance or is unstyled until hydration.
- No serialisation of Constructable Stylesheets in `getHTML()`; the tentative
  `shadowrootadoptedstylesheets` attribute exists in tests, not in browsers.

## What we do today

Every server-rendered shadow root carries its own inline `<style>` copy of the component's CSS; on the
client, the components adopt a shared sheet and the inline copies are replaced. Two representations of
the same CSS, one of them per instance.

## What it costs

- **Bytes**: the same stylesheet repeated per component instance in the document.
- **First paint**: either the duplication (bigger HTML) or a flash of unstyled content while the sheet is
  created.
- **Hydration**: the sheet has to be adopted and the inline copies removed, which is work the platform
  could have done while parsing.

## Requirements

- **SSG compatible**: this gap is precisely about SSG — the declarative form is the whole point.
- **Performance**: one parse per sheet instead of one per instance, and no style-node removal on
  hydration.
- **Backwards compatibility**: the inline `<style>` copy stays as the fallback until a declarative form
  is available and detected.
- **Accessibility**: fewer style nodes means fewer opportunities for a style to be missing on first
  paint; the announced output is unaffected.
- **Theming**: shared sheets must still resolve custom properties per instance, otherwise theming moves
  into the stylesheet and out of the consumer's reach.
- **Core without custom elements**: the controller only needs to know which sheet to adopt; the
  declaration belongs to the adapter.
