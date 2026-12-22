import{_ as L}from"./preload-helper.2Gwnw0wx.js";import{s as g}from"./index.BNCfcFQh.js";import{i as x}from"./lit-element.BOikny4r.js";import{b as v}from"./browserDetection.ByTPg35z.js";import{l as W}from"./lazifyInstantiation.CgYLRMC3.js";const z=x`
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
`;class u{static __globalStyleNode=void 0;static __createGlobalStyleNode(){const e=document.createElement("style");return e.setAttribute("data-overlays",""),e.textContent=z.cssText,document.head.appendChild(e),e}get list(){return this.__list}get shownList(){return this.__shownList}__list;__shownList;_siblingsInert;__blockingMap;__bodySizeVars;constructor(){this.__list=[],this.__shownList=[],this._siblingsInert=!1,this.__blockingMap=new WeakMap,this.__bodySizeVars={preventScrollCount:0,clientWidth:void 0,clientHeight:void 0,marginRightInline:void 0,marginBottomInline:void 0,marginRight:void 0,marginBottom:void 0},this.__forTesting={bodySizeVars:this.__bodySizeVars},u.__globalStyleNode||(u.__globalStyleNode=u.__createGlobalStyleNode())}add(e){if(this.list.find(t=>e===t))throw new Error("controller instance is already added");return this.list.push(e),e}remove(e){if(!this.list.find(t=>e===t))throw new Error("could not find controller to remove");this.__list=this.list.filter(t=>t!==e),this.__shownList=this.shownList.filter(t=>t!==e)}show(e){this.list.find(t=>e===t)&&this.hide(e),this.__shownList.unshift(e),Array.from(this.__shownList).reverse().forEach((t,o)=>{t.elevation=o+1})}hide(e){if(!this.list.find(t=>e===t))throw new Error("could not find controller to hide");this.__shownList=this.shownList.filter(t=>t!==e)}teardown(){this.list.forEach(e=>{e.teardown()}),this.__list=[],this.__shownList=[],this._siblingsInert=!1,this.__bodySizeVars.preventScrollCount=0,this.__bodySizeVars.clientWidth=void 0,this.__bodySizeVars.clientHeight=void 0,this.__bodySizeVars.marginRightInline=void 0,this.__bodySizeVars.marginBottomInline=void 0,this.__bodySizeVars.marginRight=void 0,this.__bodySizeVars.marginBottom=void 0,u.__globalStyleNode&&(document.head.removeChild(u.__globalStyleNode),u.__globalStyleNode=void 0)}get siblingsInert(){return this._siblingsInert}requestToKeepBodySize({phase:e}){switch(e){case"before-show":this.__bodySizeVars.preventScrollCount===0&&(this.__bodySizeVars.clientWidth=document.body.clientWidth,this.__bodySizeVars.clientHeight=document.body.clientHeight,this.__bodySizeVars.marginRightInline=document.body.style.marginRight,this.__bodySizeVars.marginBottomInline=document.body.style.marginBottom),this.__bodySizeVars.preventScrollCount+=1;break;case"show":{if(this.__bodySizeVars.preventScrollCount===1){if(window.getComputedStyle){const r=window.getComputedStyle(document.body);this.__bodySizeVars.marginRight=parseInt(r.getPropertyValue("margin-right"),10),this.__bodySizeVars.marginBottom=parseInt(r.getPropertyValue("margin-bottom"),10)}else this.__bodySizeVars.marginRight=0,this.__bodySizeVars.marginBottom=0;const t=document.body.clientWidth-this.__bodySizeVars.clientWidth,o=document.body.clientHeight-this.__bodySizeVars.clientHeight,n=this.__bodySizeVars.marginRight+t,s=this.__bodySizeVars.marginBottom+o;window.CSS?.number&&document.body.attributeStyleMap?.set?(document.body.attributeStyleMap.set("margin-right",CSS.px(n)),document.body.attributeStyleMap.set("margin-bottom",CSS.px(s))):(document.body.style.marginRight=`${n}px`,document.body.style.marginBottom=`${s}px`)}break}case"hide":case"teardown":this.__bodySizeVars.preventScrollCount>0&&(this.__bodySizeVars.preventScrollCount-=1,this.__bodySizeVars.preventScrollCount===0&&(document.body.style.marginRight=this.__bodySizeVars.marginRightInline||"",document.body.style.marginBottom=this.__bodySizeVars.marginBottomInline||""));break}}requestToPreventScroll(){const{isIOS:e,isMacSafari:t}=v;document.body.classList.add("overlays-scroll-lock"),(e||t)&&(document.body.style.setProperty("--scroll-y-compensation",`-${window.scrollY}px`),document.body.classList.add("overlays-scroll-lock-ios-fix")),e&&document.documentElement.classList.add("overlays-scroll-lock-ios-fix")}requestToEnableScroll(e){if((e?this.shownList.filter(r=>r!==e):this.shownList).some(r=>r.preventsScroll===!0))return;const{isIOS:n,isMacSafari:s}=v;document.body.classList.remove("overlays-scroll-lock"),(n||s)&&(document.body.classList.remove("overlays-scroll-lock-ios-fix"),window.scrollTo({top:parseInt(document.body.style.getPropertyValue("--scroll-y-compensation")||"0",10)*-1,behavior:"instant"}),document.body.style.removeProperty("--scroll-y-compensation")),n&&document.documentElement.classList.remove("overlays-scroll-lock-ios-fix")}requestToShowOnly(e){const t=this.shownList.filter(o=>o!==e);t.forEach(o=>o.hide()),this.__blockingMap.set(e,t)}retractRequestToShowOnly(e){this.__blockingMap.has(e)&&this.__blockingMap.get(e).forEach(o=>o.show())}}function D(){if(!g.has("@lion/ui::overlays::0.x")){const i=new u;g.set("@lion/ui::overlays::0.x",i)}return g.get("@lion/ui::overlays::0.x")}const F=W(D);function _(i,e,t={}){function o(a){return"getAttribute"in a}function n(a){if(!o(a))return null;const l=a.getAttribute("slot");let c=null;if(l){const h=t[l];h&&(c=h.filter(y=>y?.element===a)[0]||null)}return c}const s=n(i);if(s)return s.deepContains;function r(a){if(!o(i))return;const l=i.getAttribute("slot");l&&(t[l]=t[l]||[],t[l].push({element:i,deepContains:a}))}let d=i.contains(e);if(d)return r(!0),!0;function S(a){return a.tagName==="SLOT"}function M(a){return S(a)?a.assignedElements():[]}function H(a){return a.nodeType===Node.DOCUMENT_FRAGMENT_NODE}function B(a){let l=!1;for(let c=0;c<a.length;c+=1){const h=a[c];if(h&&(o(h)||H(h))&&_(h,e,t)){l=!0;break}}return l}function N(a){for(let l=0;l<a.children.length;l+=1){const c=a.children[l],h=n(c);if(h){d=h.deepContains||d;break}const y=M(c),I=[c.shadowRoot,...y];if(B(I)){d=!0;break}c.children.length>0&&N(c)}}return i instanceof HTMLElement&&i.shadowRoot&&(d=_(i.shadowRoot,e,t),d)?(r(!0),!0):(N(i),r(d),d)}const k=x`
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
`,f={supportsAdoptingStyleSheets:window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,adoptStyle:void 0,adoptStyles:void 0},m=new WeakMap;function R(i){return Array.from(i.cssRules).map(e=>e.cssText).join("")}function V(i,e,{teardown:t=!1}={}){const o=i===document?document.body:i,n=e.cssText||R(e);if(t){const s=Array.from(o.querySelectorAll("style"));for(const r of s)if(r.textContent===n){r.remove();break}}else{const s=document.createElement("style"),r=window.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=n,o.appendChild(s)}}function P(i,e,{teardown:t=!1}={}){let o=!1;i&&!m.has(i)&&m.set(i,[]);const n=m.get(i)??[],s=n.find(r=>e===r);return s&&t?n.splice(n.indexOf(e),1):!s&&!t?n.push(e):(s&&!t||!s&&t)&&(o=!0),{haltFurtherExecution:o}}function K(i,e,{teardown:t=!1}={}){const{haltFurtherExecution:o}=P(i,e,{teardown:t});if(o)return;if(!f.supportsAdoptingStyleSheets||v.isIOS){V(i,e,{teardown:t});return}const n=e instanceof CSSStyleSheet?e:e.styleSheet;if(!n)throw new Error("Please provide a CSSResultOrNative style");t?i.adoptedStyleSheets.includes(n)&&(i.adoptedStyleSheets=i.adoptedStyleSheets.filter(s=>s!==n)):i.adoptedStyleSheets=[...i.adoptedStyleSheets||[],n]}function j(i,e,{teardown:t=!1}={}){for(const o of e)f.adoptStyle(i,o,{teardown:t})}f.adoptStyle=K;f.adoptStyles=j;const E=({visibility:i,display:e})=>i!=="hidden"&&e!=="none",q=({display:i})=>i==="contents";function U(i){if(!i||!i.isConnected||!E(i.style))return!1;const e=window.getComputedStyle(i);return E(e)?q(e)?!0:!!(i.offsetWidth||i.offsetHeight||i.getClientRects().length):!1}function $(i,e){const t=Math.max(i.tabIndex,0),o=Math.max(e.tabIndex,0);return t===0||o===0?o>t:t>o}function G(i,e){const t=[];for(;i.length>0&&e.length>0;)$(i[0],e[0])?t.push(e.shift()):t.push(i.shift());return[...t,...i,...e]}function w(i){const e=i.length;if(e<2)return i;const t=Math.ceil(e/2),o=w(i.slice(0,t)),n=w(i.slice(t));return G(o,n)}const Y="matches"in Element.prototype?"matches":"msMatchesSelector";function b(i,e){return i[Y](e)}function Z(i){return b(i,"input, select, textarea, button, object")?b(i,":not([disabled])"):b(i,"a[href], area[href], iframe, [tabindex], [contentEditable]")}function J(i){return Z(i)?Number(i.getAttribute("tabindex")||0):-1}function Q(i){if(i.localName==="slot")return i.assignedNodes({flatten:!0});const{children:e}=i.shadowRoot||i;return e||[]}function X(i){return i.nodeType!==Node.ELEMENT_NODE?!1:i.localName==="slot"?!0:U(i)}function A(i,e){if(!X(i))return!1;const t=i,o=J(t);let n=o>0;o>=0&&e.push(t);const s=Q(t);for(let r=0;r<s.length;r+=1)n=A(s[r],e)||n;return n}function ee(i){const e=[];return A(i,e)?w(e):e}function T(i,e){if(typeof i!="object"||typeof e!="object"||i===null||e===null)return typeof i=="function"&&typeof e=="function"?i.toString()===e.toString():i===e;if(i instanceof Node&&e instanceof Node)return i===e;const t=Object.keys(i),o=Object.keys(e);return t.length!==o.length?!1:t.every(n=>Object.prototype.hasOwnProperty.call(e,n)&&T(i[n],e[n]))}function te({wrappingDialogNodeL1:i,contentWrapperNodeL2:e,contentNodeL3:t}){const o=!!e.parentNode,n=!!t.parentNode;if(!o&&!n)throw new Error("[OverlayController] Could not find a render target, makes sure contentNode has a parent element (or contentWrapperNode is connected)");let s;const r=document.createComment("overlay-insertion-marker"),d=t.assignedSlot||t;return o?(s=e.parentElement||e.getRootNode(),s.insertBefore(r,e),i.appendChild(e)):(s=d.parentElement||d.getRootNode(),s.insertBefore(r,d),i.appendChild(e),e.appendChild(d)),s.insertBefore(i,r),function(){o?s?.insertBefore(e,r):(s?.insertBefore(d,r),s.contains(e)&&e.remove()),s?.removeChild(r),s.contains(i)&&s?.removeChild(i)}}async function ie(){return L(()=>import("./popper.GjkZf1mr.js"),[])}const C=new WeakMap;function O(i,e){return i&&i!==document&&i!==window&&i.closest(e)||O(i.getRootNode().host,e)}class p extends EventTarget{static popperModule=void 0;#e=!1;__sharedConfig;__activeElementRightBeforeHide;_defaultConfig;_contentId;__originalAttrs;__hasActiveBackdrop;__escKeyHandlerCalled;__prevConfig=void 0;__elementToFocusAfterHide=void 0;constructor(e={},t=F){super(),this.manager=t,this.__sharedConfig=e,this.__activeElementRightBeforeHide=null,this.config={},this._defaultConfig={placementMode:void 0,contentNode:e.contentNode,contentWrapperNode:e.contentWrapperNode,invokerNode:e.invokerNode,backdropNode:e.backdropNode,referenceNode:void 0,elementToFocusAfterHide:e.invokerNode,inheritsReferenceWidth:"none",hasBackdrop:!1,isBlocking:!1,preventsScroll:!1,trapsKeyboardFocus:!1,hidesOnEsc:!1,hidesOnOutsideEsc:!1,hidesOnOutsideClick:!1,isTooltip:!1,isAlertDialog:!1,invokerRelation:"description",visibilityTriggerFunction:void 0,handlesAccessibility:!1,popperConfig:{placement:"top",strategy:"fixed",modifiers:[{name:"preventOverflow",enabled:!0,options:{boundariesElement:"viewport",padding:8}},{name:"flip",options:{boundariesElement:"viewport",padding:16}},{name:"offset",enabled:!0,options:{offset:[0,8]}},{name:"arrow",enabled:!1}]},viewportConfig:{placement:"center"},zIndex:9999,isActivated:!0,elementToFocusOnShow:!1,hideVisually:!1,requireConnectedNodes:!0,syncChildrenCloseState:!1},this._contentId=`overlay-content--${Math.random().toString(36).slice(2,10)}`,this.__originalAttrs=new Map,this.__escKeyHandler=this.__escKeyHandler.bind(this),this.updateConfig(e),this.__hasActiveBackdrop=!0,this.__cancelHandler=this.__cancelHandler.bind(this),this.__escKeyHandlerCalled=!1}__hasSetup=!1;get invoker(){return this.invokerNode}get content(){return this.__wrappingDialogNode||this.contentNode}get placementMode(){return this.config?.placementMode}get invokerNode(){return this.config?.invokerNode}get referenceNode(){return this.config?.referenceNode}get contentNode(){return this.config?.contentNode}get contentWrapperNode(){return this.__contentWrapperNode||this.config?.contentWrapperNode}get backdropNode(){return this.__backdropNode||this.config?.backdropNode}get elementToFocusAfterHide(){return this.__elementToFocusAfterHide||this.config?.elementToFocusAfterHide}get hasBackdrop(){return!!this.backdropNode||this.config?.hasBackdrop}get isBlocking(){return this.config?.isBlocking}get preventsScroll(){return this.config?.preventsScroll}get trapsKeyboardFocus(){return this.config?.trapsKeyboardFocus}get hidesOnEsc(){return this.config?.hidesOnEsc}get hidesOnOutsideClick(){return this.config?.hidesOnOutsideClick}get hidesOnOutsideEsc(){return this.config?.hidesOnOutsideEsc}get inheritsReferenceWidth(){return this.config?.inheritsReferenceWidth}get handlesAccessibility(){return this.config?.handlesAccessibility}get isTooltip(){return this.config?.isTooltip}get isAlertDialog(){return this.config?.isAlertDialog}get invokerRelation(){return this.config?.invokerRelation}get popperConfig(){return this.config?.popperConfig}get viewportConfig(){return this.config?.viewportConfig}get visibilityTriggerFunction(){return this.config?.visibilityTriggerFunction}get _referenceNode(){return this.referenceNode||this.invokerNode}set elevation(e){this.__wrappingDialogNode.style.zIndex=`${this.config.zIndex+e}`}get elevation(){return Number(this.contentWrapperNode?.style.zIndex)}updateConfig(e){const t=this.config,o={...this._defaultConfig,...this.__sharedConfig,...e,popperConfig:{...this._defaultConfig.popperConfig||{},...this.__sharedConfig.popperConfig||{},...e.popperConfig||{},modifiers:[...this._defaultConfig.popperConfig?.modifiers||[],...this.__sharedConfig.popperConfig?.modifiers||[],...e.popperConfig?.modifiers||[]]}};(!this.__hasSetup||!T(t,o))&&(this.teardown(),this.config=o,this.__validateConfiguration(this.config),this._init(),this.#t()||this.manager.add(this))}#t(){return!!this.manager.list.find(e=>this===e)}__validateConfiguration(e){if(!e.placementMode)throw new Error('[OverlayController] You need to provide a .placementMode ("global"|"local")');if(!["global","local","custom"].includes(e.placementMode))throw new Error(`[OverlayController] "${e.placementMode}" is not a valid .placementMode, use ("global"|"local")`);if(!e.contentNode)throw new Error("[OverlayController] You need to provide a .contentNode");if(e.isTooltip&&!e.handlesAccessibility)throw new Error("[OverlayController] .isTooltip only takes effect when .handlesAccessibility is enabled")}_init(){this.config.isActivated&&(this.__initContentDomStructure(),this.__initVisibility(),this.contentWrapperNode!==this.contentNode&&(this.contentWrapperNode.removeAttribute("style"),this.contentWrapperNode.removeAttribute("class")),this.placementMode==="local"&&(p.popperModule||(p.popperModule=ie())),this.__handleOverlayStyles({phase:"init"}),this._handleFeatures({phase:"init"}),this.__elementToFocusAfterHide=void 0,this.contentNode.dataset.content="",this.contentNode.addEventListener("click",this.#o),this.__hasSetup=!0)}#o=e=>{e.target.hasAttribute("data-close")&&O(e.target,"[data-content]")===this.contentNode&&this.hide()};__handleOverlayStyles({phase:e}){const t=this.contentWrapperNode?.getRootNode();e==="init"?f.adoptStyle(t,k):e==="teardown"&&f.adoptStyle(t,k,{teardown:!0})}__initContentDomStructure(){if(this.placementMode!=="custom"){const e=document.createElement("dialog");e.setAttribute("role","none"),e.setAttribute("data-overlay-outer-wrapper",""),e.style.cssText=`display:none; z-index: ${this.config.zIndex}; padding: 0;`,this.config.placementMode==="custom"&&(e.style.cssText+="position: static;"),this.__wrappingDialogNode=e,this.config?.contentWrapperNode||(this.__contentWrapperNode=document.createElement("div")),this.contentWrapperNode.setAttribute("data-id","content-wrapper"),this.contentWrapperNode.style.transform="translateZ(0px)",this.__rearrangeNodesCleanup=te({wrappingDialogNodeL1:e,contentWrapperNodeL2:this.contentWrapperNode,contentNodeL3:this.contentNode}),e.open=!0,this.isTooltip&&e.setAttribute("tabindex","-1"),this.contentWrapperNode.style.zIndex="1",getComputedStyle(this.contentNode).position==="absolute"&&(this.contentNode.style.position="static"),HTMLDialogElement&&"closedBy"in HTMLDialogElement.prototype?e.closedBy="none":(e.addEventListener("keydown",o=>{o.key==="Escape"&&o.preventDefault()}),e.addEventListener("keyup",o=>{o.key==="Escape"&&o.preventDefault()}),e.addEventListener("cancel",o=>{o.stopPropagation()}),e.addEventListener("close",o=>{o.stopPropagation()}))}else this.__contentWrapperNode=this.contentNode,this.__wrappingDialogNode=this.contentNode}__initVisibility(){this.__wrappingDialogNode.style.display="none"}__teardownVisibility(){this.__wrappingDialogNode.style.display=""}_handleZIndex({phase:e}){if(this.placementMode==="local"&&e==="setup"){const t=Number(getComputedStyle(this.contentNode).zIndex);(t<1||Number.isNaN(t))&&(this.contentNode.style.zIndex="1")}}__setupTeardownAccessibility({phase:e}){if(e==="init"){this.__storeOriginalAttrs(this.contentNode,["role","id"]);const t=this.trapsKeyboardFocus;if(this.invokerNode){const o=["aria-labelledby","aria-describedby"];t||o.push("aria-expanded"),this.__storeOriginalAttrs(this.invokerNode,o)}this.contentNode.id||this.contentNode.setAttribute("id",this._contentId),this.isTooltip?(this.invokerNode&&this.invokerNode.setAttribute(this.invokerRelation==="label"?"aria-labelledby":"aria-describedby",this._contentId),this.contentNode.setAttribute("role","tooltip")):(this.invokerNode&&!t&&this.invokerNode.setAttribute("aria-expanded",`${this.isShown}`),this.isAlertDialog?this.contentNode.setAttribute("role","alertdialog"):this.contentNode.getAttribute("role")||this.contentNode.setAttribute("role","dialog"))}else e==="teardown"&&this.__restoreOriginalAttrs()}__storeOriginalAttrs(e,t){const o={};t.forEach(n=>{o[n]=e.getAttribute(n)}),this.__originalAttrs.set(e,o)}__restoreOriginalAttrs(){for(const[e,t]of this.__originalAttrs)Object.entries(t).forEach(([o,n])=>{n!==null?e.setAttribute(o,n):e.removeAttribute(o)});this.__originalAttrs.clear()}get isShown(){return!!(this.__wrappingDialogNode&&this.__wrappingDialogNode.style.display!=="none")}async show(e=this.elementToFocusAfterHide){if(this._showComplete&&await this._showComplete,this._showComplete=new Promise(o=>{this._showResolve=o}),this.__wrappingDialogNode||this._init(),this.manager&&this.manager.show(this),this.isShown){this._showResolve();return}const t=new CustomEvent("before-show",{cancelable:!0});this.dispatchEvent(t),t.defaultPrevented||("HTMLDialogElement"in window&&this.__wrappingDialogNode instanceof HTMLDialogElement&&(this.__wrappingDialogNode.open=!0),this.__wrappingDialogNode.style.display="",this._keepBodySize({phase:"before-show"}),await this._handleFeatures({phase:"show"}),this._keepBodySize({phase:"show"}),await this._handlePosition({phase:"show"}),this.__elementToFocusAfterHide=e,this.dispatchEvent(new Event("show")),await this._transitionShow({backdropNode:this.backdropNode,contentNode:this.contentNode})),this.contentNode.setAttribute("data-open",""),this.config.elementToFocusOnShow&&this.contentNode.focus({preventScroll:!0}),this._showResolve()}async _handlePosition({phase:e}){if(this.placementMode==="global"){const t=`overlays__overlay-container--${this.viewportConfig.placement}`;e==="show"?(this.contentWrapperNode.classList.add("overlays__overlay-container"),this.contentWrapperNode.classList.add(t),this.contentNode.classList.add("overlays__overlay")):e==="hide"&&(this.contentWrapperNode.classList.remove("overlays__overlay-container"),this.contentWrapperNode.classList.remove(t),this.contentNode.classList.remove("overlays__overlay"))}else this.placementMode==="local"&&e==="show"&&(await this.__createPopperInstance(),this._popper.forceUpdate())}_keepBodySize({phase:e}){this.preventsScroll&&this.manager.requestToKeepBodySize({phase:e})}async hide(){if(!this.config.isActivated)return;if(this._hideComplete=new Promise(t=>{this._hideResolve=t}),this.__activeElementRightBeforeHide=this.contentNode.getRootNode().activeElement,this.manager&&this.#t()&&this.manager.hide(this),!this.isShown){this._hideResolve();return}const e=new CustomEvent("before-hide",{cancelable:!0});this.dispatchEvent(e),e.defaultPrevented||(await this._transitionHide({backdropNode:this.backdropNode,contentNode:this.contentNode}),"HTMLDialogElement"in window&&this.__wrappingDialogNode instanceof HTMLDialogElement&&this.__wrappingDialogNode.close(),this.__wrappingDialogNode.style.display="none",this._handleFeatures({phase:"hide"}),this._keepBodySize({phase:"hide"}),this.dispatchEvent(new Event("hide")),this._restoreFocus()),this._hideResolve(),this.contentNode.removeAttribute("data-open")}async transitionHide(e){}async _transitionHide({backdropNode:e,contentNode:t}){await this.transitionHide({backdropNode:e,contentNode:t}),this._handlePosition({phase:"hide"}),e&&e.classList.remove("overlays__backdrop--animation-in")}async transitionShow(e){}async _transitionShow(e){await this.transitionShow({backdropNode:this.backdropNode,contentNode:this.contentNode}),e.backdropNode&&e.backdropNode.classList.add("overlays__backdrop--animation-in")}_restoreFocus(){this.__activeElementRightBeforeHide instanceof HTMLElement&&this.contentNode.contains(this.__activeElementRightBeforeHide)&&(this.elementToFocusAfterHide instanceof HTMLElement?(this.elementToFocusAfterHide.focus(),this.elementToFocusAfterHide.scrollIntoView({block:"nearest"})):this.__activeElementRightBeforeHide.blur())}async toggle(){return this.isShown?this.hide():this.show()}_handleFeatures({phase:e}){this._handleZIndex({phase:e}),this.preventsScroll&&this._handlePreventsScroll({phase:e}),this.isBlocking&&this._handleBlocking({phase:e}),this.hasBackdrop&&this._handleBackdrop({phase:e}),this.trapsKeyboardFocus&&this._handleTrapsKeyboardFocus({phase:e}),this.hidesOnEsc&&this._handleHidesOnEsc({phase:e}),this.hidesOnOutsideEsc&&this._handleHidesOnOutsideEsc({phase:e}),this.hidesOnOutsideClick&&this._handleHidesOnOutsideClick({phase:e}),this.handlesAccessibility&&this._handleAccessibility({phase:e}),this.inheritsReferenceWidth&&this._handleInheritsReferenceWidth(),this.visibilityTriggerFunction&&this._handleVisibilityTriggers({phase:e}),this.config.syncChildrenCloseState&&this._handleSyncChildrenCloseState({phase:e}),this.config.elementToFocusOnShow&&this._handleElementToFocusOnShow({phase:e})}_handleElementToFocusOnShow({phase:e}){e==="init"?this.contentNode?.setAttribute("tabindex","-1"):e==="teardown"&&this.contentNode?.removeAttribute("tabindex")}_handleSyncChildrenCloseState({phase:e}){if(e!=="hide")return;this.manager.shownList.filter(o=>o!==this&&_(this.contentNode,o.contentNode)).forEach(o=>o.hide())}_handleVisibilityTriggers({phase:e}){typeof this.visibilityTriggerFunction=="function"&&(e==="init"&&(this.__visibilityTriggerHandler=this.visibilityTriggerFunction({controller:this})),this.__visibilityTriggerHandler[e]?.())}_handlePreventsScroll({phase:e}){switch(e){case"show":this.manager.requestToPreventScroll();break;case"hide":this.manager.requestToEnableScroll();break;case"teardown":this.manager.requestToEnableScroll(this);break}}_handleBlocking({phase:e}){switch(e){case"show":this.manager.requestToShowOnly(this);break;case"hide":this.manager.retractRequestToShowOnly(this);break}}get hasActiveBackdrop(){return this.__hasActiveBackdrop}_handleBackdrop({phase:e}){switch(e){case"init":{this.__backdropInitialized||(this.config?.backdropNode||(this.__backdropNode=document.createElement("div"),this.__backdropNode.classList.add("overlays__backdrop")),this.__wrappingDialogNode.prepend(this.backdropNode),this.__backdropInitialized=!0);break}case"show":this.config.hasBackdrop&&this.backdropNode.classList.add("overlays__backdrop--visible"),this.__hasActiveBackdrop=!0;break;case"hide":case"teardown":this.backdropNode.classList.remove("overlays__backdrop--visible"),this.__hasActiveBackdrop=!1;break}}#n=e=>{e.key==="Shift"&&(this.#e=!0)};#s=e=>{e.key==="Shift"&&(this.#e=!1)};#d=()=>{window.addEventListener("keydown",this.#n),window.addEventListener("keyup",this.#s)};#l=()=>{window.removeEventListener("keydown",this.#n),window.removeEventListener("keyup",this.#s)};#r=()=>ee(this.contentNode).find(t=>t.hasAttribute("autofocus"))||this.contentNode;#c=()=>{this.__wrappingDialogNode?.addEventListener("focus",()=>{this.#e||this.#r().focus()})};_handleTrapsKeyboardFocus({phase:e}){e==="init"&&(this.contentNode.style.outline="none",this.contentNode.tabIndex=-1,this.contentNode.shadowRoot&&console.warn("[overlays]: For best accessibility (compatibility with Safari + VoiceOver), provide a contentNode that is not a host for a shadow root")),e==="show"&&(this.#d(),this.#c(),this.__wrappingDialogNode?.close(),this.__wrappingDialogNode?.showModal(),this.#r().focus()),e==="hide"&&this.#l()}__cancelHandler(e){e.preventDefault()}__escKeyHandler(e){e.key!=="Escape"||C.has(e)||!this.isShown&&this.__escKeyHandlerCalled||this.#a(e)&&(this.__escKeyHandlerCalled=!0,this.hide(),C.set(e,this))}#a=e=>e.composedPath().includes(this.__wrappingDialogNode)||this.invokerNode&&e.composedPath().includes(this.invokerNode)||_(this.contentNode,e.target);#i=e=>{e.key==="Escape"&&(this.#a(e)||this.hide())};_handleHidesOnEsc({phase:e}){e==="init"&&(this.contentNode.removeEventListener("keyup",this.__escKeyHandler),this.contentNode.addEventListener("keyup",this.__escKeyHandler),this.invokerNode&&this.invokerNode.addEventListener("keyup",this.__escKeyHandler)),e==="show"&&(this.__escKeyHandlerCalled=!1),e==="teardown"&&(this.contentNode.removeEventListener("keyup",this.__escKeyHandler),this.invokerNode&&this.invokerNode.removeEventListener("keyup",this.__escKeyHandler))}_handleHidesOnOutsideEsc({phase:e}){e==="init"?(document.removeEventListener("keyup",this.#i),document.addEventListener("keyup",this.#i)):e==="teardown"&&document.removeEventListener("keyup",this.#i)}_handleInheritsReferenceWidth(){if(!this._referenceNode||this.placementMode==="global")return;const e=`${this._referenceNode.getBoundingClientRect().width}px`;switch(this.inheritsReferenceWidth){case"max":this.contentWrapperNode.style.maxWidth=e;break;case"full":this.contentWrapperNode.style.width=e;break;case"min":this.contentWrapperNode.style.minWidth=e,this.contentWrapperNode.style.width="auto";break}}_handleHidesOnOutsideClick({phase:e}){const t=e==="show"?"addEventListener":"removeEventListener";if(e==="show"){let o=!1,n=!1;this.__onInsideMouseDown=()=>{o=!0},this.__onInsideMouseUp=()=>{n=!0},this.__onDocumentMouseUp=()=>{setTimeout(()=>{!o&&!n&&this.hide(),o=!1,n=!1})},this.__onWindowBlur=()=>{setTimeout(()=>{this.hide()})}}this.contentWrapperNode[t]("mousedown",this.__onInsideMouseDown,!0),this.contentWrapperNode[t]("mouseup",this.__onInsideMouseUp,!0),this.invokerNode&&(this.invokerNode[t]("mousedown",this.__onInsideMouseDown,!0),this.invokerNode[t]("mouseup",this.__onInsideMouseUp,!0)),document.documentElement[t]("mouseup",this.__onDocumentMouseUp,!0),window[t]("blur",this.__onWindowBlur)}_handleAccessibility({phase:e}){(e==="init"||e==="teardown")&&this.__setupTeardownAccessibility({phase:e});const t=this.trapsKeyboardFocus;this.invokerNode&&!this.isTooltip&&!t&&this.invokerNode.setAttribute("aria-expanded",`${e==="show"}`)}teardown(){this.__hasSetup&&(this.__handleOverlayStyles({phase:"teardown"}),this.isShown&&this._keepBodySize({phase:"teardown"}),this._handleFeatures({phase:"teardown"}),this.#t()&&this.manager.remove(this),this.contentNode?.removeEventListener("click",this.#o),this.__rearrangeNodesCleanup?.(),this.__rearrangeNodesCleanup=void 0,this.__teardownVisibility(),this.contentWrapperNode!==this.contentNode&&(this.contentWrapperNode?.removeAttribute("style"),this.contentWrapperNode?.removeAttribute("class"),this.__contentWrapperNode=void 0,this.__wrappingDialogNode=void 0),this.__hasSetup=!1)}async __createPopperInstance(){if(this._popper&&(this._popper.destroy(),this._popper=void 0),p.popperModule!==void 0){const{createPopper:e}=await p.popperModule;this._popper=e(this._referenceNode,this.contentWrapperNode,{...this.config?.popperConfig})}}_hasDisabledInvoker(){return this.invokerNode?this.invokerNode.disabled||this.invokerNode.getAttribute("aria-disabled")==="true":!1}}export{p as OverlayController};
