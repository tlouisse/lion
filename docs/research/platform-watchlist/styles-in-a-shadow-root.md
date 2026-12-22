---
kind: gap
parts:
  - Styles inside a shadow root
  - Platform watchlist
  - Research
title: 'Styles inside a shadow root'
eleventyNavigation:
  key: Research >> Platform watchlist >> Styles inside a shadow root
  title: Styles inside a shadow root
  order: 3
  parent: Research
---

# Styles inside a shadow root

A shadow root cannot have a render-blocking resource. Stylesheets added by `<link>` or `<style>`
may therefore paint after the content they style, and declarative shadow DOM has no way to opt
into blocking.

| candidate                                               | serialisable / SSG    | engines                            | what it does not solve                   |
| :------------------------------------------------------ | :-------------------- | :--------------------------------- | :--------------------------------------- |
| `<style>` inline in the template                        | yes                   | every DSD engine                   | no caching or dedup, no `@import`        |
| `<link rel=stylesheet>` inside the root                 | yes, but not blocking | Chrome blocks, WebKit does not     | first-paint flash, spec ambiguity        |
| declarative adopted stylesheets                         | no                    | proposal only                      | `@import` forbidden, fetches nothing new |
| CSS module scripts (`import sheet … with {type:'css'}`) | no                    | Chrome 123, Firefox 147, no Safari | needs hydration                          |
| constructable stylesheets via JS                        | no                    | widely available                   | first paint is unstyled                  |

Sources: [whatwg/html#9232](https://github.com/whatwg/html/issues/9232) (open),
[WebKit 255640](https://bugs.webkit.org/show_bug.cgi?id=255640),
[Mozilla standards position #1081](https://github.com/mozilla/standards-positions/issues/1081):
_"A shadowroot cannot have a render blocking resource."_

**Today (a):** light dom, so the styles are in the document and block the first paint the ordinary
way. `UIBaseElement.adoptStyles()` still carries a `TODO: fix SSR` for the shadow-root path.
**Direction (b):** declarative adopted stylesheets, so a component can ship its css once and have
it shared and cached — at the cost of `@import` and of a fetch that must already be warm.
