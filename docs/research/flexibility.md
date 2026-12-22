---
parts:
  - Flexibility
  - Research
title: 'Flexibility'
eleventyNavigation:
  key: Research >> Flexibility
  title: Flexibility
  order: 3
  parent: Research
---

# Flexibility

How a component's html and css are opened up so a consumer can restyle and restructure it without
forking its behaviour.

## The idea

A component is a **static template** plus a controller. The template holds markup and css only —
no conditionals, no data access. Everything that is data lives in the controller.

Functional nodes in the template are marked in the markup itself, with `data-part`. A marker is
bound to attributes, properties and event listeners by the controller, and exposed through the
`_…Node` getters a subclass already overrides, so the same marker serves both the modern binding
and the existing protected API.

This is the intermediate step that makes `@lion/ui` reusable through html and css alone: a consumer
can take `templates.root` as-is and replace it, and the component still works, because nothing in
the template is logic.

## What it takes

- **`data-part` in the static markup**, not set at runtime. Today `UIPartDirective` writes
  `data-part` onto the element while it renders; the marker has to move into the template so the
  template is readable and replaceable without running it.
- **Markers bound by the controller**: attributes, properties, event listeners.
- **`_…Node` getters** stay the protected surface, so a subclass that overrides them keeps working.
- **Linting is part of the mechanism, not a nicety.** A static template can only be guaranteed
  correct by a rule that checks every declared part appears as `data-part`, every `data-part` is
  bound, and the required attribute or directive is present. Without that rule, no
  logic-free template may ship.
- **TypeScript has to work end to end.** The plan-level decision is that the data — everything
  except html and css — lives in the controller, where it can be typed. Controllers are preferred
  over mixins for exactly that reason.

`UIBaseElement` in the portal is the reference implementation of this philosophy; it is not yet the
API. It carries a `TODO: fix SSR` in `adoptStyles()`, and its template context accepts
translations as `string | Promise<string>`, which is a second render and therefore a hydration
mismatch. Both have to be resolved before this is a v1 surface.

## Forward compatibility

The forward-compatible half of the same idea is letting a consumer use the platform's own attributes
on the host — `popovertarget` on a custom button, applied to the element inside. That is a platform
proposal with an open issue, tracked as a [platform gap](/research/platform-watchlist/attribute-forwarding/), not a part of
this design.
