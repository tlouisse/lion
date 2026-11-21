import { LionSelectRich } from '@lion/ui/select-rich.js';
import { html } from 'lit';
import { HeroSelectInvoker } from './invokers/HeroSelectInvoker.js';

/**
 * `select-rich` for the hero, with the headline's own invoker.
 *
 * Same mechanism as the other skins: a subclass that maps the invoker tag onto its own class, so keyboard, focus,
 * the `selectedElement` wiring and every accessibility attribute stay upstream code. The difference is only which
 * invoker it registers.
 *
 * The design language comes from `--hero-*` custom properties rather than from this class, so the page can switch
 * the look per selected design system while the behaviour — the part Lion owns — stays exactly the same.
 */
export class HeroSelectRich extends LionSelectRich {
  /** @type {any} */
  static get scopedElements() {
    return {
      ...super.scopedElements,
      'hero-select-invoker': HeroSelectInvoker,
    };
  }

  get slots() {
    return {
      ...super.slots,
      invoker: () => html`<hero-select-invoker></hero-select-invoker>`,
    };
  }
}
