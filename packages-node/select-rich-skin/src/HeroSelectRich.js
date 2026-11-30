import { LionSelectRich } from '@lion/ui/select-rich.js';
import { html, css } from 'lit';
import { HeroSelectInvoker } from './invokers/HeroSelectInvoker.js';
import { heroSkinTokens } from './heroSkinTokens.js';

/**
 * The light-DOM half of `label-sr-only`.
 *
 * FormControlMixin (@lion/ui/components/form-core) reflects `label-sr-only` onto the host and clips
 * its OWN shadow copy with `:host([label-sr-only]) .form-field__label { position: absolute; width:
 * 1px; height: 1px; overflow: hidden; clip-path: inset(100%); clip: rect(1px, 1px, 1px, 1px);
 * white-space: nowrap; border: 0; margin: 0; padding: 0; }` - but it ALSO creates a light-DOM
 * `<label slot="label">` (the accessible name has to survive in the light DOM too), and that
 * slotted node keeps its own box: the parent's clip is not inherited by what is projected into it.
 * Measured on the hero specifically: the slotted label sat at 516x109, clip-path none, rendered at
 * the headline's own 80px font-size, visually overlapping the heading text it sits inside.
 *
 * This used to live as a page-level override in the portal's styles.css, targeting the label by a
 * page-specific selector (`.theme-picker label`) - a fix for the symptom this one page happened to
 * have, not for the mechanism. `::slotted(label)` reaches the same light-DOM node from inside
 * HeroSelectRich's own shadow, gated by the same `[label-sr-only]` attribute Lion already reflects,
 * which is the extension's own job: any consumer that sets `label-sr-only` on `<hero-select-rich>`
 * gets a hidden light-DOM label too, not only the ones that happen to also carry `.theme-picker`.
 * Values match FormControlMixin's own recipe exactly (FormControlMixin.js:732), not a new shape.
 */
const heroLabelSrOnlyStyles = css`
  :host([label-sr-only]) ::slotted(label) {
    position: absolute;
    top: 0;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(100%);
    clip: rect(1px, 1px, 1px, 1px);
    white-space: nowrap;
    border: 0;
    margin: 0;
    padding: 0;
  }
`;

/**
 * `select-rich` for the hero, with the headline's own invoker - and its own live design-system switch.
 *
 * Same mechanism as the other skins: a subclass that maps the invoker tag onto its own class, so keyboard, focus,
 * the `selectedElement` wiring and every accessibility attribute stay upstream code. The difference is only which
 * invoker it registers.
 *
 * Unlike `MaterialSelectRich`/`ShoelaceSelectRich`/`BaseUISelectRich`, which are each one fixed design language,
 * this is ONE element whose language changes at runtime - the hero's own theme picker. `skin` (reflected) is that
 * switch: it gates `heroSkinTokens` (`:host([skin="material"]) { --skin-*: ...; }` etc.), and those custom
 * properties are what `HeroSelectInvoker` reads, and what the portal's own `lion-options` CSS reads too (custom
 * properties cross the light-DOM boundary by ordinary inheritance - no `::part` or extra wiring needed). Setting
 * `skin` is therefore the entire consumer-facing API this class adds: `picker.skin = 'material'` repaints both the
 * closed invoker and the open listbox from one call, instead of the page writing twenty raw custom properties by
 * hand (what index.astro's own `SKINS` object did before this existed).
 */
export class HeroSelectRich extends LionSelectRich {
  /** @type {any} */
  static get properties() {
    return {
      ...super.properties,
      skin: { type: String, reflect: true },
    };
  }

  /** @type {any} */
  static get styles() {
    return [...(super.styles ?? []), heroSkinTokens, heroLabelSrOnlyStyles];
  }

  /** @type {any} */
  static get scopedElements() {
    return {
      ...super.scopedElements,
      'hero-select-invoker': HeroSelectInvoker,
    };
  }

  constructor() {
    super();
    /**
     * The design system to render as, mirrored onto `--skin-*` custom properties by `heroSkinTokens`.
     * `'lion'` (the default) sets no tokens: the invoker's own CSS fallbacks are already the headline's pill, so
     * "by default it is styled as the current element" holds by construction.
     * @type {'lion' | 'material' | 'shoelace' | 'baseui' | 'ionic' | 'fluent' | 'carbon' | 'primer'}
     */
    this.skin = 'lion';
  }

