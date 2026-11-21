import { SkinSelectInvoker } from '../SkinSelectInvoker.js';
import { css } from 'lit';

/**
 * The hero's own skin: the closed control looks exactly like the element it replaces.
 *
 * The requirement was "by default it must be styled as the current element", and the current element is the
 * hand-rolled trigger in the headline — a serif italic word in a soft pill. So this is that element, measured off
 * `.theme-picker__trigger` in the portal's stylesheet and reproduced here: Cormorant Garamond italic at 600, the
 * pill at 0.28em, the padding at 0.10em/0.30em, the 0.04em/0.18em shadow, and the 8% text-primary fill.
 *
 * Everything is in `em`, deliberately: the trigger sits inside an 80px headline and has to scale with it, and a
 * px value here would be a second, silently different size at every breakpoint.
 *
 * The design language is not baked in. The values arrive as `--hero-*` custom properties, which the page sets per
 * selected design system — so the same element can look like the headline's own pill, or like Material's filled
 * field, without a second component and without touching @lion/ui.
 */
export class HeroSelectInvoker extends SkinSelectInvoker {
  /**
   * The word in the headline, not the selected option's label.
   *
   * `LionSelectInvoker` writes the selected option's text into its content, which is right for a form control and
   * wrong here: the word belongs to the sentence "Flexible. Robust. User Interfaces. For Everyone." and the choice
   * is shown in the list and on the document. So the content is this property instead.
   */
  static get properties() {
    return { ...super.properties, word: { type: String } };
  }

  /** @protected */
  _contentTemplate() {
    return this.word ?? 'Flexible.';
  }

  static get styles() {
    return [
      ...super.styles,
      css`
        :host {
          /* The headline's own hand. */
          font-family: var(--hero-font, 'Cormorant Garamond', 'EB Garamond', Georgia, serif);
          font-style: var(--hero-font-style, italic);
          font-weight: var(--hero-font-weight, 600);
          font-size: var(--hero-font-size, inherit);
          letter-spacing: var(--hero-letter-spacing, inherit);
          line-height: var(--hero-line-height, inherit);
          /* The ink comes from the headline, not from a token: a shadow root does not inherit color-scheme, so
           * --text-primary resolved to its light branch inside the invoker - measured rgb(17, 17, 17) on a hero
           * whose heading is rgb(255, 255, 255). currentColor is the colour the headline is drawn in. */
          color: var(--hero-color, currentColor);

          /* The pill. */
          background: var(--hero-background, color-mix(in srgb, currentColor 8%, transparent));
          border: var(--hero-border, none);
          border-radius: var(--hero-radius, 0.28em);
          padding: var(--hero-padding, 0.10em 0.30em);
          box-shadow: var(--hero-shadow, 0 0.04em 0.18em rgb(0 0 0 / 0.1));
          min-height: var(--hero-min-height, 0);

          display: inline-flex;
          align-items: center;
          gap: var(--hero-gap, 0.16em);
          vertical-align: baseline;
          cursor: pointer;
          transition: background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1);
        }

        :host(:hover),
        :host(:focus-visible) {
          background: var(--hero-background-hover, color-mix(in srgb, currentColor 12%, transparent));
        }

        /* The caret, at the headline's scale rather than a control's. */
        ::slotted([slot='after']),
        #after-wrapper {
          font-size: var(--hero-caret-size, 1em);
        }
      `,
    ];
  }
}
