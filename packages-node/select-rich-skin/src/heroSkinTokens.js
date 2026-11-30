import { css, unsafeCSS } from 'lit';

/**
 * The hero's own runtime skin switch.
 *
 * `MaterialSelectRich`/`ShoelaceSelectRich`/`BaseUISelectRich` each get a fixed design language by
 * being a dedicated class (and apply `materialTokens`/`shoelaceTokens`/`baseuiTokens` unconditionally
 * on their own `:host`, see tokens.js). The hero's control is different: it is ONE element whose
 * language changes live, from the page's own theme picker, so it needs token values gated behind a
 * `skin` attribute instead of baked into a fixed `:host` rule.
 *
 * Four groups of tokens, because the surfaces are not one thing even within a skin:
 *
 * - `--skin-invoker-*`: the closed control, "Flexible." inside the headline. It stays at the
 *   headline's own size in every skin (it is a word in the sentence), so only face, weight, tracking
 *   and the box around it change - a Material filled field, an iOS capsule, a Carbon field with its
 *   bottom rule, an unstyled word with an underline.
 * - `--skin-*` (no prefix): the option list itself - surface, item metrics, state layers.
 * - `--skin-overlay-*` plus `--skin-presentation`: HOW that list is presented. This is the axis that
 *   makes the languages feel like different products rather than one list in eight palettes:
 *   `menu` (anchored under the word), `card` (floating near it), `sheet` (bottom sheet),
 *   `panel` (bare edge-to-edge panel), `dialog` (centred dialog - iOS's own presentation, Fluent's
 *   Dialog). The page reads the resolved `--skin-presentation` back off the host and mirrors it onto
 *   `data-presentation`, which is what the portal's CSS and its placement script key off - so the
 *   value itself lives only here.
 * - `--skin-caret-*`: the arrow. Each language draws its own - M3's filled arrow_drop_down, iOS's
 *   thin grey chevron, Fluent's 12px chevron, Carbon's 16px chevron, Primer's triangle - as a CSS
 *   mask over the same slotted span, so no per-skin DOM and no second JS map is needed.
 *
 * Every custom property set here is inherited, by ordinary CSS cascade, by both `HeroSelectInvoker`
 * (a light-DOM child via the `invoker` slot) and `lion-options` (the light-DOM overlay content the
 * portal's own CSS styles directly, in styles.css under `.theme-picker lion-options`).
 *
 * Colours are fixed light surfaces, not light-dark(): the hero forces color-scheme: dark on itself,
 * and light-dark() resolves against the nearest color-scheme, so a light-dark() pair here would
 * always take the hero's dark branch (measured: Material's menu painted #211f26).
 */

/*
 * The caret shapes, one data URI per language. `stroke='%23000'` and not a bare `#`: a `#` in a data
 * URI starts the fragment. The mask reads the shape's alpha, so the colour here does not matter.
 *
 * unsafeCSS, not a bare string: lit's css tag refuses a plain-string interpolation at runtime ("Value
 * passed to 'css' function must be a 'css' function result") and these URLs are far past the length
 * where inlining them twice per skin stays readable. It is already the repo's own idiom for exactly
 * this (packages/ui/components/core/src/ScopedStylesController.js), and the value is a literal in
 * this file - nothing user-supplied reaches it.
 */
const CARET_TRIANGLE_10 = unsafeCSS("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 5'%3E%3Cpath d='M0 0h10L5 5z'/%3E%3C/svg%3E\")");
const CARET_TRIANGLE_8 = unsafeCSS("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 4'%3E%3Cpath d='M0 0h8L4 4z'/%3E%3C/svg%3E\")");
const CARET_CHEVRON_16 = unsafeCSS("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 6l4 4 4-4' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")");
const CARET_CHEVRON_THIN = unsafeCSS("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 6.5l3.5 3.5 3.5-3.5' fill='none' stroke='%23000' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")");

