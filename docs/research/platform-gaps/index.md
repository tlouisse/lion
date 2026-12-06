---
parts:
  - Platform gaps
  - Research
title: 'Platform gaps'
eleventyNavigation:
  key: Research >> Platform gaps
  title: Platform gaps
  order: 1
  parent: Research
---

# Platform gaps

What the platform does, what it does not do, and the direction that follows from it. Engine
versions come from [web-features](https://web-platform-dx.github.io/web-features-explorer/)
unless another source is named. Nothing here is a future we are waiting for: every gap carries
the workaround we ship today and what that workaround costs.

## The gaps

| #   | gap                                                                               | what it decides                                                 |
| :-- | :-------------------------------------------------------------------------------- | :-------------------------------------------------------------- |
| 0   | [SSR](/research/platform-gaps/ssr/)                                               | where the markup ends up, and therefore who can read it         |
| 1   | [Cross-root ARIA](/research/platform-gaps/cross-root-aria/)                       | whether a relation can be written in markup at all              |
| 2   | [Styles inside a shadow root](/research/platform-gaps/styles-in-a-shadow-root/)   | whether the first paint is styled                               |
| 3   | [ElementInternals](/research/platform-gaps/element-internals/)                    | whether a server-rendered component keeps its role and state    |
| 4   | [Disclosure and the top layer](/research/platform-gaps/disclosure-and-top-layer/) | how a layer opens, and who owns its focus trap                  |
| 5   | [Focus model in lists](/research/platform-gaps/focus-model-in-lists/)             | focus navigation versus selection, and who implements which     |
| 6   | [Scoped registries](/research/platform-gaps/scoped-registries/)                   | whether a registry can travel with the markup, through SSG      |
| 7   | [Invoker commands](/research/platform-gaps/invoker-commands/)                     | whether a trigger can be declarative                            |
| 8   | [Light dismiss](/research/platform-gaps/light-dismiss/)                           | whether closing on an outside click needs script                |
| 9   | [Hover intent](/research/platform-gaps/hover-intent/)                             | whether tooltip intent can be expressed without timers          |
| 10  | [`::state()`](/research/platform-gaps/state-pseudo-class/)                        | whether a component can be styled from outside without `::part` |
| 11  | [Attribute forwarding](/research/platform-gaps/attribute-forwarding/)             | whether a host attribute can reach the element inside           |

## What this adds up to

- **SSG first.** Anything that can be a static document is a static document.
- **Light dom by default**, shadow dom where encapsulation earns its cost.
- **Serialisable relations** are the ones we can promise; JavaScript-only relations are an
  enhancement, never the contract.
- **Enhancement, not dependency**, for every feature that is not Baseline: each system detects and
  upgrades, so the baseline build stays small and treeshakable.
