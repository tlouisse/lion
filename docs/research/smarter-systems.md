---
parts:
  - Smarter systems
  - Research
title: 'Smarter systems'
eleventyNavigation:
  key: Research >> Smarter systems
  title: Smarter systems
  order: 5
  parent: Research
---

# Smarter systems

Per system: what it is responsible for, which platform gaps it meets, and what the desired state is.

## Form system

Element internals carry validity, value and role, and none of it survives server rendering
([WICG/webcomponents#972](https://github.com/WICG/webcomponents/issues/972), [gap](/research/platform-watchlist/element-internals/)). A server-rendered
form component therefore loses its default role unless the role is on the host.

Research incorporates the WIP `lion-html-platform` work (snapshots in `wip-snapshots/` and the
`platform-html-parity` spike, plus the form-system rationale notes) — run as a work in progress,
not a published branch.

## Disclosure system

The mechanism is `popover` plus `popovertarget`, moving to `commandfor` now that Invoker Commands
are Baseline. The focus trap goes away with `dialog`. See
[disclosure and the top layer](/research/platform-watchlist/disclosure-and-top-layer/) and [invoker commands](/research/platform-watchlist/invoker-commands/).

## Interactive list system

The system owns focus navigation, selection tracking, typeahead and active-descendant management.
`focusgroup` is an enhancement inside it, and the explainer is explicit that it provides focus
navigation and _not_ selection. `customizable select` is the future route for `lion-select`;
the WAI-ARIA select-only combobox pattern is the route for `lion-select-rich`.

## Core UI system

Templates, parts, refs and the controller boundary. See [flexibility](/research/flexibility/).

## Localize / i18n system

**Todo — the current pain points have to be defined first.** One known constraint: the localize
manager loads namespaces through promises and reads messages synchronously, so a server render can
await loading and pass plain strings — no promise belongs in a template.

## Icon system

**Todo — pain points first, and unify with the extension layer.**

## The progressive-disclosure pattern

A subsection rather than a system, because it applies to all of them: a system ships a baseline
implementation, detects a platform feature, and upgrades in place when it exists — the way the
overlay/disclosure refactor brings in `popover` where available. The baseline stays small and
treeshakable; the enhancement is loaded only where it is used.

This pattern is documented separately because it is the mechanism that keeps the other decisions
honest: it is what lets "platform feature" be an enhancement instead of a dependency.

## Watchlist

Things to keep in the gate — not a wishlist. Each has an owner and an anchor in the code.

| item                          | engine status                     | anchor                                                                   |
| :---------------------------- | :-------------------------------- | :----------------------------------------------------------------------- |
| `focusgroup`                  | Chrome 150 only                   | `InteractiveListMixin` speaks its vocabulary                             |
| `customizable select`         | Chrome 135, Safari 27, no Firefox | future route for `lion-select`                                           |
| WAI-ARIA select-only combobox | all engines                       | future route for `lion-select-rich`, see the open select-rich invoker PR |
| `interestfor`                 | WHATWG PR open                    | tooltip hover intent                                                     |
