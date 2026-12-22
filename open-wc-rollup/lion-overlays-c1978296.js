import{d as e,c as t,b as o,i as n}from"./vendor-13e543cf.js";import{u as i,b as r}from"./lion-core-f8d68a1a.js";import{l as s,s as a}from"./lion-localize-ac158c84.js";let l;const d=[],h=e(e=>{class t extends e{static get properties(){return{opened:{type:Boolean,reflect:!0}}}#e=!1;#t;#o=!1;#n;constructor(){super(),this.opened=!1,this.config={},this.toggle=this.toggle.bind(this),this.open=this.open.bind(this),this.close=this.close.bind(this)}get config(){return this.__config}set config(e){this._overlayCtrl&&this._overlayCtrl.updateConfig(e),this.__config=e,this._overlayCtrl&&this.__syncToOverlayController()}requestUpdate(e,t,o){super.requestUpdate(e,t,o),"opened"===e&&this.opened!==t&&this.dispatchEvent(new CustomEvent("opened-changed",{detail:{opened:this.opened}}))}_defineOverlay({contentNode:e,invokerNode:t,referenceNode:o,backdropNode:n,contentWrapperNode:i}){const r=this._defineOverlayConfig()||{};return new l({contentNode:e,invokerNode:t,referenceNode:o,backdropNode:n,contentWrapperNode:i,...r,...this.config,popperConfig:{...r.popperConfig||{},...this.config?.popperConfig||{},modifiers:[...r.popperConfig?.modifiers||[],...this.config?.popperConfig?.modifiers||[]]}})}_defineOverlayConfig(){return{placementMode:"local"}}updated(e){super.updated(e),e.has("opened")&&this.opened&&!this.#e&&this._setupOverlayCtrl(),e.has("opened")&&this._overlayCtrl&&!this.__blockSyncToOverlayCtrl&&this.__syncToOverlayController()}_setupOpenCloseListeners(){this.__closeEventInContentNodeHandler=e=>{e.stopPropagation(),this._overlayCtrl.hide()},this._overlayContentNode&&this._overlayContentNode.addEventListener("close-overlay",this.__closeEventInContentNodeHandler)}_teardownOpenCloseListeners(){this._overlayContentNode&&this._overlayContentNode.removeEventListener("close-overlay",this.__closeEventInContentNodeHandler)}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{if(!this.isConnected)return;if(this.#e)return;if(this.opened)return void this._setupOverlayCtrl();const e=this._overlayInvokerNode;e&&(this.#n=()=>{this.#o=!0,this._setupOverlayCtrl()},e.addEventListener("click",this.#n))})}async disconnectedCallback(){super.disconnectedCallback(),await this._isPermanentlyDisconnected()&&(this._teardownOverlayCtrl(),this.#e=!1)}static enabledWarnings=super.enabledWarnings?.filter(e=>"change-in-update"!==e)||[];get _overlayReferenceNode(){}get _overlayBackdropNode(){return this.__cachedOverlayBackdropNode||(this.__cachedOverlayBackdropNode=Array.from(this.children).find(e=>"backdrop"===e.slot)),this.__cachedOverlayBackdropNode}get _overlayContentNode(){return this._cachedOverlayContentNode||(this._cachedOverlayContentNode=Array.from(this.children).find(e=>"content"===e.slot)||this.config.contentNode),this._cachedOverlayContentNode}get _overlayContentWrapperNode(){return this.shadowRoot?.querySelector("#overlay-content-node-wrapper")}static _getFocusableInvokerEl(e){if(!e)return null;const t="[tabindex], button, a[href], [role=button]";return e.matches(t)?e:e.querySelector(t)||e}get _overlayInvokerNode(){return this.__invokerNode||(this.__invokerNode=this._getInvokerNode()),this.__invokerNode}_getInvokerNode(){const e=this.constructor,t=Array.from(this.children).find(e=>"invoker"===e.slot);if(t)return e._getFocusableInvokerEl(t);if(this.id){const t=this.getRootNode(),o=t.querySelector?.(`[data-invoker][for="${this.id}"]`);if(o)return e._getFocusableInvokerEl(o)}const{previousElementSibling:o}=this;return o&&o.hasAttribute("data-invoker")?e._getFocusableInvokerEl(o):null}async _setupOverlayCtrl(){if(this.#e)return this.#t;this.#t??=this.#i();try{await this.#t}finally{this.#t=void 0}}async#i(){if(await async function(){return l||({OverlayController:l}=await(import("./OverlayController-b19eb55b.js"))),l}(),!this.isConnected)return;const e=this._overlayInvokerNode,t={contentNode:this._overlayContentNode,contentWrapperNode:this._overlayContentWrapperNode,invokerNode:e&&e instanceof HTMLElement?e:void 0,referenceNode:this._overlayReferenceNode,backdropNode:this._overlayBackdropNode};this._overlayCtrl?this._overlayCtrl.updateConfig(t):this._overlayCtrl=this._defineOverlay(t),this.__syncToOverlayController(),this.__setupSyncFromOverlayController(),this._setupOpenCloseListeners(),this.#e=!0,this.#n&&(this._overlayInvokerNode?.removeEventListener("click",this.#n),this.#n=void 0),this.#o&&(this.#o=!1,this.opened=!0)}_teardownOverlayCtrl(){this.#e=!1,this._overlayCtrl&&(this._teardownOpenCloseListeners(),this.__teardownSyncFromOverlayController(),this._overlayCtrl.teardown())}async _setOpenedWithoutPropertyEffects(e){this.__blockSyncToOverlayCtrl=!0,this.opened=e,await this.updateComplete,this.__blockSyncToOverlayCtrl=!1}__setupSyncFromOverlayController(){this.__onOverlayCtrlShow=()=>{this.opened=!0},this.__onOverlayCtrlHide=()=>{this.opened=!1},this.__onBeforeShow=e=>{const t=new CustomEvent("before-opened",{cancelable:!0});this.dispatchEvent(t),t.defaultPrevented&&(this._setOpenedWithoutPropertyEffects(this._overlayCtrl.isShown),e.preventDefault())},this.__onBeforeHide=e=>{const t=new CustomEvent("before-closed",{cancelable:!0});this.dispatchEvent(t),t.defaultPrevented&&(this._setOpenedWithoutPropertyEffects(this._overlayCtrl.isShown),e.preventDefault())},this._overlayCtrl.addEventListener("show",this.__onOverlayCtrlShow),this._overlayCtrl.addEventListener("hide",this.__onOverlayCtrlHide),this._overlayCtrl.addEventListener("before-show",this.__onBeforeShow),this._overlayCtrl.addEventListener("before-hide",this.__onBeforeHide)}__teardownSyncFromOverlayController(){this._overlayCtrl.removeEventListener("show",this.__onOverlayCtrlShow),this._overlayCtrl.removeEventListener("hide",this.__onOverlayCtrlHide),this._overlayCtrl.removeEventListener("before-show",this.__onBeforeShow),this._overlayCtrl.removeEventListener("before-hide",this.__onBeforeHide)}__syncToOverlayController(){this.opened?this._overlayCtrl.show():this._overlayCtrl.hide()}async toggle(){await this._overlayCtrl.toggle()}async open(){await this._overlayCtrl.show()}async close(){await this._overlayCtrl.hide()}repositionOverlay(){const e=this._overlayCtrl;"local"===e.placementMode&&e._popper&&e._popper.update()}async _isPermanentlyDisconnected(){return await this.updateComplete,!this.isConnected}}for(const e of d)e(t);return t});class c extends(h(t)){static get properties(){return{isAlertDialog:{type:Boolean,attribute:"is-alert-dialog"}}}constructor(){super(),this.isAlertDialog=!1}_defineOverlayConfig(){return{placementMode:"global",viewportConfig:{placement:"center"},hasBackdrop:!0,preventsScroll:!0,trapsKeyboardFocus:!0,hidesOnEsc:!0,handlesAccessibility:!0,visibilityTriggerFunction:({controller:e})=>{function t(){e._hasDisabledInvoker()||e.toggle()}return{init:()=>{e.invokerNode?.addEventListener("click",t)},teardown:()=>{e.invokerNode?.removeEventListener("click",t)}}},isAlertDialog:this.isAlertDialog}}render(){return o`
      <slot name="invoker"></slot>
      <div id="overlay-content-node-wrapper">
        <slot name="content"></slot>
      </div>
    `}}customElements.define("lion-dialog",c);const p=e(e=>class extends(h(e)){static get properties(){return{hasArrow:{type:Boolean,reflect:!0,attribute:"has-arrow"}}}static get styles(){return[...super.styles||[],n`
          :host {
            --tooltip-arrow-width: 12px;
            --tooltip-arrow-height: 8px;
          }

          .arrow svg {
            display: block;
          }

          .arrow {
            position: absolute;
            width: var(--tooltip-arrow-width);
            height: var(--tooltip-arrow-height);
          }

          .arrow__graphic {
            display: block;
          }

          [data-popper-placement^='top'] .arrow {
            bottom: calc(-1 * var(--tooltip-arrow-height));
          }

          [data-popper-placement^='bottom'] .arrow {
            top: calc(-1 * var(--tooltip-arrow-height));
          }

          [data-popper-placement^='bottom'] .arrow__graphic {
            transform: rotate(180deg);
          }

          [data-popper-placement^='left'] .arrow {
            right: calc(
              -1 *
                (
                  var(--tooltip-arrow-height) +
                    (var(--tooltip-arrow-width) - var(--tooltip-arrow-height)) / 2
                )
            );
          }

          [data-popper-placement^='left'] .arrow__graphic {
            transform: rotate(270deg);
          }

          [data-popper-placement^='right'] .arrow {
            left: calc(
              -1 *
                (
                  var(--tooltip-arrow-height) +
                    (var(--tooltip-arrow-width) - var(--tooltip-arrow-height)) / 2
                )
            );
          }

          [data-popper-placement^='right'] .arrow__graphic {
            transform: rotate(90deg);
          }

          :host(:not([has-arrow])) .arrow {
            display: none;
          }
        `]}constructor(){super(),this.hasArrow=!0,this.__setupRepositionCompletePromise()}render(){return o`
        <slot name="invoker"></slot>
        <div id="overlay-content-node-wrapper">
          <slot name="content"></slot>
          ${this._arrowNodeTemplate()}
        </div>
      `}_arrowNodeTemplate(){return o`
        <div class="arrow" aria-hidden="true" data-popper-arrow>${this._arrowTemplate()}</div>
      `}_arrowTemplate(){return o`
        <svg viewBox="0 0 12 8" class="arrow__graphic">
          <path d="M 0,0 h 12 L 6,8 z"></path>
        </svg>
      `}_defineOverlayConfig(){const e=super._defineOverlayConfig()||{};return this.hasArrow?{...e,popperConfig:{...this._getPopperArrowConfig(e.popperConfig)}}:e}_getPopperArrowConfig(e){return{...e||{},placement:"top",modifiers:[{name:"arrow",enabled:!0,options:{padding:8}},{name:"offset",enabled:!0,options:{offset:[0,8]}},...e&&e.modifiers||[]],onFirstUpdate:e=>{this.__syncFromPopperState(e)},afterWrite:e=>{this.__syncFromPopperState(e)}}}__setupRepositionCompletePromise(){this.repositionComplete=new Promise(e=>{this.__repositionCompleteResolver=e})}get _arrowNode(){return this.shadowRoot.querySelector("[data-popper-arrow]")}__syncFromPopperState(e){e&&this._arrowNode&&e.placement!==this._arrowNode.placement&&(this.__repositionCompleteResolver(e.placement),this.__setupRepositionCompletePromise())}});function u({isHoverSupported:e=window.matchMedia("(hover: hover)").matches,longpressDuration:t=500,delayOut:o=300,delayIn:n=0}={}){return{visibilityTriggerFunction:({controller:i})=>{let r,s,a=!1,l=!1,d=!1,h=!1,c=null;function p(){a=!1,l=!1,d=!1,c&&(i.invokerNode?.removeEventListener("click",c,{capture:!0}),c=null)}function u({shouldOpen:e,openTimeout:t=0,closeTimeout:o=0}){var n;clearTimeout(r),r=e&&(!(n=i.invokerNode)||!n.hasAttribute("disabled")&&"true"!==n.getAttribute("aria-disabled"))?setTimeout(()=>i.show(),t):setTimeout(()=>i.hide(),o)}function y(t){const{type:r}=t;if(a="focusout"!==r&&(a||"focusin"===r),l="mouseleave"!==r&&(l||"mouseenter"===r),!e&&"focusin"===r){if(h)return void(h=!1);if(!i.invokerNode?.matches(":focus-visible"))return}u({shouldOpen:a||l,openTimeout:n,closeTimeout:o})}function v(e){e.preventDefault()}function _(e){if(clearTimeout(s),"touch"!==e.pointerType)return;const{type:o}=e;"pointerdown"===o?(d=!1,h=!0,s=setTimeout(()=>{d=!0,c=e=>e.stopImmediatePropagation(),i.invokerNode?.addEventListener("click",c,{once:!0,capture:!0}),u({shouldOpen:!0})},t)):u({shouldOpen:!1,closeTimeout:d?t:0})}return{init:()=>{i.addEventListener("hide",p),i.invokerNode?.addEventListener("focusin",y),i.invokerNode?.addEventListener("focusout",y),e?(i.contentNode?.addEventListener("mouseenter",y),i.contentNode?.addEventListener("mouseleave",y),i.invokerNode?.addEventListener("mouseenter",y),i.invokerNode?.addEventListener("mouseleave",y)):(i.invokerNode?.style.setProperty("-webkit-touch-callout","none"),i.invokerNode?.style.setProperty("user-select","none"),i.invokerNode?.style.setProperty("-webkit-user-select","none"),i.invokerNode?.addEventListener("contextmenu",v),i.invokerNode?.addEventListener("pointerdown",_),i.invokerNode?.addEventListener("pointerup",_),i.invokerNode?.addEventListener("pointerleave",_))},teardown:()=>{i.removeEventListener("hide",p),i.invokerNode?.removeEventListener("focusin",y),i.invokerNode?.removeEventListener("focusout",y),e?(i.contentNode?.removeEventListener("mouseenter",y),i.contentNode?.removeEventListener("mouseleave",y),i.invokerNode?.removeEventListener("mouseenter",y),i.invokerNode?.removeEventListener("mouseleave",y)):(i.invokerNode?.style.removeProperty("-webkit-touch-callout"),i.invokerNode?.style.removeProperty("user-select"),i.invokerNode?.style.removeProperty("-webkit-user-select"),i.invokerNode?.removeEventListener("contextmenu",v),i.invokerNode?.removeEventListener("pointerdown",_),i.invokerNode?.removeEventListener("pointerup",_),i.invokerNode?.removeEventListener("pointerleave",_),c&&(i.invokerNode?.removeEventListener("click",c,{capture:!0}),c=null))}}}}}class y extends(p(h(t))){static get properties(){return{invokerRelation:{type:String,attribute:"invoker-relation"}}}static get styles(){return[...super.styles,n`
        :host {
          display: inline-block;
        }

        :host([hidden]) {
          display: none;
        }

        ::slotted([slot='content']) {
          width: max-content;
        }
      `]}constructor(){super(),this.hasArrow=!1,this.invokerRelation="description"}static enabledWarnings=super.enabledWarnings?.filter(e=>"change-in-update"!==e)||[];_defineOverlayConfig(){const e=super._defineOverlayConfig(),t=(({invokerRelation:e="description",delayIn:t=300,delayOut:o=300}={})=>({placementMode:"local",elementToFocusAfterHide:void 0,hidesOnEsc:!0,handlesAccessibility:!0,isTooltip:!0,invokerRelation:e,popperConfig:{strategy:"absolute"},...u({delayIn:t,delayOut:o})}))({invokerRelation:this.invokerRelation});return{...e,...t,popperConfig:{...e.popperConfig||{},...t.popperConfig||{},modifiers:[...e.popperConfig?.modifiers||[],...t.popperConfig?.modifiers||[]]}}}}customElements.define("lion-tooltip",y);class v extends t{static get styles(){return[n`
        :host {
          display: block;
        }

        :host ::slotted([slot='content']) {
          overflow: hidden;
        }
      `]}static get properties(){return{opened:{type:Boolean,reflect:!0}}}render(){return o`
      <slot name="invoker"></slot>
      <slot name="content"></slot>
    `}constructor(){super(),this.opened=!1,this.toggle=this.toggle.bind(this)}connectedCallback(){super.connectedCallback();const e=i();this._invokerNode&&(this._invokerNode.addEventListener("click",this.toggle),this._invokerNode.setAttribute("aria-expanded",`${this.opened}`),this._invokerNode.setAttribute("aria-controls",`collapsible-content-${e}`)),this._contentNode&&this._contentNode.setAttribute("id",`collapsible-content-${e}`),this.__setDefaultState()}updated(e){super.updated(e),e.has("opened")&&this.__openedChanged()}disconnectedCallback(){super.disconnectedCallback(),this._invokerNode&&this._invokerNode.removeEventListener("click",this.toggle)}show(){this.opened||(this.opened=!0)}hide(){this.opened&&(this.opened=!1)}toggle(){this.opened=!this.opened,this.requestUpdate()}async _showAnimation(e){}async _hideAnimation(e){}get _invokerNode(){return Array.from(this.children).find(e=>"invoker"===e.slot)}get _contentNode(){return Array.from(this.children).find(e=>"content"===e.slot)}get _contentHeight(){return`${this._contentNode?.getBoundingClientRect().height||0}px`}__openedChanged(){this.__updateContentSize(),this._invokerNode&&this._invokerNode.setAttribute("aria-expanded",`${this.opened}`),this.dispatchEvent(new CustomEvent("opened-changed"))}async __updateContentSize(){this._contentNode&&(this.opened?(this._contentNode.style.setProperty("display",""),await this._showAnimation({contentNode:this._contentNode})):(await this._hideAnimation({contentNode:this._contentNode}),this._contentNode.style.setProperty("display","none")))}__setDefaultState(){!this.opened&&this._contentNode&&this._contentNode.style.setProperty("display","none")}}const _=n`
  :host {
    display: block;
    height: 100%;
    --min-width: 72px;
    --max-width: 320px;
    --min-height: auto;
    --max-height: fit-content;
    --start-width: var(--min-width);
    --start-height: 100%;
    --transition-property: width;
  }

  :host([position='top']) {
    width: 100%;
    --min-width: 0px;
    --max-width: none;
    --min-height: 50px;
    --max-height: 200px;
    --start-width: 100%;
    --start-height: var(--min-height);
    --transition-property: height;
  }

  .container {
    display: flex;
    flex-direction: column;
    width: var(--start-width);
    height: var(--start-height);
    min-width: var(--min-width);
    max-width: var(--max-width);
    min-height: var(--min-height);
    max-height: var(--max-height);
    overflow: hidden;
    box-sizing: border-box;
    transition: var(--transition-property) 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .headline-container {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
  }

  :host([position='right']) .headline-container {
    flex-direction: row-reverse;
  }

  .content-container {
    overflow: hidden;
    flex-grow: 1;
  }

  ::slotted([slot='content']) {
    width: var(--max-width);
  }
`,m="transitionend",f="transitionstart";customElements.define("lion-drawer",class extends v{static get properties(){return{transitioning:{type:Boolean,reflect:!0},opened:{type:Boolean,reflect:!0},position:{type:String,reflect:!0}}}__toggle;constructor(){super(),this.__toggle=()=>{this.opened=!this.opened}}connectedCallback(){super.connectedCallback(),this.hasAttribute("position")||(this.position="left"),this._contentNode&&this._contentNode.style.setProperty("display",""),this.__setBoundaries()}updated(e){super.updated(e),e.has("opened")&&this._openedChanged()}static get styles(){return[_]}__setBoundaries(){const e=this.shadowRoot?.host;"top"===this.position?(this.minHeight=e?getComputedStyle(e).getPropertyValue("--min-height"):"0px",this.maxHeight=e?getComputedStyle(e).getPropertyValue("--max-height"):"0px",this.minWidth="0px",this.maxWidth="none"):(this.minWidth=e?getComputedStyle(e).getPropertyValue("--min-width"):"0px",this.maxWidth=e?getComputedStyle(e).getPropertyValue("--max-width"):"0px",this.minHeight="auto",this.maxHeight="fit-content"),setTimeout(()=>{const e="top"===this.position?"width":"height";this.__contentNode&&this.__contentNode.style.setProperty(e,"")})}set position(e){const t=this.position;this._position=e,this.setAttribute("position",e),this.__setBoundaries(),this.requestUpdate("position",t)}get position(){return this._position??"left"}async _showAnimation({contentNode:e}){const t="top"===this.position?this.minHeight:this.minWidth,o="top"===this.position?this.maxHeight:this.maxWidth,n="top"===this.position?"height":"width";e.style.setProperty(n,t),await new Promise(e=>requestAnimationFrame(()=>e(!0))),e.style.setProperty(n,o),await this._waitForTransition({contentNode:e})}async _hideAnimation({contentNode:e}){if(("left"===this.position||"right"===this.position)&&this._contentWidth===this.minWidth||"top"===this.position&&this._contentHeight===this.minHeight)return;const t="top"===this.position?this.minHeight:this.minWidth,o="top"===this.position?"height":"width";e.style.setProperty(o,t),await this._waitForTransition({contentNode:e})}_waitForTransition({contentNode:e}){return new Promise(t=>{const o=()=>{e.removeEventListener(f,o),this.transitioning=!0};e.addEventListener(f,o);const n=()=>{e.removeEventListener(m,n),this.transitioning=!1,t()};e.addEventListener(m,n)})}get __contentNode(){return this.shadowRoot?.querySelector(".container")}get _contentWidth(){return`${this.__contentNode?.getBoundingClientRect().width||0}px`}get _contentHeight(){return`${this.__contentNode?.getBoundingClientRect().height||0}px`}_openedChanged(){this._updateContentSize(),this._invokerNode&&this._invokerNode.setAttribute("aria-expanded",`${this.opened}`),this.dispatchEvent(new CustomEvent("opened-changed"))}async _updateContentSize(){this.__contentNode&&(this.opened?await this._showAnimation({contentNode:this.__contentNode}):await this._hideAnimation({contentNode:this.__contentNode}))}render(){return o`
      <div class="container">
        <div class="headline-container">
          <slot name="invoker"></slot>
          <slot name="headline"></slot>
        </div>
        <div class="content-container">
          <slot name="content"></slot>
        </div>
      </div>
    `}});const g=n`
  body > *[inert] {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    pointer-events: none;
  }

  body.overlays-scroll-lock {
    overflow: hidden;
  }

  body.overlays-scroll-lock-ios-fix {
    position: fixed;
    top: var(--scroll-y-compensation, none); /* This variable is set in OverlaysManager */
    width: 100%;
  }

  html.overlays-scroll-lock-ios-fix {
    height: 100vh;
  }
`;class b{static __globalStyleNode=void 0;static __createGlobalStyleNode(){const e=document.createElement("style");return e.setAttribute("data-overlays",""),e.textContent=g.cssText,document.head.appendChild(e),e}get list(){return this.__list}get shownList(){return this.__shownList}__list;__shownList;_siblingsInert;__blockingMap;__bodySizeVars;constructor(){this.__list=[],this.__shownList=[],this._siblingsInert=!1,this.__blockingMap=new WeakMap,this.__bodySizeVars={preventScrollCount:0,clientWidth:void 0,clientHeight:void 0,marginRightInline:void 0,marginBottomInline:void 0,marginRight:void 0,marginBottom:void 0},this.__forTesting={bodySizeVars:this.__bodySizeVars},b.__globalStyleNode||(b.__globalStyleNode=b.__createGlobalStyleNode())}add(e){if(this.list.find(t=>e===t))throw new Error("controller instance is already added");return this.list.push(e),e}remove(e){if(!this.list.find(t=>e===t))throw new Error("could not find controller to remove");this.__list=this.list.filter(t=>t!==e),this.__shownList=this.shownList.filter(t=>t!==e)}show(e){this.list.find(t=>e===t)&&this.hide(e),this.__shownList.unshift(e),Array.from(this.__shownList).reverse().forEach((e,t)=>{e.elevation=t+1})}hide(e){if(!this.list.find(t=>e===t))throw new Error("could not find controller to hide");this.__shownList=this.shownList.filter(t=>t!==e)}teardown(){this.list.forEach(e=>{e.teardown()}),this.__list=[],this.__shownList=[],this._siblingsInert=!1,this.__bodySizeVars.preventScrollCount=0,this.__bodySizeVars.clientWidth=void 0,this.__bodySizeVars.clientHeight=void 0,this.__bodySizeVars.marginRightInline=void 0,this.__bodySizeVars.marginBottomInline=void 0,this.__bodySizeVars.marginRight=void 0,this.__bodySizeVars.marginBottom=void 0,b.__globalStyleNode&&(document.head.removeChild(b.__globalStyleNode),b.__globalStyleNode=void 0)}get siblingsInert(){return this._siblingsInert}requestToKeepBodySize({phase:e}){switch(e){case"before-show":0===this.__bodySizeVars.preventScrollCount&&(this.__bodySizeVars.clientWidth=document.body.clientWidth,this.__bodySizeVars.clientHeight=document.body.clientHeight,this.__bodySizeVars.marginRightInline=document.body.style.marginRight,this.__bodySizeVars.marginBottomInline=document.body.style.marginBottom),this.__bodySizeVars.preventScrollCount+=1;break;case"show":if(1===this.__bodySizeVars.preventScrollCount){if(window.getComputedStyle){const e=window.getComputedStyle(document.body);this.__bodySizeVars.marginRight=parseInt(e.getPropertyValue("margin-right"),10),this.__bodySizeVars.marginBottom=parseInt(e.getPropertyValue("margin-bottom"),10)}else this.__bodySizeVars.marginRight=0,this.__bodySizeVars.marginBottom=0;const e=document.body.clientWidth-this.__bodySizeVars.clientWidth,t=document.body.clientHeight-this.__bodySizeVars.clientHeight,o=this.__bodySizeVars.marginRight+e,n=this.__bodySizeVars.marginBottom+t;window.CSS?.number&&document.body.attributeStyleMap?.set?(document.body.attributeStyleMap.set("margin-right",CSS.px(o)),document.body.attributeStyleMap.set("margin-bottom",CSS.px(n))):(document.body.style.marginRight=`${o}px`,document.body.style.marginBottom=`${n}px`)}break;case"hide":case"teardown":this.__bodySizeVars.preventScrollCount>0&&(this.__bodySizeVars.preventScrollCount-=1,0===this.__bodySizeVars.preventScrollCount&&(document.body.style.marginRight=this.__bodySizeVars.marginRightInline||"",document.body.style.marginBottom=this.__bodySizeVars.marginBottomInline||""))}}requestToPreventScroll(){const{isIOS:e,isMacSafari:t}=r;document.body.classList.add("overlays-scroll-lock"),(e||t)&&(document.body.style.setProperty("--scroll-y-compensation",`-${window.scrollY}px`),document.body.classList.add("overlays-scroll-lock-ios-fix")),e&&document.documentElement.classList.add("overlays-scroll-lock-ios-fix")}requestToEnableScroll(e){if((e?this.shownList.filter(t=>t!==e):this.shownList).some(e=>!0===e.preventsScroll))return;const{isIOS:t,isMacSafari:o}=r;document.body.classList.remove("overlays-scroll-lock"),(t||o)&&(document.body.classList.remove("overlays-scroll-lock-ios-fix"),window.scrollTo({top:-1*parseInt(document.body.style.getPropertyValue("--scroll-y-compensation")||"0",10),behavior:"instant"}),document.body.style.removeProperty("--scroll-y-compensation")),t&&document.documentElement.classList.remove("overlays-scroll-lock-ios-fix")}requestToShowOnly(e){const t=this.shownList.filter(t=>t!==e);t.forEach(e=>e.hide()),this.__blockingMap.set(e,t)}retractRequestToShowOnly(e){if(this.__blockingMap.has(e)){this.__blockingMap.get(e).forEach(e=>e.show())}}}const w=s(function(){if(!a.has("@lion/ui::overlays::0.x")){const e=new b;a.set("@lion/ui::overlays::0.x",e)}return a.get("@lion/ui::overlays::0.x")});function C(e,t,o={}){function n(e){return"getAttribute"in e}function i(e){if(!n(e))return null;const t=e.getAttribute("slot");let i=null;if(t){const n=o[t];n&&(i=n.filter(t=>t?.element===e)[0]||null)}return i}const r=i(e);if(r)return r.deepContains;function s(t){if(!n(e))return;const i=e.getAttribute("slot");i&&(o[i]=o[i]||[],o[i].push({element:e,deepContains:t}))}let a=e.contains(t);if(a)return s(!0),!0;function l(e){return function(e){return"SLOT"===e.tagName}(e)?e.assignedElements():[]}function d(e){return e.nodeType===Node.DOCUMENT_FRAGMENT_NODE}function h(e){let i=!1;for(let r=0;r<e.length;r+=1){const s=e[r];if(s&&(n(s)||d(s))&&C(s,t,o)){i=!0;break}}return i}return e instanceof HTMLElement&&e.shadowRoot&&(a=C(e.shadowRoot,t,o),a)?(s(!0),!0):(function e(t){for(let o=0;o<t.children.length;o+=1){const n=t.children[o],r=i(n);if(r){a=r.deepContains||a;break}const s=l(n);if(h([n.shadowRoot,...s])){a=!0;break}n.children.length>0&&e(n)}}(e),s(a),a)}const k=n`
  .overlays {
    position: fixed;
    z-index: 200;
  }

  .overlays__overlay-container {
    display: flex;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .overlays__overlay-container::backdrop {
    display: none;
  }

  .overlays__overlay-container--top-left {
    justify-content: flex-start;
    align-items: flex-start;
  }

  .overlays__overlay-container--top {
    justify-content: center;
    align-items: flex-start;
  }

  .overlays__overlay-container--top-right {
    justify-content: flex-end;
    align-items: flex-start;
  }

  .overlays__overlay-container--right {
    justify-content: flex-end;
    align-items: center;
  }

  .overlays__overlay-container--bottom-left {
    justify-content: flex-start;
    align-items: flex-end;
  }

  .overlays__overlay-container--bottom {
    justify-content: center;
    align-items: flex-end;
  }

  .overlays__overlay-container--bottom-right {
    justify-content: flex-end;
    align-items: flex-end;
  }

  .overlays__overlay-container--left {
    justify-content: flex-start;
    align-items: center;
  }

  .overlays__overlay-container--center {
    justify-content: center;
    align-items: center;
  }

  .overlays__overlay--bottom-sheet {
    width: 100%;
  }

  ::slotted(.overlays__overlay),
  .overlays__overlay {
    pointer-events: auto;
  }

  .overlays__backdrop {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    /*
     * Both overridable from outside the shadow root: a custom property crosses the boundary, so a consumer can
     * give its own backdrop a different colour or a frosted look without touching this file again. Unset by
     * default, so nothing changes for an existing consumer.
     */
    background-color: var(--overlay-backdrop-color, #333333);
    backdrop-filter: var(--overlay-backdrop-filter, none);
    display: none;
  }

  .overlays__backdrop--visible {
    display: block;
  }

  .overlays__backdrop--animation-in {
    animation: overlays-backdrop-fade-in 300ms;
    opacity: 0.3;
  }

  .overlays__backdrop--animation-out {
    animation: overlays-backdrop-fade-out 300ms;
    opacity: 0;
  }

  @keyframes overlays-backdrop-fade-in {
    from {
      opacity: 0;
    }
  }

  @keyframes overlays-backdrop-fade-out {
    from {
      opacity: 0.3;
    }
  }

  @media screen and (prefers-reduced-motion: reduce) {
    .overlays__backdrop--animation-in {
      animation: overlays-backdrop-fade-in 1ms;
    }

    .overlays__backdrop--animation-out {
      animation: overlays-backdrop-fade-out 1ms;
    }
  }

  dialog[data-overlay-outer-wrapper] {
    background-image: none;
    border-style: none;
    padding: 0px;
  }

  /** 
   * We don't want to use pseudo el ::backdrop.  
   * We have our own, that creates more flexibility wrt scrolling etc.
   */
  dialog[data-overlay-outer-wrapper]::backdrop {
    display: none;
  }
`,S={supportsAdoptingStyleSheets:window.ShadowRoot&&(void 0===window.ShadyCSS||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,adoptStyle:void 0,adoptStyles:void 0},N=new WeakMap;function x(e,t,{teardown:o=!1}={}){const n=e===document?document.body:e,i=t.cssText||(r=t,Array.from(r.cssRules).map(e=>e.cssText).join(""));var r;if(o){const e=Array.from(n.querySelectorAll("style"));for(const t of e)if(t.textContent===i){t.remove();break}}else{const e=document.createElement("style"),t=window.litNonce;void 0!==t&&e.setAttribute("nonce",t),e.textContent=i,n.appendChild(e)}}S.adoptStyle=function(e,t,{teardown:o=!1}={}){const{haltFurtherExecution:n}=function(e,t,{teardown:o=!1}={}){let n=!1;e&&!N.has(e)&&N.set(e,[]);const i=N.get(e)??[],r=i.find(e=>t===e);return r&&o?i.splice(i.indexOf(t),1):r||o?(r&&!o||!r&&o)&&(n=!0):i.push(t),{haltFurtherExecution:n}}(e,t,{teardown:o});if(n)return;if(!S.supportsAdoptingStyleSheets||r.isIOS)return void x(e,t,{teardown:o});const i=t instanceof CSSStyleSheet?t:t.styleSheet;if(!i)throw new Error("Please provide a CSSResultOrNative style");o?e.adoptedStyleSheets.includes(i)&&(e.adoptedStyleSheets=e.adoptedStyleSheets.filter(e=>e!==i)):e.adoptedStyleSheets=[...e.adoptedStyleSheets||[],i]},S.adoptStyles=function(e,t,{teardown:o=!1}={}){for(const n of t)S.adoptStyle(e,n,{teardown:o})};const E=({visibility:e,display:t})=>"hidden"!==e&&"none"!==t;function O(e,t){const o=Math.max(e.tabIndex,0),n=Math.max(t.tabIndex,0);return 0===o||0===n?n>o:o>n}function L(e){const t=e.length;if(t<2)return e;const o=Math.ceil(t/2);return function(e,t){const o=[];for(;e.length>0&&t.length>0;)O(e[0],t[0])?o.push(t.shift()):o.push(e.shift());return[...o,...e,...t]}(L(e.slice(0,o)),L(e.slice(o)))}const P="matches"in Element.prototype?"matches":"msMatchesSelector";function A(e,t){return e[P](t)}function T(e){return function(e){return A(e,"input, select, textarea, button, object")?A(e,":not([disabled])"):A(e,"a[href], area[href], iframe, [tabindex], [contentEditable]")}(e)?Number(e.getAttribute("tabindex")||0):-1}function R(e){return e.nodeType===Node.ELEMENT_NODE&&("slot"===e.localName||function(e){if(!e)return!1;if(!e.isConnected)return!1;if(!E(e.style))return!1;const t=window.getComputedStyle(e);return!(!E(t)||!(({display:e})=>"contents"===e)(t)&&!(e.offsetWidth||e.offsetHeight||e.getClientRects().length))}(e))}function z(e,t){if(!R(e))return!1;const o=e,n=T(o);let i=n>0;n>=0&&t.push(o);const r=function(e){if("slot"===e.localName)return e.assignedNodes({flatten:!0});const{children:t}=e.shadowRoot||e;return t||[]}(o);for(let e=0;e<r.length;e+=1)i=z(r[e],t)||i;return i}function B(e){const t=[];return z(e,t)?L(t):t}function I(e,t){if("object"!=typeof e||"object"!=typeof t||null===e||null===t)return"function"==typeof e&&"function"==typeof t?e.toString()===t.toString():e===t;if(e instanceof Node&&t instanceof Node)return e===t;const o=Object.keys(e),n=Object.keys(t);return o.length===n.length&&o.every(o=>Object.prototype.hasOwnProperty.call(t,o)&&I(e[o],t[o]))}export{S as _,k as a,C as d,B as g,I as i,w as o};
