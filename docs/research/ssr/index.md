---
parts:
  - SSR
  - Research
title: 'SSR'
eleventyNavigation:
  key: Research >> SSR
  title: SSR
  order: 8
  parent: Research
---

# Server-side rendering

Lion renders on the server and ships static documents wherever it can: SSG first, and a server
render only where a document cannot be static. What that buys is not a performance score but a
reader — the same markup has to work for a crawler, an assistant, a screen reader and a browser
that never runs our script.

The constraint that shapes everything else is where the markup ends up. A component can put its
content in the light dom or inside a declarative shadow root, and the two are read very differently.

## The measurement that decides the rendering strategy

The same sentence, twice: once in the light DOM, once in a declarative shadow root. Nothing
else differs.

```html
<div>LIGHT — Lion form components validate input.</div>
<div>
  <template shadowrootmode="open">
    <p>SHADOW — Lion form components validate input.</p>
  </template>
</div>
```

Reading the page back through the paths a crawler or an assistant uses:

| extraction path                                   | LIGHT | SHADOW |
| :------------------------------------------------ | :---: | :----: |
| raw HTML                                          |  yes  |  yes   |
| regex tag strip                                   |  yes  |  yes   |
| `html2text`                                       |  yes  |  yes   |
| `markdownify` over bs4                            |  yes  |  yes   |
| `lxml` `text_content()`                           |  yes  |  yes   |
| `parse5` (spec parser, no scripting)              |  yes  |  yes   |
| bs4 `html.parser`                                 |  yes  |   no   |
| browser `document.body.textContent` / `innerText` |  yes  |   no   |
| accessibility tree                                |  yes  |  yes   |

Measured: in ChatGPT and Claude the shadow-root copy did not come back, while the light-dom copy
did. That matches the last two rows — the browser-derived text tree is the path those tools use,
and a declarative shadow root is not part of it. In a supporting engine the `<template>` element
is consumed by the parser and its contents move into the shadow root, so the text exists, is
announced to assistive technology, and is not in the document's text.

This is the reason light dom is the default rendering target rather than an accessibility
fallback: it is the only placement that survives every reader, and the only one that can be
authored in markup.

Google is the documented exception on the crawler side, and it says so itself: _"When Google
renders a page, it flattens the shadow DOM and light DOM content."_
([Search Central](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)).
Discovery is therefore pipeline-dependent, not a platform guarantee — which is exactly why the
strategy cannot rest on it.

## What follows from it

- **SSG first**, and light dom as the default rendering target rather than an accessibility fallback.
- **Shadow dom where encapsulation earns its cost**, not as the default for every component.
- **Serialisable relations only** where a promise is made; JavaScript-only relations are an
  enhancement. See [cross-root ARIA](/research/platform-gaps/#1-cross-root-aria).
- **No promise in a template.** Translations are resolved before the server render and passed as
  strings; a promise means a second render and a hydration mismatch.

## Subpages

This topic may grow its own pages; a folder with an `index.md` becomes this page, and every
sibling markdown file becomes a page under it.
