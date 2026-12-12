---
'@lion/ui': patch
---

Tolerate a missing child list while rendering on the server

`FormControlMixin.__getDirectSlotChild` read `this.children` unconditionally. Under `@lit-labs/ssr` the
instance exists before its children are attached, so a server render of a form control threw where a
browser sees an empty list. It now reads `this.children ?? []`.

Measured with the open-wc-rollup example: the app renders server-side (declarative shadow DOM) and
hydrates, with `lit-ssr` running as a rollup plugin.
