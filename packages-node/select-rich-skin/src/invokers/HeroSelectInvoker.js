import { SkinSelectInvoker, CARET_CHEVRON_SVG } from '../SkinSelectInvoker.js';
import { css, html } from 'lit';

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

  /**
   * No `after` slot: this invoker draws its own arrow inside its own shadow (see `_afterTemplate`), so the
   * slot the base class declares would only leave an unused light-DOM node behind.
   */
  get slots() {
    const slots = { ...super.slots };
    delete slots.after;
    return slots;
  }

  static get styles() {
    return [
      ...super.styles,
      css`
        :host {
          /*
           * The headline's own hand by default - --skin-invoker-* is empty until the page sets skin on
           * hero-select-rich (heroSkinTokens.js), so "no skin" renders exactly this pill. The invoker
           * has its own token group rather than sharing the listbox's --skin-font-* and --skin-radius:
           * it stays at the headline's size in every skin (font-size inherit - it is a word in the
           * sentence), and its box differs from the menu's (an M3 filled field is not an M3 menu).
           *
           * Every fallback here IS the Lion skin, on purpose: it is the default skin (skin="lion" when no
           * attribute is set), so the first paint of the shadow already shows the final face, ink and box.
           * The face is a webfont, which is why it is self-hosted and blocking rather than fetched late: with
           * it arriving from a second origin the word's first paint was Georgia italic (the last name in the
           * chain) and then flipped to Cormorant - a visible change in hand on the largest type on the page.
           * See portal/public/styles/fonts.css; the fallback chain here is deliberately the same one the skin
           * states, so no path through this control paints a face the skin would not.
           */
          font-family: var(--skin-invoker-font-family, 'Cormorant Garamond', 'EB Garamond', Georgia, serif);
          font-style: var(--skin-invoker-font-style, italic);
          font-weight: var(--skin-invoker-font-weight, 600);
          font-size: inherit;
          letter-spacing: var(--skin-invoker-letter-spacing, inherit);
          line-height: inherit;
          /*
           * --skin-invoker-color, not --skin-on-surface: the two need different fallbacks even
           * within the same skin. The invoker sits directly on the dark hero - sometimes with its own
           * opaque surface-variant behind it (material, carbon), sometimes with none at all
           * (baseui's --skin-surface-variant: transparent). The listbox always has its own opaque
           * card, so --skin-on-surface there is safe to fix per skin. Here it is not: baseui set
           * --skin-on-surface: #1a1a1a for its listbox's white card, and before this the invoker
           * inherited that same near-black for its OWN text while sitting on the hero's dark
           * background with no surface of its own - "Flexible." went black-on-black, invisible.
           * currentColor is the fallback for exactly this reason: the ink the headline is already
           * drawn in is always readable against the hero, with or without a skin-specific surface.
           */
          /*
           * Black, and on white below: this is the one colour pair that is readable against every
           * background this word can land on, and it is what "no skin" (Lion's own portal) asks for. The
           * long note this replaces explained why --skin-invoker-color needs its own fallback, separate
           * from --skin-on-surface: the invoker can sit on the hero with no surface of its own while a
           * skin's --skin-on-surface is fixed for its opaque listbox card. That still holds, and Lion now
           * states both tokens itself, so the pair cannot drift apart.
           */
          color: var(--skin-invoker-color, #111111);

          /* The box: Lion's white pill unless a skin draws its own control. */
          background: var(--skin-invoker-surface, #ffffff);
          border: var(--skin-invoker-border, none);
          border-bottom: var(--skin-invoker-border-bottom, var(--skin-invoker-border, none));
          border-radius: var(--skin-invoker-radius, 0.28em);
          padding: var(--skin-invoker-padding, 0.10em 0.30em);
          box-shadow: var(--skin-invoker-elevation, 0 0.04em 0.18em rgb(0 0 0 / 0.1));
          /*
           * Liquid Glass is the only skin that asks for this, and it is the whole point of that skin: the
           * control is not painted, it is the headline blurred behind it. Unset everywhere else, so no
           * other language pays for a compositing layer it does not use.
           */
          -webkit-backdrop-filter: var(--skin-invoker-backdrop-filter, none);
          backdrop-filter: var(--skin-invoker-backdrop-filter, none);
          min-height: 0;

          display: inline-flex;
          align-items: center;
          gap: 0.16em;
          vertical-align: baseline;
          cursor: pointer;
          transition: background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1);
        }

        :host(:hover),
        :host(:focus-visible) {
          background: var(--skin-invoker-surface-hover, #f1f1f1);
        }


        /*
         * The arrow. It is drawn INSIDE this shadow, not through the after slot the other skins use,
         * because a skin has to be able to switch the chevron off and paint a mask instead - and a
         * shadow root cannot reach into slotted content: a ::slotted([slot=after]) svg rule matches
         * nothing, so masking the slot left the old chevron painted on top of the new shape (measured:
         * both visible at once on Material). One shadow-internal node fixes it: #caret carries the
         * mask, the svg inside it is switched off when a mask exists, and no rule has to cross a
         * shadow boundary.
         *
         * --skin-caret-ink is transparent by default: an unmasked box filled with currentColor would
         * be a solid square. The w/h fall back to auto so an unmasked caret is sized by its own svg.
         */
        #caret {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: var(--skin-caret-w, auto);
          height: var(--skin-caret-h, auto);
          background-color: var(--skin-caret-ink, transparent);
          -webkit-mask: var(--skin-caret-mask, none) center / contain no-repeat;
          mask: var(--skin-caret-mask, none) center / contain no-repeat;
          transition: transform 0.18s cubic-bezier(0.4, 0, 0.2, 1);
        }

        #caret svg {
          display: var(--skin-caret-svg, block);
        }

        /*
         * Open: a chevron turns over, a filled triangle must not (--skin-caret-rotate: 0deg, the
         * default). The state comes from the data-open attribute on this element, which HeroSelectRich
         * mirrors from the control's real opened property - not from aria-expanded, which Lion leaves
         * stale (see HeroSelectRich.updated).
         */
        :host([data-open]) #caret {
          transform: rotate(var(--skin-caret-rotate, 0deg));
        }

        #after-wrapper {
          display: inline-flex;
          align-items: center;
        }
      `,
    ];
  }

  /**
   * The hero's own arrow, in its own shadow (see the styles' note on why the after slot is not used).
   * LionSelectInvoker renders _afterTemplate() and SkinSelectInvoker fills the slot inside it; here the
   * same wrapper holds a real span instead, and the chevron's markup goes in on the first update - the
   * same direct innerHTML the other skins' renderCaret() uses for the same reason.
   */
  /** @protected */
  _afterTemplate() {
    return html`<span id="after-wrapper"><span id="caret" aria-hidden="true"></span></span>`;
  }


  /** @param {Map<string, unknown>} changed */
  firstUpdated(changed) {
    super.firstUpdated(changed);
    const caret = /** @type {HTMLElement} */ (this.shadowRoot).querySelector('#caret');
    if (caret) caret.innerHTML = CARET_CHEVRON_SVG;
  }
}