export const heroSkinTokens = css`
  :host([skin='material']) {
    /*
     * Official M3 baseline, read out of the M3 kit's .fig with openpencil tokens --format=css:
     * surface-container #F3EDF7, surface-container-highest #E6E0E9, secondary-container #E8DEF8,
     * on-surface #1D1B20, on-surface-variant #49454F. Menu radius 4px and the 16px/24px item label
     * are measured off material-web.dev/components/menu (the kit holds no component tokens).
     */

    /* Closed: an M3 filled select - tonal container, rounded top corners only, active-indicator line. */
    --skin-invoker-color: #1d1b20;
    --skin-invoker-surface: #e6e0e9;
    --skin-invoker-surface-hover: #dcd6df;
    --skin-invoker-radius: 0.08em 0.08em 0 0;
    --skin-invoker-border: none;
    --skin-invoker-border-bottom: 0.04em solid #49454f;
    --skin-invoker-elevation: none;
    --skin-invoker-padding: 0.04em 0.28em 0.02em;
    --skin-invoker-font-family: Roboto, system-ui, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    /* Open: the M3 menu - flush full-width rows, no gaps, no dividers, a tonal selected row. */
    --skin-surface: #f3edf7;
    --skin-on-surface: #1d1b20;
    --skin-on-surface-variant: #49454f;
    --skin-elevation: 0 1px 2px rgb(0 0 0 / 0.3), 0 2px 6px 2px rgb(0 0 0 / 0.15);
    --skin-radius: 4px;
    --skin-border: none;
    --skin-padding: 8px 0;
    --skin-font-family: Roboto, system-ui, sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 16px;
    --skin-line-height: 24px;
    --skin-letter-spacing: 0.5px;
    --skin-hint-size: 14px;
    --skin-hint-letter-spacing: 0.25px;
    --skin-option-padding: 8px 16px;
    --skin-option-min-height: 56px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    /* M3 state layers: hover 8% of on-surface; selected is the secondary-container tone. */
    --skin-hover: color-mix(in srgb, #1d1b20 8%, transparent);
    --skin-selected: #e8def8;

    /* Phone: the M3 modal bottom sheet - 28px top corners and a drag handle. */
    --skin-presentation: sheet;
    --skin-overlay-radius: 28px 28px 0 0;
    --skin-overlay-padding: 8px 0 calc(16px + env(safe-area-inset-bottom, 0px));
    --skin-overlay-handle: block;

    --skin-caret-mask: ${CARET_TRIANGLE_10};
    --skin-caret-ink: #1d1b20;
    --skin-caret-svg: none;
    --skin-caret-w: 0.21em;
    --skin-caret-h: 0.105em;
  }

  :host([skin='shoelace']) {
    /*
     * Inter first, not Shoelace's own -apple-system stack: on anything but Apple that stack resolves to
     * Roboto (measured on Linux), which made Shoelace render in the same face as Material. Inter is what
     * Shoelace's successor (Web Awesome) ships, and the portal already loads it at 300-600.
     */

    /* Closed: a Shoelace input/select - white box, neutral 1px border, 4px radius. */
    --skin-invoker-color: #27272a;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #fafafa;
    --skin-invoker-radius: 0.08em;
    --skin-invoker-border: 0.025em solid #d4d4d8;
    --skin-invoker-border-bottom: 0.025em solid #d4d4d8;
    --skin-invoker-elevation: 0 1px 2px rgb(0 0 0 / 0.05);
    --skin-invoker-padding: 0.04em 0.24em;
    --skin-invoker-font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 600;
    --skin-invoker-letter-spacing: -0.02em;

    /* Open: a Shoelace menu - bordered card, a checkmark column, and the brand-blue highlighted row
       with white text (sl-menu-item's own hover/focus treatment). */
    --skin-surface: #ffffff;
    --skin-on-surface: #27272a;
    --skin-on-surface-variant: #71717a;
    --skin-elevation: 0 4px 8px rgb(0 0 0 / 0.08);
    --skin-radius: 4px;
    --skin-border: 1px solid #e4e4e7;
    --skin-padding: 4px;
    --skin-font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 16px;
    --skin-line-height: 1.5;
    --skin-letter-spacing: 0;
    --skin-hint-size: 13px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 12px 6px 32px;
    --skin-option-min-height: 0;
    --skin-option-radius: 3px;
    --skin-option-gap: 2px;
    --skin-option-divider: none;
    --skin-option-check: '\\2713';
    --skin-hover: #0284c7;
    --skin-hover-ink: #ffffff;
    --skin-selected: transparent;

    /* Phone: not a sheet glued to the edges but a floating card with a margin all around. */
    --skin-presentation: card;
    --skin-overlay-radius: 8px;
    --skin-overlay-padding: 4px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_CHEVRON_16};
    --skin-caret-ink: currentColor;
    --skin-caret-svg: none;
    --skin-caret-w: 0.3em;
    --skin-caret-h: 0.3em;
    --skin-caret-rotate: 180deg;
  }

  :host([skin='baseui']) {
    /*
     * Closed: the bare word. Base UI ships behaviour, not looks, so the control is "Flexible." in the
     * headline's own ink with only an underline to say it is interactive. currentColor, because there
     * is no surface behind it: a fixed dark ink here went black-on-black on the hero.
     */
    --skin-invoker-color: currentColor;
    --skin-invoker-surface: transparent;
    --skin-invoker-surface-hover: color-mix(in srgb, currentColor 10%, transparent);
    --skin-invoker-radius: 0;
    --skin-invoker-border: none;
    --skin-invoker-border-bottom: 0.04em dashed currentColor;
    --skin-invoker-elevation: none;
    --skin-invoker-padding: 0 0.06em;
    --skin-invoker-font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: -0.04em;

    /* Open: an unstyled list - square, a hard 1px frame, no shadow, a hairline under every row. */
    --skin-surface: #ffffff;
    --skin-on-surface: #111111;
    --skin-on-surface-variant: #6b6b6b;
    --skin-elevation: none;
    --skin-radius: 0;
    --skin-border: 1px solid #111111;
    --skin-padding: 0;
    --skin-font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
    --skin-font-weight: 400;
    --skin-font-size: 14px;
    --skin-line-height: 1.5;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 12px 14px;
    --skin-option-min-height: 0;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: 1px solid #e5e5e5;
    --skin-hover: #f2f2f2;
    --skin-selected: #e8e8e8;

    /* Square and edge to edge, a hard frame instead of rounded corners. */
    --skin-presentation: panel;
    --skin-overlay-radius: 0;
    --skin-overlay-padding: 0 0 env(safe-area-inset-bottom, 0px);
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_TRIANGLE_8};
    --skin-caret-ink: currentColor;
    --skin-caret-svg: none;
    --skin-caret-w: 0.17em;
    --skin-caret-h: 0.085em;
  }

  :host([skin='ionic']) {
    /*
     * Ionic / iOS. Ionic ships a themed component set over the platform's own look, and on iOS that
     * look is a 44pt row, hairlines between rows, #8e8e93 for secondary text and the system blue
     * #007aff for the active choice. Its presentation here is iOS's own for a modal choice: a
     * CENTRED card, not a bottom sheet - the variety this skin exists to add.
     *
     * SF Pro is not on Linux, so Inter stands in: same grotesque genre, and unlike -apple-system it
     * is deterministic across machines.
     */
    --skin-invoker-color: #000000;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f2f2f7;
    --skin-invoker-radius: 0.14em;
    --skin-invoker-border: none;
    --skin-invoker-border-bottom: none;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(0 0 0 / 0.14);
    --skin-invoker-padding: 0.06em 0.26em;
    --skin-invoker-font-family: Inter, -apple-system, 'SF Pro Text', sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 600;
    --skin-invoker-letter-spacing: -0.02em;

    /* iOS grouped list: 44pt rows, hairlines, blue selected row with a checkmark. */
    --skin-surface: #ffffff;
    --skin-on-surface: #000000;
    --skin-on-surface-variant: #8e8e93;
    --skin-elevation: 0 8px 32px rgb(0 0 0 / 0.22);
    --skin-radius: 0;
    --skin-border: none;
    --skin-padding: 0;
    --skin-font-family: Inter, -apple-system, 'SF Pro Text', sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 17px;
    --skin-line-height: 1.3;
    --skin-letter-spacing: -0.01em;
    --skin-hint-size: 13px;
    --skin-hint-letter-spacing: -0.01em;
    --skin-option-padding: 11px 16px 11px 32px;
    --skin-option-min-height: 44px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: 1px solid rgb(60 60 67 / 0.29);
    --skin-option-check: '\\2713';
    --skin-hover: #f2f2f7;
    --skin-selected: transparent;
    --skin-selected-ink: #007aff;

    /* iOS: a centred alert-style card, 270pt wide, 14pt corners. */
    --skin-presentation: dialog;
    --skin-overlay-radius: 14px;
    --skin-overlay-padding: 0;
    --skin-overlay-max-width: 270px;
    --skin-overlay-handle: none;

    /* iOS's chevron: thin, 1.4px stroke, system gray. */
    --skin-caret-mask: ${CARET_CHEVRON_THIN};
    --skin-caret-ink: #8e8e93;
    --skin-caret-svg: none;
    --skin-caret-w: 0.3em;
    --skin-caret-h: 0.3em;
    --skin-caret-rotate: 180deg;
  }

  :host([skin='fluent']) {
    /*
     * Microsoft Fluent 2: neutralForeground1 #242424, neutralForeground2 #616161, neutralStroke1
     * #d1d1d1, brand #0f6cbd, a 32px menu row with 4px corners - denser than M3, more restrained than
     * iOS. Its Dialog is centred, which is the second half of this skin's presentation variety.
     */
    /* Fluent's text field: white, with a 1px bottom rule and no side borders. */
    --skin-invoker-color: #242424;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f5f5f5;
    --skin-invoker-radius: 0.08em 0.08em 0 0;
    --skin-invoker-border: none;
    --skin-invoker-border-bottom: 0.025em solid #616161;
    --skin-invoker-elevation: none;
    --skin-invoker-padding: 0.04em 0.22em 0.02em;
    --skin-invoker-font-family: 'Segoe UI', Inter, system-ui, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #242424;
    --skin-on-surface-variant: #616161;
    --skin-elevation: 0 8px 16px rgb(0 0 0 / 0.14), 0 0 2px rgb(0 0 0 / 0.12);
    --skin-radius: 4px;
    --skin-border: 1px solid #d1d1d1;
    --skin-padding: 4px;
    --skin-font-family: 'Segoe UI', Inter, system-ui, sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 10px;
    --skin-option-min-height: 32px;
    --skin-option-radius: 4px;
    --skin-option-gap: 2px;
    --skin-option-divider: none;
    --skin-hover: #f5f5f5;
    --skin-selected: #ebebeb;

    /* Fluent 2 Dialog: centred, 320px, 8px corners. */
    --skin-presentation: dialog;
    --skin-overlay-radius: 8px;
    --skin-overlay-padding: 6px;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    /* Fluent's chevron is a 12px glyph with a thin stroke. */
    --skin-caret-mask: ${CARET_CHEVRON_THIN};
    --skin-caret-ink: #242424;
    --skin-caret-svg: none;
    --skin-caret-w: 0.26em;
    --skin-caret-h: 0.26em;
    --skin-caret-rotate: 180deg;
  }

  :host([skin='carbon']) {
    /*
     * IBM Carbon: field-01 #f4f4f4, text-primary #161616, text-secondary #525252, border-subtle
     * #e0e0e0, border-strong #8d8d8d, blue-60 #0f62fe, a 40px row. Carbon has no rounded corners
     * anywhere, which is why its sheet is a square one - the same presentation as Material's with the
     * opposite personality. IBM Plex Sans is Carbon's real face and the one curved-grotesque here the
     * portal does not otherwise load; it is in the same font request as the rest.
     */
    --skin-invoker-color: #161616;
    --skin-invoker-surface: #f4f4f4;
    --skin-invoker-surface-hover: #e8e8e8;
    --skin-invoker-radius: 0;
    --skin-invoker-border: none;
    --skin-invoker-border-bottom: 0.025em solid #8d8d8d;
    --skin-invoker-elevation: none;
    --skin-invoker-padding: 0.04em 0.22em 0.02em;
    --skin-invoker-font-family: 'IBM Plex Sans', Inter, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #161616;
    --skin-on-surface-variant: #525252;
    --skin-elevation: 0 2px 6px rgb(0 0 0 / 0.2);
    --skin-radius: 0;
    --skin-border: none;
    --skin-padding: 0;
    --skin-font-family: 'IBM Plex Sans', Inter, sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 14px;
    --skin-line-height: 18px;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 11px 16px;
    --skin-option-min-height: 40px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: 1px solid #e0e0e0;
    --skin-hover: #e8e8e8;
    --skin-selected: #e0e0e0;

    /* Carbon's mobile menu is a square, edge-to-edge sheet. */
    --skin-presentation: sheet;
    --skin-overlay-radius: 0;
    --skin-overlay-padding: 0 0 env(safe-area-inset-bottom, 0px);
    --skin-overlay-handle: none;

    /* Carbon's chevron-down is 16px with a 1.5px stroke. */
    --skin-caret-mask: ${CARET_CHEVRON_16};
    --skin-caret-ink: #161616;
    --skin-caret-svg: none;
    --skin-caret-w: 0.32em;
    --skin-caret-h: 0.32em;
    --skin-caret-rotate: 180deg;
  }

  :host([skin='primer']) {
    /*
     * GitHub Primer: canvas-default #ffffff, fg-default #1f2328, fg-muted #59636e, border-default
     * #d0d7de, canvas-subtle #f6f8fa, accent #0969da, a 6px corner. Its menu stays ANCHORED to its
     * trigger on every viewport - GitHub does not put a picker in a bottom sheet on a phone, and that
     * is the presentation this skin adds.
     */
    /* Primer's button-like control: the subtle canvas, a border, a semibold label. */
    --skin-invoker-color: #1f2328;
    --skin-invoker-surface: #f6f8fa;
    --skin-invoker-surface-hover: #eef1f4;
    --skin-invoker-radius: 0.12em;
    --skin-invoker-border: 0.025em solid #d0d7de;
    --skin-invoker-border-bottom: 0.025em solid #d0d7de;
    --skin-invoker-elevation: 0 1px 0 rgb(31 35 40 / 0.04);
    --skin-invoker-padding: 0.04em 0.22em;
    --skin-invoker-font-family: Inter, -apple-system, 'Segoe UI', sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 600;
    --skin-invoker-letter-spacing: -0.02em;

    --skin-surface: #ffffff;
    --skin-on-surface: #1f2328;
    --skin-on-surface-variant: #59636e;
    --skin-elevation: 0 8px 24px rgb(140 149 159 / 0.2);
    --skin-radius: 6px;
    --skin-border: 1px solid #d0d7de;
    --skin-padding: 4px;
    --skin-font-family: Inter, -apple-system, 'Segoe UI', sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 8px 6px 28px;
    --skin-option-min-height: 32px;
    --skin-option-radius: 6px;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    --skin-option-check: '\\2713';
    --skin-hover: #f6f8fa;
    --skin-selected: #f6f8fa;

    /* Anchored, always: a select panel under the word, never a sheet. */
    --skin-presentation: menu;
    --skin-overlay-radius: 6px;
    --skin-overlay-padding: 4px;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    /* Primer's own caret: a filled triangle, not a chevron. */
    --skin-caret-mask: ${CARET_TRIANGLE_8};
    --skin-caret-ink: #1f2328;
    --skin-caret-svg: none;
    --skin-caret-w: 0.18em;
    --skin-caret-h: 0.09em;
  }

  /*
   * skin="lion" (and no skin attribute at all) sets nothing on purpose: the invoker's own CSS
   * fallbacks already are the headline's pill (Cormorant Garamond, the color-mix pill, 0.28em
   * radius), the arrow is the extension's own thin chevron, and the page's own fallbacks are its dark
   * card under the word on a wide screen and the 16px bottom sheet on a phone.
   */
`;
