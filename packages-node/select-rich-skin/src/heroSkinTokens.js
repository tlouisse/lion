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
 *   makes the languages feel like different products rather than one list in twenty-four palettes:
 *   `menu` (anchored under the word), `sheet` (bottom sheet), `panel` (bare edge-to-edge panel) or
 *   `dialog` (centred dialog - iOS's own presentation, Fluent's Dialog). The page reads the resolved
 *   `--skin-presentation` back off the host and mirrors it onto `data-presentation`, which is what the
 *   portal's CSS and its placement script key off - so the value itself lives only here.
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
    --skin-invoker-border-bottom: 0.04em solid #6750a4;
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
    --skin-padding: 12px 0 8px;
    --skin-font-family: Roboto, system-ui, sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 16px;
    --skin-line-height: 24px;
    --skin-letter-spacing: 0.5px;
    --skin-hint-size: 14px;
    --skin-hint-letter-spacing: 0.25px;
    --skin-option-padding: 8px 16px;
    --skin-check-room: 0px;
    --skin-option-min-height: 56px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    /* M3 state layers: hover 8% of on-surface; selected is the secondary-container tone. */
    --skin-hover: color-mix(in srgb, #1d1b20 8%, transparent);
    --skin-selected: #e8def8;

    /* Phone: the M3 modal bottom sheet - 28px top corners and a drag handle. */
    --skin-presentation: sheet;
    /* The M3 sheet starts 24px above its resting place and settles down onto the bottom edge. */
    --skin-enter-translate: -24px;
    --skin-overlay-radius: 28px 28px 0 0;
    --skin-overlay-padding: 8px 0 calc(16px + env(safe-area-inset-bottom, 0px));
    --skin-overlay-handle: block;

    --skin-caret-mask: ${CARET_TRIANGLE_10};
    --skin-caret-ink: #1d1b20;
    --skin-caret-svg: none;
    --skin-caret-w: 0.21em;
    --skin-caret-h: 0.105em;
  }

  :host([skin='baseui']) {
    /* The accent is the ink: an unstyled language has no brand colour to borrow. */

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
    --skin-padding: 6px 0 4px;
    --skin-font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
    --skin-font-weight: 400;
    --skin-font-size: 14px;
    --skin-line-height: 1.5;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 12px 14px;
    --skin-check-room: 0px;
    --skin-option-min-height: 0;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: 1px solid #e5e5e5;
    --skin-hover: #f2f2f2;
    --skin-selected: #e8e8e8;

    /* Square and edge to edge, a hard frame instead of rounded corners. */
    --skin-presentation: panel;
    --skin-enter-translate: -20px;
    --skin-overlay-radius: 0;
    --skin-overlay-padding: 8px 0 calc(8px + env(safe-area-inset-bottom, 0px));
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
    --skin-padding: 6px 0 4px;
    --skin-font-family: Inter, -apple-system, 'SF Pro Text', sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 17px;
    --skin-line-height: 1.3;
    --skin-letter-spacing: -0.01em;
    --skin-hint-size: 13px;
    --skin-hint-letter-spacing: -0.01em;
    --skin-option-padding: 11px 16px;
    --skin-check-room: 26px;
    --skin-option-min-height: 44px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: 1px solid rgb(60 60 67 / 0.29);
    --skin-option-check: '✓';
    --skin-hover: #f2f2f7;
    --skin-selected: transparent;
    --skin-selected-ink: #007aff;

    /* iOS: a centred alert-style card, 270pt wide, 14pt corners. */
    --skin-presentation: dialog;
    --skin-overlay-radius: 14px;
    --skin-overlay-padding: 8px 0;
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
    --skin-invoker-border-bottom: 0.025em solid #0f6cbd;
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
    --skin-padding: 8px 4px 4px;
    --skin-font-family: 'Segoe UI', Inter, system-ui, sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 10px;
    --skin-check-room: 0px;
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
    --skin-invoker-border-bottom: 0.025em solid #0f62fe;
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
    --skin-padding: 6px 0 4px;
    --skin-font-family: 'IBM Plex Sans', Inter, sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 14px;
    --skin-line-height: 18px;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 11px 16px;
    --skin-check-room: 0px;
    --skin-option-min-height: 40px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: 1px solid #e0e0e0;
    --skin-hover: #e8e8e8;
    --skin-selected: #e0e0e0;

    /* Carbon's mobile menu is a square, edge-to-edge sheet. */
    --skin-presentation: sheet;
    --skin-enter-translate: -20px;
    --skin-overlay-radius: 0;
    --skin-overlay-padding: 8px 0 calc(8px + env(safe-area-inset-bottom, 0px));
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
    --skin-padding: 8px 4px 4px;
    --skin-font-family: Inter, -apple-system, 'Segoe UI', sans-serif;
    --skin-font-weight: 400;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 10px;
    --skin-check-room: 26px;
    --skin-option-min-height: 32px;
    --skin-option-radius: 6px;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    --skin-option-check: '✓';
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
   * skin="lion" (and no skin attribute at all) sets almost nothing on purpose: the invoker's own CSS
   * fallbacks already are the headline's pill (Cormorant Garamond, the color-mix pill, 0.28em radius),
   * the arrow is the extension's own thin chevron, and the page's own fallbacks are its dark card under
   * the word on a wide screen and the 16px bottom sheet on a phone.
   */


  /*
   * Lion's own portal. The list is Lion's dark card (the page's own fallbacks below), and the word in the
   * headline is a white pill with black ink, set in Cormorant Garamond italic - a serif with a flowing hand,
   * the one word in the sentence that opens something rather than navigates somewhere, and the only one that
   * changes face at all. Black on white is also the one pair that stays readable against every background the
   * word can land on.
   *
   * The face is self-hosted with font-display: block (portal/public/styles/fonts.css) precisely because it is
   * a webfont: it is the largest type on the page, so a face that arrived late would swap in front of you.
   * Nothing here may end up depending on a face that can arrive after the first paint.
   */
  :host([skin='lion']),
  :host(:not([skin])) {
    --skin-invoker-font-family: 'Cormorant Garamond', 'EB Garamond', Georgia, serif;
    --skin-invoker-font-style: italic;
    --skin-invoker-font-weight: 600;
    --skin-invoker-letter-spacing: -0.04em;
    --skin-invoker-color: #111111;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f1f1f1;
    --skin-invoker-radius: 0.28em;
    --skin-invoker-border: none;
    --skin-invoker-elevation: 0 0.04em 0.18em rgb(0 0 0 / 0.18);
  }

  /*
   * Apple's Liquid Glass (iOS 26, macOS Tahoe). The one language here whose surface is not a colour but
   * the page behind it: translucent, blurred, tinted by whatever it covers, with a bright hairline where
   * the glass catches the light and a soft inner highlight along the top edge. That is why this skin is
   * the only one that asks for backdrop-filter, and why its scrim is light - a heavy dim would leave the
   * glass with nothing to show through.
   *
   * Geometry follows the material: a pill for the closed control, 34px corners on the sheet, and rows
   * that are pills themselves with air between them, which is how iOS 26 draws a menu in glass.
   */
  :host([skin='liquid']) {
    --skin-invoker-font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Inter, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 600;
    --skin-invoker-letter-spacing: -0.015em;
    --skin-invoker-color: #ffffff;
    --skin-invoker-surface: rgb(255 255 255 / 0.16);
    --skin-invoker-surface-hover: rgb(255 255 255 / 0.26);
    --skin-invoker-padding: 0.10em 0.44em;
    --skin-invoker-radius: 999px;
    --skin-invoker-border: 1px solid rgb(255 255 255 / 0.34);
    --skin-invoker-elevation: inset 0 1px 0 rgb(255 255 255 / 0.55), 0 0.06em 0.32em rgb(0 0 0 / 0.22);
    --skin-invoker-backdrop-filter: blur(0.3em) saturate(180%);
    --skin-caret-mask: ${CARET_CHEVRON_THIN};
    --skin-padding: 10px 0 12px;
    --skin-font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Inter, sans-serif;
    --skin-font-weight: 500;
    --skin-font-size: 17px;
    --skin-line-height: 1.3;
    --skin-letter-spacing: -0.01em;
    --skin-hint-size: 13px;
    --skin-hint-letter-spacing: -0.01em;
    --skin-surface: rgb(250 250 252 / 0.66);
    --skin-on-surface: #1c1c1e;
    --skin-listbox-backdrop-filter: blur(28px) saturate(190%);
    --skin-radius: 34px;
    --skin-border: 1px solid rgb(255 255 255 / 0.5);
    --skin-elevation: inset 0 1px 0 rgb(255 255 255 / 0.7), 0 24px 60px rgb(0 0 0 / 0.3);
    --skin-option-radius: 22px;
    --skin-option-gap: 4px;
    --skin-option-padding: 12px 16px;
    --skin-option-divider: none;
    --skin-check-room: 26px;
    --skin-option-check: '✓';
    --skin-hover: rgb(255 255 255 / 0.55);
    --skin-selected: rgb(255 255 255 / 0.8);
    --skin-selected-ink: #0071e3;
    --skin-presentation: sheet;
    /* The glass sheet has the largest travel of the thirteen: it lands rather than appears. */
    --skin-enter-translate: -28px;
    --skin-overlay-radius: 34px 34px 0 0;
    --skin-overlay-padding: 10px 0 calc(14px + env(safe-area-inset-bottom, 0px));
    --skin-overlay-handle: block;
    --skin-overlay-backdrop-color: rgb(8 8 10 / 0.36);
    --skin-overlay-backdrop-filter: none;
  }

  /*
   * Windows 3.11. The system colours verbatim: button face #c0c0c0, window #ffffff with black text, the
   * highlight #000080 behind white text, grey text #808080. What makes it recognisable is not a colour though -
   * it is the 2px bevel, drawn the way Windows drew it: white and light grey on the top-left, dark grey and
   * black on the bottom-right, as four inset box-shadows, because no border can be two pixels of different
   * colours on one side.
   *
   * MS Sans Serif is a bitmap face that has no webfont; Pixelify Sans is the pixel grotesque standing in for it
   * (a documented substitution, the same kind as Inter for Charlie Sans).
   */
  :host([skin='win31']) {
    --skin-invoker-color: #000000;
    --skin-invoker-surface: #c0c0c0;
    --skin-invoker-surface-hover: #d4d0c8;
    --skin-invoker-radius: 0;
    --skin-invoker-border: none;
    --skin-invoker-elevation: inset -1px -1px 0 #000000, inset 1px 1px 0 #ffffff, inset -2px -2px 0 #808080, inset 2px 2px 0 #dfdfdf;
    --skin-invoker-padding: 0.02em 0.2em 0 0.16em;
    --skin-invoker-font-family: 'Pixelify Sans', 'MS Sans Serif', Tahoma, Verdana, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 500;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #000000;
    --skin-on-surface-variant: #808080;
    --skin-elevation: inset -1px -1px 0 #000000, inset 1px 1px 0 #ffffff, inset -2px -2px 0 #808080, inset 2px 2px 0 #dfdfdf, 0 0.06em 0.2em rgb(0 0 0 / 0.3);
    --skin-radius: 0;
    --skin-border: none;
    --skin-padding: 3px;
    --skin-font-family: 'Pixelify Sans', 'MS Sans Serif', Tahoma, sans-serif;
    --skin-font-weight: 500;
    --skin-font-size: 16px;
    --skin-line-height: 20px;
    --skin-letter-spacing: 0;
    --skin-hint-size: 13px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 5px 10px;
    --skin-check-room: 24px;
    --skin-option-min-height: 32px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    /* A 3.x list box marked the row you were on by inverting it: navy behind, white in front, no glyph. */
    --skin-hover: #000080;
    --skin-hover-ink: #ffffff;
    --skin-selected: #000080;
    --skin-selected-ink: #ffffff;

    /* A centred 3.x dialog: no corners, a 3px frame, a title-bar-sized hit area at the top. */
    --skin-presentation: dialog;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 0;
    --skin-overlay-padding: 3px;
    --skin-overlay-max-width: 300px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_TRIANGLE_8};
    --skin-caret-ink: #000000;
    --skin-caret-w: 0.16em;
    --skin-caret-h: 0.08em;
  }

  /*
   * Windows XP, Luna. The 2001 palette: the theme's face is #ece9d8, the title-bar blue #0054e3, the border
   * #003c74, and a highlighted menu item is #316ac5 with white text - that blue bar is what makes an XP
   * screenshot unmistakable. Tahoma was the UI face and is not licensable for the web, so Open Sans stands in
   * (Steve Matteson drew both it and Segoe UI, a few years apart).
   */
  :host([skin='xp']) {
    --skin-invoker-color: #000000;
    --skin-invoker-surface: #ece9d8;
    --skin-invoker-surface-hover: #f4f2e8;
    --skin-invoker-radius: 0.06em;
    --skin-invoker-border: 0.02em solid #003c74;
    --skin-invoker-border-bottom: 0.02em solid #003c74;
    --skin-invoker-elevation: inset 0 0.02em 0 rgb(255 255 255 / 0.9), 0 0.02em 0.06em rgb(0 0 0 / 0.25);
    --skin-invoker-padding: 0.02em 0.18em;
    --skin-invoker-font-family: Tahoma, 'Open Sans', Verdana, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: -0.01em;

    --skin-surface: #ffffff;
    --skin-on-surface: #000000;
    --skin-on-surface-variant: #6d6d6d;
    --skin-elevation: 0 0.04em 0.14em rgb(0 0 0 / 0.28);
    --skin-radius: 2px;
    --skin-border: 1px solid #a0a0a0;
    --skin-padding: 2px;
    --skin-font-family: Tahoma, 'Open Sans', Verdana, sans-serif;
    --skin-font-size: 14px;
    --skin-line-height: 19px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 4px 12px;
    --skin-check-room: 24px;
    --skin-option-min-height: 26px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    /* Luna's menu highlight, and no glyph: the blue bar with white text IS the mark. */
    --skin-hover: #316ac5;
    --skin-hover-ink: #ffffff;
    --skin-selected: #316ac5;
    --skin-selected-ink: #ffffff;

    /* XP put a dropdown under its trigger and left it there, on every screen. */
    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 2px;
    --skin-overlay-padding: 2px;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_TRIANGLE_8};
    --skin-caret-ink: #000000;
    --skin-caret-w: 0.18em;
    --skin-caret-h: 0.09em;
  }

  /*
   * Windows 7, Aero. Aero's menus are white, thin and glossy: a 1px #a0a0a0 frame, 4px corners, a wide soft
   * shadow, and the hover tone #cde6ff - the pale blue with a #a8d0f0 edge that Aero put under the pointer.
   * The window edges themselves were translucent glass, which is why this list gets a backdrop blur of its own.
   * Segoe UI was the face; Source Sans 3 stands in for it.
   */
  :host([skin='win7']) {
    --skin-invoker-color: #111111;
    --skin-invoker-surface: rgb(255 255 255 / 0.86);
    --skin-invoker-surface-hover: rgb(255 255 255 / 0.96);
    --skin-invoker-radius: 0.08em;
    --skin-invoker-border: 0.02em solid #c4c4c4;
    --skin-invoker-elevation: inset 0 0.02em 0 rgb(255 255 255 / 0.95), 0 0.02em 0.08em rgb(0 0 0 / 0.28);
    --skin-invoker-backdrop-filter: blur(0.2em) saturate(140%);
    --skin-invoker-padding: 0.02em 0.2em;
    --skin-invoker-font-family: 'Segoe UI', 'Source Sans 3', system-ui, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: -0.015em;

    --skin-surface: rgb(252 252 252 / 0.96);
    --skin-listbox-backdrop-filter: blur(14px) saturate(150%);
    --skin-on-surface: #000000;
    --skin-on-surface-variant: #6d6d6d;
    --skin-elevation: 0 0 0 1px rgb(160 160 160 / 0.45), 0 0.06em 0.22em rgb(0 0 0 / 0.3);
    --skin-radius: 4px;
    --skin-border: 1px solid #a0a0a0;
    --skin-padding: 4px;
    --skin-font-family: 'Segoe UI', 'Source Sans 3', system-ui, sans-serif;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 5px 10px;
    --skin-check-room: 24px;
    --skin-option-min-height: 28px;
    --skin-option-radius: 3px;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    --skin-hover: #cde6ff;
    --skin-hover-ink: #000000;
    --skin-selected: #3399ff;
    --skin-selected-ink: #ffffff;

    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 4px;
    --skin-overlay-padding: 4px;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_CHEVRON_THIN};
    --skin-caret-ink: #333333;
    --skin-caret-w: 0.26em;
    --skin-caret-h: 0.26em;
    --skin-caret-rotate: 180deg;
  }

  /*
   * Windows 11. Fluent's light Mica: a #f3f3f3 flyout, #e5e5e5 hairlines, 8px corners, hover #ededed - but what
   * identifies it is the accent pill, a 3px rounded bar of #005fb8 on the leading edge of the row you are on,
   * where Windows 7 filled the row instead. That bar is the only new mechanism these five skins need, and it is a
   * token (--skin-selected-bar) rather than a rule, so the next language can use it too.
   */
  :host([skin='win11']) {
    --skin-invoker-color: #1a1a1a;
    --skin-invoker-surface: #f3f3f3;
    --skin-invoker-surface-hover: #ededed;
    --skin-invoker-radius: 0.08em;
    --skin-invoker-border: 0.02em solid #e5e5e5;
    --skin-invoker-elevation: inset 0 0 0 0.02em rgb(255 255 255 / 0.7), 0 0.02em 0.06em rgb(0 0 0 / 0.12);
    --skin-invoker-padding: 0.02em 0.2em;
    --skin-invoker-font-family: 'Segoe UI Variable Display', 'Segoe UI', Inter, system-ui, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: -0.02em;

    --skin-surface: #f3f3f3;
    --skin-on-surface: #1a1a1a;
    --skin-on-surface-variant: #5c5c5c;
    --skin-elevation: 0 0.04em 0.14em rgb(0 0 0 / 0.14);
    --skin-radius: 8px;
    --skin-border: 1px solid #e5e5e5;
    --skin-padding: 6px 4px;
    --skin-font-family: 'Segoe UI Variable Text', 'Segoe UI', Inter, system-ui, sans-serif;
    --skin-font-size: 15px;
    --skin-line-height: 21px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 13px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 8px 16px 8px 20px;
    --skin-check-room: 0px;
    --skin-option-min-height: 36px;
    --skin-option-radius: 4px;
    --skin-option-gap: 2px;
    --skin-option-divider: none;
    --skin-selected-bar: block;
    --skin-selected-bar-ink: #005fb8;
    --skin-hover: #ededed;
    --skin-selected: #ededed;

    --skin-presentation: panel;
    --skin-enter-translate: -20px;
    --skin-overlay-radius: 8px 8px 0 0;
    --skin-overlay-padding: 6px 4px calc(10px + env(safe-area-inset-bottom, 0px));
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_CHEVRON_THIN};
    --skin-caret-ink: #1a1a1a;
    --skin-caret-w: 0.24em;
    --skin-caret-h: 0.24em;
    --skin-caret-rotate: 180deg;
  }

  /*
   * MS-DOS. Not the prompt, but the full-screen menu a DOS program drew: Turbo Vision's palette - a #0000aa
   * panel, grey #aaaaaa text, and a #00aaaa bar with black text for the item you are on - inside a double-line
   * frame, which is the one border those menus had. The face was the VGA 8x16 bitmap font; VT323 is the webfont
   * that stands in for it, at a size that keeps its pixel grid visible.
   */
  :host([skin='msdos']) {
    --skin-invoker-color: #aaaaaa;
    --skin-invoker-surface: #000000;
    --skin-invoker-surface-hover: #0000aa;
    --skin-invoker-radius: 0;
    --skin-invoker-border: 0.02em solid #555555;
    --skin-invoker-border-bottom: 0.02em solid #555555;
    --skin-invoker-elevation: none;
    --skin-invoker-padding: 0 0.14em;
    --skin-invoker-font-family: 'VT323', 'Perfect DOS VGA 437', monospace;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0.02em;

    --skin-surface: #0000aa;
    --skin-on-surface: #aaaaaa;
    --skin-on-surface-variant: #808080;
    --skin-elevation: 0 0.06em 0.24em rgb(0 0 0 / 0.55);
    --skin-radius: 0;
    --skin-border: 3px double #55ffff;
    --skin-padding: 4px;
    --skin-font-family: 'VT323', monospace;
    --skin-font-size: 20px;
    --skin-line-height: 22px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0.02em;
    --skin-hint-size: 17px;
    --skin-hint-letter-spacing: 0.02em;
    --skin-option-padding: 3px 10px;
    --skin-check-room: 0px;
    --skin-option-min-height: 24px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    /* The selection bar the way a DOS menu drew it: cyan behind, black in front. */
    --skin-hover: #00aaaa;
    --skin-hover-ink: #000000;
    --skin-selected: #00aaaa;
    --skin-selected-ink: #000000;

    --skin-presentation: dialog;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 0;
    --skin-overlay-padding: 4px;
    --skin-overlay-max-width: 360px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_TRIANGLE_8};
    --skin-caret-ink: #aaaaaa;
    --skin-caret-w: 0.16em;
    --skin-caret-h: 0.08em;
  }

  /*
   * Bootstrap 5. Font size, border and radius are all 1rem/1px/0.375rem. The thing that makes a Bootstrap
   * dropdown recognisable at a glance is the hover tone #e9ecef - not the blue - and the fact that the fill runs
   * edge to edge because the menu's own padding is vertical only (.5rem 0). The selected item is the one place
   * Bootstrap 5 fills with --bs-primary #0d6efd and white text.
   */
  :host([skin='bootstrap']) {
    --skin-invoker-color: #212529;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f8f9fa;
    --skin-invoker-radius: 0.125em;
    --skin-invoker-border: 0.02em solid #dee2e6;
    --skin-invoker-elevation: 0 0.02em 0.08em rgb(0 0 0 / 0.1);
    --skin-invoker-padding: 0.02em 0.2em;
    --skin-invoker-font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #212529;
    --skin-on-surface-variant: #6c757d;
    --skin-elevation: 0 0.02em 0.08em rgb(0 0 0 / 0.15);
    --skin-radius: 6px;
    --skin-border: 1px solid #dee2e6;
    --skin-padding: 8px 0;
    --skin-font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    --skin-font-size: 16px;
    --skin-line-height: 24px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 13px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 16px;
    --skin-check-room: 24px;
    --skin-option-min-height: 36px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    --skin-hover: #e9ecef;
    --skin-hover-ink: #212529;
    --skin-selected: #0d6efd;
    --skin-selected-ink: #ffffff;

    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 6px;
    --skin-overlay-padding: 8px 0;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    /* Bootstrap's own dropdown arrow (bootstrap-icons' chevron-down) is a 16px glyph, so this is its real size. */
    --skin-caret-mask: ${CARET_CHEVRON_16};
    --skin-caret-ink: #212529;
    --skin-caret-w: 0.33em;
    --skin-caret-h: 0.33em;
  }

  /*
   * Tailwind UI. Utility-first has no shipped component CSS, so the look is the one its own examples use:
   * slate-200 hairlines, indigo-600 for the active thing, shadow-md, and a popover with p-1 - four pixels of
   * padding, which is the smallest of any language here and is why its rows look wide.
   */
  :host([skin='tailwind']) {
    --skin-invoker-color: #0f172a;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f8fafc;
    --skin-invoker-radius: 0.125em;
    --skin-invoker-border: 0.02em solid #e2e8f0;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(0 0 0 / 0.08);
    --skin-invoker-padding: 0.02em 0.2em;
    --skin-invoker-font-family: Inter, system-ui, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: -0.01em;

    --skin-surface: #ffffff;
    --skin-on-surface: #0f172a;
    --skin-on-surface-variant: #64748b;
    --skin-elevation: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    --skin-radius: 6px;
    --skin-border: 1px solid #e2e8f0;
    --skin-padding: 4px;
    --skin-font-family: Inter, system-ui, sans-serif;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-font-weight: 400;
    --skin-letter-spacing: -0.006em;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 12px;
    --skin-check-room: 24px;
    --skin-option-min-height: 32px;
    --skin-option-radius: 4px;
    --skin-option-gap: 1px;
    --skin-option-divider: none;
    --skin-hover: #f1f5f9;
    --skin-hover-ink: #0f172a;
    --skin-selected: #eef2ff;
    --skin-selected-ink: #4f46e5;

    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 6px;
    --skin-overlay-padding: 4px;
    --skin-overlay-max-width: 288px;
    --skin-overlay-handle: none;

    /* Heroicons' chevron-down, which is what the Tailwind examples use. */
    --skin-caret-mask: ${CARET_CHEVRON_THIN};
    --skin-caret-ink: #64748b;
    --skin-caret-w: 0.28em;
    --skin-caret-h: 0.28em;
    --skin-caret-rotate: 180deg;
  }

  /*
   * Ant Design 5. #1677ff is the primary of the 2022 rebrand, and the mark of an Ant select is not the blue but
   * the pale wash behind the chosen row - colorPrimaryBg #e6f4ff with the blue on the text - plus a 32px control
   * height that is shorter than every other language here.
   */
  :host([skin='antd']) {
    --skin-invoker-color: #000000e0;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #ffffff;
    --skin-invoker-radius: 0.125em;
    --skin-invoker-border: 0.02em solid #d9d9d9;
    --skin-invoker-border-bottom: 0.02em solid #d9d9d9;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(0 0 0 / 0.06);
    --skin-invoker-padding: 0.02em 0.2em;
    --skin-invoker-font-family: -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #000000e0;
    --skin-on-surface-variant: #8c8c8c;
    --skin-elevation: 0 6px 16px 0 rgb(0 0 0 / 0.08), 0 3px 6px -4px rgb(0 0 0 / 0.12);
    --skin-radius: 6px;
    --skin-border: 1px solid #d9d9d9;
    --skin-padding: 4px;
    --skin-font-family: -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif;
    --skin-font-size: 14px;
    --skin-line-height: 22px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 5px 12px;
    --skin-check-room: 24px;
    --skin-option-min-height: 32px;
    --skin-option-radius: 6px;
    --skin-option-gap: 2px;
    --skin-option-divider: none;
    --skin-option-check: '✓';
    --skin-hover: #f5f5f5;
    --skin-hover-ink: #000000e0;
    --skin-selected: #e6f4ff;
    --skin-selected-ink: #1677ff;

    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 8px;
    --skin-overlay-padding: 4px;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_TRIANGLE_10};
    --skin-caret-ink: #00000073;
    --skin-caret-w: 0.2em;
    --skin-caret-h: 0.1em;
  }

  /*
   * Atlassian. #0c66e4 is the 2022 brand blue and the selected row is e9f2ff - but the token that identifies the
   * design system is the border: #091e4224, blue at 14% alpha rather than a grey, which is why every Atlassian
   * edge looks faintly tinted. Charlie Sans is not licensable, so Inter stands in; that substitution is already
   * documented in this repo for the same face.
   */
  :host([skin='atlassian']) {
    --skin-invoker-color: #172b4d;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f1f2f4;
    --skin-invoker-radius: 0.0625em;
    --skin-invoker-border: 0.02em solid #091e4224;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(9 30 66 / 0.14);
    --skin-invoker-padding: 0.02em 0.18em;
    --skin-invoker-font-family: Inter, -apple-system, 'Segoe UI', sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: -0.006em;

    --skin-surface: #ffffff;
    --skin-on-surface: #172b4d;
    --skin-on-surface-variant: #44546f;
    --skin-elevation: 0 8px 12px rgb(9 30 66 / 0.15), 0 0 1px rgb(9 30 66 / 0.31);
    --skin-radius: 3px;
    --skin-border: 1px solid #091e4224;
    --skin-padding: 6px;
    --skin-font-family: Inter, -apple-system, 'Segoe UI', sans-serif;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-font-weight: 400;
    --skin-letter-spacing: -0.006em;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 8px;
    --skin-check-room: 24px;
    --skin-option-min-height: 36px;
    --skin-option-radius: 3px;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    --skin-option-check: '✓';
    --skin-hover: #f1f2f4;
    --skin-hover-ink: #172b4d;
    --skin-selected: #e9f2ff;
    --skin-selected-ink: #0c66e4;

    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 3px;
    --skin-overlay-padding: 6px;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_CHEVRON_16};
    --skin-caret-ink: #44546f;
    --skin-caret-w: 0.3em;
    --skin-caret-h: 0.3em;
  }

  /*
   * Adobe Spectrum. blue-500 #1473e6 for the control, blue-600 #0d66d0 for the thing that is chosen, and the
   * tightest rows of the light languages: 18px line-height on a 14px face, because Spectrum's menus are meant to
   * read as one block. Adobe Clean is not licensable, so Adobe's own open face stands in.
   */
  :host([skin='spectrum']) {
    --skin-invoker-color: #2c2c2c;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #eaeaea;
    --skin-invoker-radius: 0.083em;
    --skin-invoker-border: 0.02em solid #1473e6;
    --skin-invoker-border-bottom: 0.02em solid #1473e6;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(0 0 0 / 0.14);
    --skin-invoker-padding: 0.02em 0.18em;
    --skin-invoker-font-family: 'Source Sans 3', 'Adobe Clean', system-ui, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #2c2c2c;
    --skin-on-surface-variant: #6e6e6e;
    --skin-elevation: 0 2px 8px rgb(0 0 0 / 0.18);
    --skin-radius: 4px;
    --skin-border: 1px solid #cacaca;
    --skin-padding: 4px;
    --skin-font-family: 'Source Sans 3', 'Adobe Clean', system-ui, sans-serif;
    --skin-font-size: 14px;
    --skin-line-height: 18px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 4px 10px;
    --skin-check-room: 22px;
    --skin-option-min-height: 32px;
    --skin-option-radius: 4px;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    --skin-hover: #eaeaea;
    --skin-hover-ink: #2c2c2c;
    --skin-selected: #0d66d0;
    --skin-selected-ink: #ffffff;

    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 4px;
    --skin-overlay-padding: 4px;
    --skin-overlay-max-width: 288px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_CHEVRON_16};
    --skin-caret-ink: #6e6e6e;
    --skin-caret-w: 0.28em;
    --skin-caret-h: 0.28em;
  }

  /*
   * Shopify Polaris. #e3e3e3 hairlines, 8px corners, neutral greys rather than a brand blue - Polaris 12 keeps
   * #303030 as its ink - and a grey wash (#f1f1f1) for the chosen row with a tick rather than a filled blue,
   * which is how a Shopify list chooses. Its face is the platform's own stack, so it renders in the system font
   * on every machine; nothing to load and nothing to substitute.
   */
  :host([skin='polaris']) {
    --skin-invoker-color: #303030;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f7f7f7;
    --skin-invoker-radius: 0.167em;
    --skin-invoker-border: 0.02em solid #e3e3e3;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(0 0 0 / 0.12), inset 0 -0.02em 0 rgb(0 0 0 / 0.06);
    --skin-invoker-padding: 0.02em 0.2em;
    --skin-invoker-font-family: -apple-system, BlinkMacSystemFont, 'San Francisco', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #303030;
    --skin-on-surface-variant: #616161;
    --skin-elevation: 0 4px 12px rgb(0 0 0 / 0.15), 0 0 0 1px rgb(0 0 0 / 0.06);
    --skin-radius: 8px;
    --skin-border: 1px solid #e3e3e3;
    --skin-padding: 6px;
    --skin-font-family: -apple-system, BlinkMacSystemFont, 'San Francisco', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 8px;
    --skin-check-room: 24px;
    --skin-option-min-height: 32px;
    --skin-option-radius: 8px;
    --skin-option-gap: 2px;
    --skin-option-divider: none;
    --skin-option-check: '✓';
    --skin-hover: #f7f7f7;
    --skin-hover-ink: #303030;
    --skin-selected: #f1f1f1;
    --skin-selected-ink: #303030;

    /* Shopify sheets its action lists on a phone rather than anchoring them. */
    --skin-presentation: sheet;
    --skin-enter-translate: -22px;
    --skin-overlay-radius: 16px 16px 0 0;
    --skin-overlay-padding: 8px 6px calc(12px + env(safe-area-inset-bottom, 0px));
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_TRIANGLE_8};
    --skin-caret-ink: #616161;
    --skin-caret-w: 0.17em;
    --skin-caret-h: 0.085em;
  }

  /*
   * GOV.UK. #0b0c0c, not black; #1d70b8 for a link; #ffdd00 for the focus state, which is the loudest single
   * colour in this picker and the only place a British government service shouts. 2px black borders, no corners,
   * 19px body text and a 44px touch target, all as published. GDS Transport cannot be shipped, and govuk-frontend
   * itself falls back to Arial, so Arial it is.
   */
  :host([skin='govuk']) {
    --skin-invoker-color: #0b0c0c;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f3f2f1;
    --skin-invoker-radius: 0;
    --skin-invoker-border: 0.04em solid #0b0c0c;
    --skin-invoker-border-bottom: 0.04em solid #0b0c0c;
    --skin-invoker-elevation: none;
    --skin-invoker-padding: 0.02em 0.16em;
    --skin-invoker-font-family: Arial, Helvetica, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #0b0c0c;
    --skin-on-surface-variant: #505a5f;
    --skin-elevation: none;
    --skin-radius: 0;
    --skin-border: 2px solid #0b0c0c;
    --skin-padding: 0;
    --skin-font-family: Arial, Helvetica, sans-serif;
    --skin-font-size: 19px;
    --skin-line-height: 25px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 15px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 8px 10px;
    --skin-check-room: 24px;
    --skin-option-min-height: 44px;
    --skin-option-radius: 0;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    /* The grey a service link hovers to, and the yellow its focus state is. Both are GOV.UK's own published tones. */
    --skin-hover: #f3f2f1;
    --skin-hover-ink: #0b0c0c;
    --skin-selected: #ffdd00;
    --skin-selected-ink: #0b0c0c;

    --skin-presentation: panel;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 0;
    --skin-overlay-padding: 0;
    --skin-overlay-max-width: 400px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_TRIANGLE_8};
    --skin-caret-ink: #0b0c0c;
    --skin-caret-w: 0.16em;
    --skin-caret-h: 0.08em;
  }

  /*
   * US Web Design System. #005ea2 (blue-60v), #dfe1e2 hairlines, 0.25rem corners, and Public Sans - which is
   * USWDS's real face and open, so unlike the other four stand-ins this is the actual thing. The chosen row is
   * blue-10 #d9e8f6 with the blue on the text and a tick, which is what USWDS's own combobox does.
   */
  :host([skin='uswds']) {
    --skin-invoker-color: #1b1b1b;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f0f0f0;
    --skin-invoker-radius: 0.083em;
    --skin-invoker-border: 0.02em solid #1b1b1b;
    --skin-invoker-border-bottom: 0.02em solid #1b1b1b;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(0 0 0 / 0.16);
    --skin-invoker-padding: 0.02em 0.18em;
    --skin-invoker-font-family: 'Public Sans', 'Source Sans 3', system-ui, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #1b1b1b;
    --skin-on-surface-variant: #71767a;
    --skin-elevation: 0 2px 8px rgb(0 0 0 / 0.2);
    --skin-radius: 4px;
    --skin-border: 1px solid #dfe1e2;
    --skin-padding: 8px;
    --skin-font-family: 'Public Sans', 'Source Sans 3', system-ui, sans-serif;
    --skin-font-size: 16px;
    --skin-line-height: 24px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 14px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 8px 12px;
    --skin-check-room: 28px;
    --skin-option-min-height: 40px;
    --skin-option-radius: 4px;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    --skin-option-check: '✓';
    --skin-hover: #f0f0f0;
    --skin-hover-ink: #1b1b1b;
    --skin-selected: #d9e8f6;
    --skin-selected-ink: #005ea2;

    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 4px;
    --skin-overlay-padding: 8px;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_CHEVRON_16};
    --skin-caret-ink: #1b1b1b;
    --skin-caret-w: 0.3em;
    --skin-caret-h: 0.3em;
  }

  /*
   * Semantic UI. #2185d0, #d4d4d5 hairlines, a 0.28571429rem radius - which is 4/14ths of a rem and is the kind of
   * number Semantic's LESS variables are made of - and Lato, its real published face and one of the few here that
   * can actually be shipped.
   */
  :host([skin='semantic']) {
    --skin-invoker-color: #000000de;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f2f2f2;
    --skin-invoker-radius: 0.083em;
    --skin-invoker-border: 0.02em solid #d4d4d5;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(0 0 0 / 0.1);
    --skin-invoker-padding: 0.02em 0.18em;
    --skin-invoker-font-family: Lato, 'Helvetica Neue', Arial, Helvetica, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #000000de;
    --skin-on-surface-variant: #00000066;
    --skin-elevation: 0 2px 8px rgb(0 0 0 / 0.2);
    --skin-radius: 4px;
    --skin-border: 1px solid #d4d4d5;
    --skin-padding: 4px;
    --skin-font-family: Lato, 'Helvetica Neue', Arial, Helvetica, sans-serif;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 5px 12px;
    --skin-check-room: 24px;
    --skin-option-min-height: 36px;
    --skin-option-radius: 4px;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    --skin-hover: #f2f2f2;
    --skin-hover-ink: #000000de;
    --skin-selected: #2185d0;
    --skin-selected-ink: #ffffff;

    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 4px;
    --skin-overlay-padding: 4px;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_TRIANGLE_10};
    --skin-caret-ink: #00000066;
    --skin-caret-w: 0.2em;
    --skin-caret-h: 0.1em;
  }

  /*
   * Bulma. The turquoise #00d1b2 is the whole identity - no other language here is green - with #dbdbdb
   * hairlines, #363636 as its text colour and #7a7a7a as its grey. Bulma ships no face of its own and asks for
   * the platform's, so the list renders in the system font.
   */
  :host([skin='bulma']) {
    --skin-invoker-color: #363636;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f5f5f5;
    --skin-invoker-radius: 0.083em;
    --skin-invoker-border: 0.02em solid #dbdbdb;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(10 10 10 / 0.1);
    --skin-invoker-padding: 0.02em 0.18em;
    --skin-invoker-font-family: BlinkMacSystemFont, -apple-system, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 400;
    --skin-invoker-letter-spacing: 0;

    --skin-surface: #ffffff;
    --skin-on-surface: #363636;
    --skin-on-surface-variant: #7a7a7a;
    --skin-elevation: 0 0.5em 1em -0.125em rgb(10 10 10 / 0.1), 0 0 0 1px rgb(10 10 10 / 0.02);
    --skin-radius: 4px;
    --skin-border: 1px solid #dbdbdb;
    --skin-padding: 6px;
    --skin-font-family: BlinkMacSystemFont, -apple-system, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
    --skin-font-size: 16px;
    --skin-line-height: 24px;
    --skin-font-weight: 400;
    --skin-letter-spacing: 0;
    --skin-hint-size: 13px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 8px 12px;
    --skin-check-room: 24px;
    --skin-option-min-height: 36px;
    --skin-option-radius: 4px;
    --skin-option-gap: 0;
    --skin-option-divider: none;
    --skin-hover: #f5f5f5;
    --skin-hover-ink: #363636;
    --skin-selected: #00d1b2;
    --skin-selected-ink: #ffffff;

    --skin-presentation: menu;
    --skin-enter-translate: -18px;
    --skin-overlay-radius: 4px;
    --skin-overlay-padding: 6px;
    --skin-overlay-max-width: 320px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_CHEVRON_THIN};
    --skin-caret-ink: #7a7a7a;
    --skin-caret-w: 0.26em;
    --skin-caret-h: 0.26em;
    --skin-caret-rotate: 180deg;
  }

  /*
   * shadcn/ui. The zinc palette (zinc-200 #e4e4e7, zinc-100 #f4f4f5, zinc-950 #09090b, zinc-500 #71717a), a
   * 6px radius, shadow-md, and the detail that gives it away: p-1, four pixels of popover padding, with 2px gaps
   * between rows, so the fill of the hover is a small rounded tile rather than a bar.
   */
  :host([skin='shadcn']) {
    --skin-invoker-color: #09090b;
    --skin-invoker-surface: #ffffff;
    --skin-invoker-surface-hover: #f4f4f5;
    --skin-invoker-radius: 0.125em;
    --skin-invoker-border: 0.02em solid #e4e4e7;
    --skin-invoker-elevation: 0 0.02em 0.06em rgb(0 0 0 / 0.08);
    --skin-invoker-padding: 0.02em 0.2em;
    --skin-invoker-font-family: Inter, system-ui, sans-serif;
    --skin-invoker-font-style: normal;
    --skin-invoker-font-weight: 500;
    --skin-invoker-letter-spacing: -0.011em;

    --skin-surface: #ffffff;
    --skin-on-surface: #09090b;
    --skin-on-surface-variant: #71717a;
    --skin-elevation: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    --skin-radius: 6px;
    --skin-border: 1px solid #e4e4e7;
    --skin-padding: 4px;
    --skin-font-family: Inter, system-ui, sans-serif;
    --skin-font-size: 14px;
    --skin-line-height: 20px;
    --skin-font-weight: 400;
    --skin-letter-spacing: -0.011em;
    --skin-hint-size: 12px;
    --skin-hint-letter-spacing: 0;
    --skin-option-padding: 6px 8px;
    --skin-check-room: 22px;
    --skin-option-min-height: 32px;
    --skin-option-radius: 4px;
    --skin-option-gap: 2px;
    --skin-option-divider: none;
    --skin-option-check: '✓';
    --skin-hover: #f4f4f5;
    --skin-hover-ink: #09090b;
    --skin-selected: #f4f4f5;
    --skin-selected-ink: #09090b;

    --skin-presentation: sheet;
    --skin-enter-translate: -20px;
    --skin-overlay-radius: 10px 10px 0 0;
    --skin-overlay-padding: 4px calc(4px + env(safe-area-inset-bottom, 0px)) calc(8px + env(safe-area-inset-bottom, 0px));
    --skin-overlay-max-width: 288px;
    --skin-overlay-handle: none;

    --skin-caret-mask: ${CARET_CHEVRON_THIN};
    --skin-caret-ink: #71717a;
    --skin-caret-w: 0.28em;
    --skin-caret-h: 0.28em;
    --skin-caret-rotate: 180deg;
  }
`;
