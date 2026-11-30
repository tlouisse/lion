---
title: Recursively improving skills via microbenchmarking
published: true
description: Measuring a skill's quality with per-scenario microbenchmarks, attributing failures to the skill content that caused them, and regenerating until coverage only goes up.
date: 2026-11-27
tags: [agents, skills, evaluation]
eleventyNavigation:
  key: Recursively improving skills via microbenchmarking
  title: Recursively improving skills via microbenchmarking
---

No one knows the quality of their skills — not really. A skill reads fine, the examples look
plausible, and then it quietly fails for a third of the scenarios it was supposed to cover. The
only way to know is to measure: one scenario, one model, one file, one sample score, objective
checks first and then a real browser run, attributed back to the exact line of skill content
that caused the miss, and regenerated until coverage only goes up — a drop fails the build.

The full deck — how the benchmark is built, where it initially missed (six of nine
checkbox-group use cases at 100% miss, the "coin toss" problem of judging a cell from a single
sample), and the loop that turns a measured gap into a corrected, re-verified skill — is online
here:

**[Recursively improving skills via microbenchmarking — slides](/rsi-slides/)**
