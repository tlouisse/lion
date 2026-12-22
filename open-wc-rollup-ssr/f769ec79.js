import{c as e,b as t,i as o,f as n,D as i}from"./vendor-13e543cf.js";import"./lion-forms-04260fb7.js";import{c as s}from"./lion-core-f8d68a1a.js";import"./lion-overlays-c1978296.js";import"./lion-localize-ac158c84.js";const l=e=>" "===e.key||"Enter"===e.key,a=e=>" "===e.key;class r extends(s(e)){static get properties(){return{active:{type:Boolean,reflect:!0},type:{type:String,reflect:!0}}}render(){return t` <div class="button-content"><slot></slot></div> `}static get styles(){return[o`
        :host {
          position: relative;
          display: inline-flex;
          box-sizing: border-box;
          vertical-align: middle;
          line-height: 24px;
          background-color: #eee; /* minimal styling to make it recognizable as btn */
          color: black; /* if we set background, we should set color as well, like a native button */
          padding: 8px; /* padding to fix with min-height */
          outline: none; /* focus style handled below */
          cursor: default; /* we should always see the default arrow, never a caret */
          /* TODO: remove, native button also allows selection. Could be usability concern... */
          user-select: none;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
        }

        :host::before {
          content: '';

          /* center vertically and horizontally */
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);

          /* Minimum click area to meet [WCAG Success Criterion 2.5.5 Target Size (Enhanced)](https://www.w3.org/TR/WCAG22/#target-size-enhanced) */
          min-height: 44px;
          min-width: 44px;
          width: 100%;
          height: 100%;
        }

        .button-content {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Show focus styles on keyboard focus. */
        :host(:focus:not([disabled])),
        :host(:focus-visible) {
          /* if you extend, please overwrite */
          outline: 2px solid #bde4ff;
        }

        /* Hide focus styles if they're not needed, for example,
        when an element receives focus via the mouse. */
        :host(:focus:not(:focus-visible)) {
          outline: 0;
        }

        :host(:hover) {
          /* if you extend, please overwrite */
          background: #f4f6f7;
        }

        :host(:active), /* keep native :active to render quickly where possible */
        :host([active]) /* use custom [active] to fix IE11 */ {
          /* if you extend, please overwrite */
          background: gray;
        }

        :host([hidden]) {
          display: none;
        }

        :host([disabled]) {
          pointer-events: none;
          /* if you extend, please overwrite */
          background: lightgray;
          color: #adadad;
          fill: #adadad;
        }
      `]}constructor(){super(),this.type="button",this.active=!1,this.__setupEvents()}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","button")}updated(e){super.updated(e),e.has("disabled")&&(this.disabled?this.setAttribute("aria-disabled","true"):null!==this.getAttribute("aria-disabled")&&this.removeAttribute("aria-disabled"))}__setupEvents(){this.addEventListener("mousedown",this.__mousedownHandler),this.addEventListener("keydown",this.__keydownHandler),this.addEventListener("keyup",this.__keyupHandler)}__mousedownHandler(){this.active=!0;const e=()=>{this.active=!1,document.removeEventListener("mouseup",e),this.removeEventListener("mouseup",e)};document.addEventListener("mouseup",e),this.addEventListener("mouseup",e)}__keydownHandler(e){if(this.active||!l(e))return void(a(e)&&e.preventDefault());a(e)&&e.preventDefault(),this.active=!0;const t=e=>{l(e)&&(this.active=!1,document.removeEventListener("keyup",t,!0))};document.addEventListener("keyup",t,!0)}__keyupHandler(e){if(l(e)){if(e.target&&e.target!==this)return;this.click()}}}customElements.define("lion-button",r);const d=document.querySelector("#app"),u=t`
  <lion-input id="name" label="Your name" .modelValue=${""}></lion-input>
  <p>
    <lion-button @click=${()=>function(){const e=document.querySelector("#name").modelValue;document.querySelector("#output").textContent=e?`Hello, ${e}!`:"Type a name first."}()}>Greet</lion-button>
  </p>
  <p id="output">Waiting for a name…</p>

  <h2>Overlays</h2>
  <!-- Not a <p>: the html parser closes it before the overlay panels' <div>s, which would take the
       content out of the dialog element and leave OverlayController without a .contentNode. -->
  <div class="row">
    <lion-dialog>
      <lion-button slot="invoker">Open dialog</lion-button>
      <div slot="content" class="panel">
        <p>A modal dialog, from the overlays system.</p>
        <lion-button @click=${e=>e.target.closest("lion-dialog").close()}>Close</lion-button>
      </div>
    </lion-dialog>

    <lion-tooltip>
      <lion-button slot="invoker">Hover for a tooltip</lion-button>
      <span slot="content">Rendered in the overlay container, not in this subtree.</span>
    </lion-tooltip>

    <lion-drawer>
      <lion-button slot="invoker">Toggle drawer</lion-button>
      <div slot="content" class="panel">
        <p>A drawer, same overlay machinery, different placement.</p>
      </div>
    </lion-drawer>
  </div>
`;d.firstChild?n(u,d):i(u,d);
