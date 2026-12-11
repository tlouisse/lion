---
'@lion/ui': patch
---

Lazy-load the overlay controller

`OverlayMixin` now imports `OverlayController` on the first open instead of at module load, so an overlay
that is never opened (a closed dialog, a tooltip nobody hovers) does not pay for the controller, its
configurations and the local-overlay helpers. The invoker installs a one-time bootstrap listener until the
controller exists, which is what the controller setup itself would have done on connect.

Public API is unchanged: `opened`, `config`, the events and the protected hooks (`_defineOverlay`,
`_defineOverlayConfig`, `_setupOpenCloseListeners`) behave as before. `LionDialog` and `LionTooltip` import
`OverlayMixin` and their configuration directly instead of through `@lion/ui/overlays.js`, because that
barrel re-exports `OverlayController` and a static reference to the barrel keeps it eagerly loaded.
