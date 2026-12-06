---
parts:
  - Compatibility layer
  - Research
title: 'Compatibility layer'
eleventyNavigation:
  key: Research >> Compatibility layer
  title: Compatibility layer
  order: 2
  parent: Research
---

# Compatibility layer

How a modernised `@lion/ui` keeps today's consumers working while the internals change. The
strategy is decided in outline; the shape is open, and it is deliberately not being finalised
before there is usage data.

## The philosophy

1. **Additive first.** A modern replacement is added next to the old implementation. The old one
   keeps working, is not scheduled for removal, and only gets a deprecation notice.
2. **The compatibility lives next to the modern API, not in a layer around it.** A consumer that
   migrates one class should not have to change its import graph, and both implementations have to
   be able to live in one class hierarchy while the migration is in progress.
3. **Loud beats silent.** Where an old idiom cannot be supported — a `slots` class field, a map
   made by spreading an array shaped `slots` — the mixin throws with an actionable message instead
   of rendering a subtly wrong light dom.
4. **Deprecate, do not delete.** Deprecation says what to use for new work. It is not a removal
   plan and it has no date.
5. **Migrate one class at a time.** The unit of migration is a class, never the whole design system
   at once.

## The hard boundary

For the compatibility layer, **all public and protected members stay backwards compatible**, and
**exports and entry points are the hardest boundary of all** — they are what consumer imports and
`dedupeMixin`'s function identity depend on. A protected method that subclasses override is a
consumer-facing contract just as much as a public one.

## Architecture

The layer lives inside `@lion/ui`, next to the modern implementation rather than around it.

| piece                         | what it does                                                                              |
| :---------------------------- | :---------------------------------------------------------------------------------------- |
| `normalizeSlots()`            | accepts the legacy `get slots()` map next to the array shape                              |
| `assertSlotsMapIsUsable()`    | throws when a map lost its slot names by spreading an array shaped `slots`                |
| `findShadowedSlotsAccessor()` | throws when a class field shadows the `get slots()` accessor                              |
| `neutralizeSlotMixin()`       | when both mixins are in one hierarchy, the modern one renders and the old one stands down |
| `SlotMixin` (deprecated)      | unchanged behaviour, still exported                                                       |

`@lion/ui` v1 is the clean surface. The layer is what makes reaching it possible without a
breaking change; it is not part of v1 and does not travel into it.

## What the layer may not do

`dedupeMixin` keys on function identity. A compatibility layer therefore has to build on the
_installed_ `@lion/ui` and must never ship a second copy of a mixin: two distinct functions for one
concept both get applied to one class, dedupe stops recognising the second, and the class renders
its light dom twice. That is a fact about the mechanism, and it constrains the shape of the layer —
a re-export shell around `@lion/ui` plus shims that compose _above_ the modern mixin.

## Retirement

The layer lives until the majority is migrated, or until the extension layer takes a breaking
change — whichever comes first. That is a condition, not a date.

## Quality targets

Every refactor in this plan is measured against three outcomes:

- **Accessibility contained.** The a11y behaviour of a system lives in one place, owned by the
  people who know it, instead of being re-derived per component.
- **Maintenance contained.** The same: one implementation, experts own it, components consume it.
- **Best performance we have shipped.** No duplicate code; efficient treeshaking — delay what is
  not needed for first paint, avoid what is never loaded. Overhead in `OverlayMixin` that maps one
  to one onto `OverlayController` through a simple abstraction is removal work, not a rewrite; the
  same holds for the keyboard interaction and a11y of tabs, listbox, select-rich, toolbar and
  treegrid.
