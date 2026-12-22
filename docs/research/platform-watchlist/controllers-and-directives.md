---
kind: architecture
parts:
  - Controllers and directives
  - Platform watchlist
  - Research
title: 'Controllers and directives'
eleventyNavigation:
  key: Research >> Platform watchlist >> Controllers and directives
  title: Controllers and directives
  order: 91
  parent: Research
---

# Controllers and directives as the common denominator

Every candidate on the [watchlist](/research/platform-watchlist/) is judged on whether its core can
run without a custom element or a shadow root. That is not a style preference: it is what keeps the
same behaviour usable in a static document, in a client-rendered app, in another framework, and in a
future where Lion's element wrapper is not the thing a consumer mounts.

## The shape

| layer           | knows about                                                             | does not know about                 |
| :-------------- | :---------------------------------------------------------------------- | :---------------------------------- |
| controller      | the DOM node it is attached to, its own state, the events it listens to | custom elements, shadow roots, Lit  |
| directive       | the template part it is bound to                                        | the element that hosts the template |
| element adapter | its shadow root, its slots, its public attributes                       | the controller's internals          |

A controller is a plain class with `hostConnected`, `hostDisconnected` and `hostUpdated`-style hooks; a
directive is a function with an `update(part)` contract. Both are already how Lion implements overlay,
form and disclosure behaviour — the adapter is the thin part.

## Requirements for the core

1. **No custom element and no shadow root.** The controller takes a host node; it must work on a plain
   `<dialog>`, a `<div>` or a document fragment.
2. **No DOM at import time.** Modules are importable on a server; DOM access happens in the hooks.
3. **SSR-safe.** The controller renders nothing itself; it upgrades markup that already exists, so a
   document without script stays valid and a hydrated document does not re-render.
4. **Framework-agnostic.** A Lit reactive controller, a vanilla class and a directive wrapper must be
   three adapters over one implementation, not three implementations.
5. **Tree-shakeable and side-effect free.** No registration at import; `*-no-side-effects` entrypoints
   stay the default for systems.
6. **Serialisable state where possible.** If the state can be expressed as an attribute or a custom
   state, it is; the controller reads it on connect instead of owning the only copy.

## What this buys

- The same disclosure logic drives `<lion-dialog>`, a plain `<dialog>` and a framework component.
- A platform feature (popover, anchor positioning, `focusgroup`) can be adopted inside the controller
  once, and every adapter inherits it.
- The element layer stays replaceable: if the platform grows the behaviour, the adapter shrinks and the
  controller either becomes a thin wrapper or disappears.