  /**
   * How the option list is presented: `menu` (anchored to the word), `card` (floating near it), `sheet`
   * (bottom sheet), `panel` (bare edge-to-edge panel) or `dialog` (centred dialog). Read from the resolved
   * `--skin-presentation` the skin sets (heroSkinTokens.js); `sheet` is the fallback for `skin="lion"`, which
   * sets nothing.
   *
   * The token stays the single source of truth for the value - this only reflects it, because there is no CSS
   * selector for "what is this custom property set to". Every consumer (the portal's stylesheet, the page's
   * placement script) selects on the attribute instead of carrying a second skin-to-presentation map.
   *
   * @type {'menu' | 'card' | 'sheet' | 'panel' | 'dialog'}
   */
  get presentation() {
    return /** @type {any} */ (this.dataset).presentation || 'sheet';
  }

  /** @param {Map<string, unknown>} changed */
  updated(changed) {
    super.updated(changed);
    /*
     * Once per skin change, not per frame: the attribute is what the stylesheet branches on, and the event is
     * what lets the page re-place the list when the presentation is no longer anchored (a dialog and a sheet are
     * placed by CSS, an anchored menu is placed by the page).
     */
    if (changed.has('skin')) {
      const mode = getComputedStyle(this).getPropertyValue('--skin-presentation').trim() || 'sheet';
      if (/** @type {any} */ (this.dataset).presentation !== mode) {
        /** @type {any} */ (this.dataset).presentation = mode;
        this.dispatchEvent(
          new CustomEvent('presentation-changed', {
            detail: { presentation: mode },
            bubbles: true,
            composed: true,
          }),
        );
      }
    }

    /*
     * The invoker mirrors the open state, for the arrow's turn.
     *
     * Not `aria-expanded`: Lion writes that attribute on the invoker only inside `if
     * (changedProperties.has('singleOption'))` (LionSelectRich.js:217-227), so it is set once and never
     * follows the control - measured with the list open: `opened === true` while the invoker still said
     * `aria-expanded="false"`. That is an upstream defect, reported rather than patched over here; the
     * styling reads the real state through this attribute instead of trusting the stale one.
     */
    if (changed.has('opened')) {
      /** @type {any} */ (this._invokerNode)?.toggleAttribute('data-open', this.opened);
    }
  }

  get slots() {
    return {
      ...super.slots,
      invoker: () => html`<hero-select-invoker></hero-select-invoker>`,
    };
  }

  /**
   * Lion's default config is `placementMode: 'local'`, computed by Popper. The page places the listbox itself
   * (the invoker sits inside an animated, transformed headline, and Popper anchored to the wrong box - measured
   * x 1036 against the trigger's own 594). With `local` kept, Lion rewrites the same `inset` the page just set,
   * every time it re-measures, and a surviving `inset` is *added* to `left`/`top` rather than replaced - the
   * listbox flew off-screen by exactly Lion's own offset.
   *
   * `global` mode skips Popper entirely: Lion only toggles a placement class on a full-viewport, pointer-events:
   * none wrapper, and leaves the overlay node's own position alone. That is the root cause fixed, not patched
   * around - the page's `position: fixed` + `left`/`top` (styles.css, written by the frame loop in index.astro)
   * now has no competing writer.
   *
   * `hasBackdrop` is Lion's own feature, unused until now: a backdrop node already exists in every overlay's
   * shadow root, just never requested. Asking for it here is simpler than building a second one in the portal.
   *
   * `trapsKeyboardFocus` looks like a focus concern, but it is also what decides *how* Lion opens its own
   * wrapping `<dialog>`: OverlayController always creates one (__initContentDomStructure), but only calls
   * `showModal()` on it from `_handleTrapsKeyboardFocus` - without this flag it is just `.open = true`, a plain
   * dialog in normal flow, still bound by every ancestor's stacking context. `.hero-content` has its own
   * (`transform: matrix(1, 0, 0, 1, 0, 0)`, needed for the scroll animation, still a stacking context even at
   * the identity matrix), and that is what kept the listbox under later page content. `showModal()` promotes the
   * dialog to the browser's top layer, which is defined to paint above *everything* in the normal tree,
   * regardless of any ancestor's stacking context - the actual fix, not another z-index guess. `preventsScroll`
   * is the other half of "modal": the page behind a top-layer, backdropped list should not scroll under it.
   */
  _defineOverlayConfig() {
    return {
      ...super._defineOverlayConfig(),
      placementMode: 'global',
      hasBackdrop: true,
      trapsKeyboardFocus: true,
      preventsScroll: true,
    };
  }
}
