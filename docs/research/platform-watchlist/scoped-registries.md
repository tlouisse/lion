---
kind: candidate
layer: core
parts:
  - Scoped registries, from v0 to v1
  - Platform watchlist
  - Research
title: 'Scoped registries, from v0 to v1'
eleventyNavigation:
  key: Research >> Platform watchlist >> Scoped registries, from v0 to v1
  title: Scoped registries, from v0 to v1
  order: 7
  parent: Research
---

# Scoped registries, from v0 to v1

Not two exclusive options but one path with two challenges: migrating v0 smoothly onto the native
contract, and making that contract work under SSG/SSR. All scenarios are exercised in the branch.

| candidate                                         | serialisable / SSG | engines                                                                                                      |
| :------------------------------------------------ | :----------------- | :----------------------------------------------------------------------------------------------------------- |
| `shadowrootcustomelementregistry` on `<template>` | **yes**            | Chrome and Edge 146, Firefox 159, Safari 26 (Baseline since 2026-10-27)                                      |
| `ScopedElementsMixin` with the polyfill           | no                 | works today, ~84% global usage                                                                               |
| Lit SSR with scoped registries                    | —                  | [lit/lit#5359](https://github.com/lit/lit/issues/5359), open: only the global registry renders on the server |

**Today (a):** `ScopedElementsMixin`, with the polyfill where the platform is missing. It is the
most efficient workaround available and it is the compatibility route, not a temporary trick.
**Direction (b):** the native registry, declared on the template, so the registry travels with the
markup — which is also what makes it survivable through SSG. See
[the playground](https://tlouisse.github.io/lion/playground/#mode=scopedA).
