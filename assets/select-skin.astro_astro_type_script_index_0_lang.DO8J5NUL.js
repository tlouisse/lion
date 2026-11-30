import{i as r,b as t}from"./lit-element.BOikny4r.js";import{S as o,m as i,s as a,b as l}from"./tokens.DEMvAlVI.js";import{L as s}from"./LionSelectRich.QsMDde2n.js";class c extends o{static get styles(){return[...super.styles,i,r`
        :host {
          min-height: 56px;
          padding: 0 16px;
          border-radius: 4px 4px 0 0;
          background: var(--skin-surface-variant);
          box-shadow: none;
          border-bottom: 1px solid var(--skin-on-surface);
        }

        :host(:hover) {
          background: color-mix(in srgb, var(--skin-surface-variant) 92%, var(--skin-on-surface));
        }

        :host(:focus-visible) {
          border-bottom-width: 2px;
          background: var(--skin-surface-variant);
        }
      `]}}class u extends s{static get scopedElements(){return{...super.scopedElements,"material-select-invoker":c}}get slots(){return{...super.slots,invoker:()=>t`<material-select-invoker></material-select-invoker>`}}}class d extends o{static get styles(){return[...super.styles,a,r`
        :host {
          border: 1px solid color-mix(in srgb, var(--skin-on-surface) 20%, transparent);
          box-shadow: none;
        }

        :host(:hover) {
          border-color: color-mix(in srgb, var(--skin-on-surface) 35%, transparent);
        }

        :host(:focus-visible) {
          border-color: var(--skin-on-surface);
          outline: 2px solid color-mix(in srgb, var(--skin-on-surface) 20%, transparent);
          outline-offset: 1px;
        }
      `]}}class m extends s{static get scopedElements(){return{...super.scopedElements,"shoelace-select-invoker":d}}get slots(){return{...super.slots,invoker:()=>t`<shoelace-select-invoker></shoelace-select-invoker>`}}}class p extends o{static get styles(){return[...super.styles,l,r`
        :host {
          padding: 0 6px;
          border: 1px solid transparent;
        }

        :host(:hover),
        :host(:focus-visible) {
          border-color: color-mix(in srgb, currentColor 30%, transparent);
          background: transparent;
        }
      `]}}class k extends s{static get scopedElements(){return{...super.scopedElements,"baseui-select-invoker":p}}get slots(){return{...super.slots,invoker:()=>t`<baseui-select-invoker></baseui-select-invoker>`}}}customElements.define("lion-plain-select-rich",s);customElements.define("material-select-rich",u);customElements.define("shoelace-select-rich",m);customElements.define("baseui-select-rich",k);for(const e of["skin-material","skin-shoelace","skin-baseui","skin-lion"]){const n=document.getElementById(e);n&&(n.modelValue="lion")}
