---
parts:
  - Research topics
  - Research
title: 'Research topics'
eleventyNavigation:
  key: Research >> Research topics
  title: Research topics
  order: 7
  parent: Research
---

# Research topics

Questions that are not about the platform. Each is its own piece of work; none is a gap.
A topic may outgrow this list: it then gets its own page — a folder with an `index.md` — and can
grow subpages under it, the way every [platform gap](/research/platform-watchlist/) already does.

## 1. [Server-side rendering](/research/platform-watchlist/ssr/), and a completely SSR-capable library with tests

Server rendering is not a rendering mode bolted on at the end: the library has to render, hydrate
and stay accessible without script, and the test suite has to prove it rather than a demo. Includes
the backwards-compatible layer above.

## 2. The portal eats its own dog food

Switching the visual identity at runtime, and a service worker that re-renders the page — Astro
rendering inside a service worker. The portal becomes the proof that the rendering model holds under
real conditions, not just in a demo.

## 3. The ultimate way to extend a Lion component

Use the JSDoc around `UIBaseElement` as the starting point: static templates, `data-part` markers,
controller-bound behaviour, typed data. The question is what the final extension surface looks like
when a consumer replaces markup and css without touching behaviour.

## 4. Extended design systems built on `@lion/ui`

A catalogue of design systems that restyle and restructure Lion components — like the flexible
select-rich on the homepage hero — with the interesting cases being systems where the html and css
change completely, not just css custom properties and `::part`. The Windows demos around
`UIBaseElement` are the inspiration.
