---
parts:
  - Research
title: Research
eleventyNavigation:
  key: Research
  title: Research
  order: 60
---

# Research

This section records what the platform gives us, what it does not, and which direction
`@lion/ui` takes because of it. It is a plan, not a description of the current release: the
sections below describe the state we are aiming for, and name the gap between that and today
wherever the two differ.

It sets out the reasoning behind the direction of `@lion/ui`, for everyone who wants to know
where Lion is going and to think along — consumers, contributors and browser vendors. Platform
gaps are stated as facts about engines and specifications, with the source that establishes them,
so a vendor can pick one up without having to trust our reading of it.

## Sections

| #   | Section                                                                                | What it answers                                                                |
| :-- | :------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------- |
| 1   | [Platform gaps](/research/platform-gaps/)                                              | Which platform behaviour we depend on, and which gaps we have to design around |
| 2   | [Compatibility layer](/research/compatibility-layer/)                                  | How a modernised `@lion/ui` keeps today's consumers working                    |
| 3   | [Flexibility](/research/flexibility/)                                                  | How a component's html and css are opened up without giving up its behaviour   |
| 4   | [Architecture of the compatibility layer](/research/compatibility-layer/#architecture) | How the layer is shaped, and what it may not do                                |
| 5   | [Smarter systems](/research/smarter-systems/)                                          | Per system: form, disclosure, interactive list, core UI, localize, icon        |
| 6   | [Overall architecture](/research/overall-architecture/)                                | How systems relate to each other and to a primitive                            |

Separate from the gaps, [research topics](/research/research-topics/) collect the questions that are
not about the platform: a fully SSR-capable library, a portal that eats its own dog food,
extension strategies, and extended design systems built on `@lion/ui`. A topic can become its own
page with subpages; [SSR](/research/ssr/) already has.

## How to read a gap

Every gap entry has the same shape, so it can be compared and cited:

- **What the platform does** — the observable behaviour, with engine versions where they differ.
- **What it does not do** — the part that is missing, linked to the specification issue that owns it.
- **What we do today** — the workaround. Not a hack: the most efficient workaround available,
  chosen because the platform alternative does not exist yet.
- **What it costs** — code, performance or encapsulation we give up by working around it.

A gap is never presented as something to wait for. Where the platform will not solve it, the
research says so and moves on.
