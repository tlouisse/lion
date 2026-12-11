import { html, LitElement } from 'lit';
// Deep imports on purpose: '@lion/ui/overlays.js' is a barrel that also re-exports OverlayController, and a
// static reference to the barrel keeps the controller eagerly loaded even though OverlayMixin imports it
// dynamically. Consumers may still use the barrel; this module just should not pull the controller in.
import { OverlayMixin } from '../../overlays/src/OverlayMixin.js';
import { withModalDialogConfig } from '../../overlays/src/configurations/withModalDialogConfig.js';

/**
 * @customElement lion-dialog
 */
export class LionDialog extends OverlayMixin(LitElement) {
  /** @type {any} */
  static get properties() {
    return {
      isAlertDialog: { type: Boolean, attribute: 'is-alert-dialog' },
    };
  }

  constructor() {
    super();
    this.isAlertDialog = false;
  }

  /**
   * @protected
   */
  // eslint-disable-next-line class-methods-use-this
  _defineOverlayConfig() {
    return {
      ...withModalDialogConfig(),
      isAlertDialog: this.isAlertDialog,
    };
  }

  render() {
    return html`
      <slot name="invoker"></slot>
      <div id="overlay-content-node-wrapper">
        <slot name="content"></slot>
      </div>
    `;
  }
}
