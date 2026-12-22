---
kind: requirements
parts:
  - Requirements
  - Platform watchlist
  - Research
title: 'Requirements'
eleventyNavigation:
  key: Research >> Platform watchlist >> Requirements
  title: Requirements
  order: 90
  parent: Research
---

# Requirements for adopting a platform feature

Every candidate on the [watchlist](/research/platform-watchlist/) has to answer the same questions
before it can replace code we ship. They are the lowest common denominators between our deployment
shapes: a static document, a client-rendered app, a server-rendered app, and a consumer that does not
use custom elements at all.

| #   | requirement                                        | what it rules out                                                                                                                                                                                                                      |
| :-- | :------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Declarative server rendering**                   | anything that only exists after script runs: a state that is only visible once hydrated means a flash of unstyled content, and a feature that needs hydration to be correct makes the performance win disappear in the hydration cost. |
| 2   | **A measurable performance win**                   | adopting a feature because it is newer. The win has to be shown: bytes off the critical path, work off the render path, or a paint that happens earlier.                                                                               |
| 3   | **Backwards compatibility**                        | dropping the old path before the feature is Baseline. Each entry names its fallback and how it is detected; enhancement, never a dependency.                                                                                           |
| 4   | **Accessibility**                                  | a semantic regression, a name or state that stops being announced, or a focus order that changes silently. Screen reader output is the contract, not the DOM shape.                                                                    |
| 5   | **Theming and styling**                            | moving a styling problem into a place consumers cannot reach. A feature that styles a state must also let a consumer style it.                                                                                                         |
| 6   | **A core without custom elements or shadow roots** | logic that can only live inside an element. The same behaviour has to run as a controller or directive in a plain document.                                                                                                            |
| 7   | **Serialisable relations**                         | relations that exist only in JavaScript, when the same relation could be written in markup.                                                                                                                                            |
| 8   | **Visible and announced output stay together**     | an announcement without a visible counterpart. Screen reader output may describe or summarise what is on screen; it may not be the only place a message exists (WCAG 4.1.3 status messages, 3.3.1 error identification).               |

## Core or extension

The list applies to every candidate, but requirement 6 (a core without custom elements) only decides the
**core** ones: an extension candidate ships in its own package and may assume the element it extends. The
other six requirements apply to both, because an extension that breaks SSR, performance, accessibility or
theming is still a regression — it is just a regression a consumer opted into.

## Why requirement 1 is first

A declarative shadow root paints before script runs; a custom state that is only set from JavaScript
does not. If a feature's first visible effect needs hydration, the first paint is wrong and the fix is a
second render — which is exactly the cost SSR was supposed to remove. So "does it survive a document
with no script" is not an accessibility checkbox, it is the rendering strategy.

## Why requirement 6 is last but not least

The systems in Lion are already mostly controllers with a component adapter on top. Writing that down
as a requirement keeps the option open to use the same logic in a plain page, in another framework, or
in a future where the component wrapper is not ours.
