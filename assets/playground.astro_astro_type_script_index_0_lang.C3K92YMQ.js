import"./playground-preview.Cvrxsvqu.js";import"./DemoTree.Bym4JiGz.js";import"./lion-progress-indicator.hHndt_rR.js";import{L as bt}from"./LionAccordion.CCw3hAmZ.js";const He="ui-portal-section-accordion";class Qt extends bt{static get properties(){return{sections:{type:Boolean,reflect:!0},sectionsFrom:{type:String,attribute:"sections-from"}}}constructor(){super(),this.sections=!1,this.sectionsFrom="(min-width: 48.01rem)",this.__query=null,this.__onQueryChange=()=>{this.sections=!!this.__query?.matches},this.__swallowSectionClicks=t=>{if(!this.sections)return;const o=t.target;o.closest?.(".invoker")&&this.contains(o)&&t.stopPropagation()}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.__swallowSectionClicks,!0),this.__watch()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.__swallowSectionClicks,!0),this.__query?.removeEventListener("change",this.__onQueryChange)}updated(t){super.updated(t),t.has("sectionsFrom")&&this.isConnected&&this.__watch(),t.has("sections")&&(this.expanded=[...this.expanded])}__watch(){this.__query?.removeEventListener("change",this.__onQueryChange),this.__query=window.matchMedia(this.sectionsFrom),this.__query.addEventListener("change",this.__onQueryChange),this.__onQueryChange()}_setupInvoker(t){super._setupInvoker(t);const o=t.invoker.firstElementChild;o&&(o.__sectionKeydown||(o.__sectionKeydown=s=>{this.sections||s.key!=="Enter"&&s.key!==" "||(s.preventDefault(),o.click())},o.addEventListener("keydown",o.__sectionKeydown)),this.__applyControlSemantics(t))}_expand(t){super._expand(t),this.__applyControlSemantics(t)}_collapse(t){if(this.sections){this._expand(t);return}super._collapse(t),this.__applyControlSemantics(t)}__applyControlSemantics(t){const o=t.invoker.firstElementChild;o&&(this.sections?(o.removeAttribute("role"),o.removeAttribute("tabindex"),o.removeAttribute("aria-expanded"),o.removeAttribute("aria-controls")):(o.setAttribute("role","button"),o.setAttribute("tabindex","0"),o.setAttribute("aria-controls",t.content.id),o.setAttribute("aria-expanded",String(t.content.hasAttribute("expanded")))))}}customElements.get(He)||customElements.define(He,Qt);var Ue;(function(e){e[e.Static=1]="Static",e[e.Dynamic=2]="Dynamic",e[e.ImportMeta=3]="ImportMeta",e[e.StaticSourcePhase=4]="StaticSourcePhase",e[e.DynamicSourcePhase=5]="DynamicSourcePhase",e[e.StaticDeferPhase=6]="StaticDeferPhase",e[e.DynamicDeferPhase=7]="DynamicDeferPhase"})(Ue||(Ue={}));const Ct=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function ot(e,t="@"){if(!g)return st.then((()=>ot(e)));const o=e.length+1,s=(g.__heap_base.value||g.__heap_base)+4*o-g.memory.buffer.byteLength;s>0&&g.memory.grow(Math.ceil(s/65536));const r=g.sa(o-1);if((Ct?vt:Bt)(e,new Uint16Array(g.memory.buffer,r,o)),!g.parse())throw Object.assign(new Error(`Parse error ${t}:${e.slice(0,g.e()).split(`
`).length}:${g.e()-e.lastIndexOf(`
`,g.e()-1)}`),{idx:g.e()});const n=[],d=[];for(;g.ri();){const a=g.is(),l=g.ie(),c=g.it(),A=g.ai(),p=g.id(),h=g.ss(),w=g.se();let C;g.ip()&&(C=i(e.slice(p===-1?a-1:a,p===-1?l+1:l))),n.push({n:C,t:c,s:a,e:l,ss:h,se:w,d:p,a:A})}for(;g.re();){const a=g.es(),l=g.ee(),c=g.els(),A=g.ele(),p=e.slice(a,l),h=p[0],w=c<0?void 0:e.slice(c,A),C=w?w[0]:"";d.push({s:a,e:l,ls:c,le:A,n:h==='"'||h==="'"?i(p):p,ln:C==='"'||C==="'"?i(w):w})}function i(a){try{return(0,eval)(a)}catch{}}return[n,d,!!g.f(),!!g.ms()]}function Bt(e,t){const o=e.length;let s=0;for(;s<o;){const r=e.charCodeAt(s);t[s++]=(255&r)<<8|r>>>8}}function vt(e,t){const o=e.length;let s=0;for(;s<o;)t[s]=e.charCodeAt(s++)}let g;const kt=()=>{return e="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GzYCHAtBAEEAKAKwCkECajYCsAoCQAJAAkACQEEAECkiAUHhAEYNACABQfcARg0BQQAoArAKIQEMAgtBACgCsAoiAUECakHACEEKEC8NAUEGIQIMAgtBACgCsAoiAS8BAkHpAEcNACABLwEEQfQARw0AQQQhAiABLwEGQegARg0BC0EAIAFBfmo2ArAKDwtBACABIAJBAXRqNgKwCgJAQQEQKUH7AEYNAEEAIAE2ArAKDwtBACgCsAoiACECA0BBACACQQJqNgKwCgJAAkACQEEBECkiAkEiRg0AIAJBJ0cNAUEnEBpBAEEAKAKwCkECajYCsApBARApIQIMAgtBIhAaQQBBACgCsApBAmo2ArAKQQEQKSECDAELIAIQLCECCwJAIAJBOkYNAEEAIAE2ArAKDwtBAEEAKAKwCkECajYCsAoCQEEBECkiAkEiRg0AIAJBJ0YNAEEAIAE2ArAKDwsgAhAaQQBBACgCsApBAmo2ArAKAkACQEEBECkiAkEsRg0AIAJB/QBGDQFBACABNgKwCg8LQQBBACgCsApBAmo2ArAKQQEQKUH9AEYNAEEAKAKwCiECDAELC0EAKALwCSIBIAA2AhAgAUEAKAKwCkECajYCDAttAQJ/AkACQANAAkAgAEH//wNxIgFBd2oiAkEXSw0AQQEgAnRBn4CABHENAgsgAUGgAUYNASAAIQIgARAoDQJBACECQQBBACgCsAoiAEECajYCsAogAC8BAiIADQAMAgsLIAAhAgsgAkH//wNxC6sBAQR/AkACQEEAKAKwCiICLwEAIgNB4QBGDQAgASEEIAAhBQwBC0EAIAJBBGo2ArAKQQEQKSECQQAoArAKIQUCQAJAIAJBIkYNACACQSdGDQAgAhAsGkEAKAKwCiEEDAELIAIQGkEAQQAoArAKQQJqIgQ2ArAKC0EBECkhA0EAKAKwCiECCwJAIAIgBUYNACAFIARBACAAIAAgAUYiAhtBACABIAIbEAILIAMLcgEEf0EAKAKwCiEAQQAoArQKIQECQAJAA0AgAEECaiECIAAgAU8NAQJAAkAgAi8BACIDQaR/ag4CAQQACyACIQAgA0F2ag4EAgEBAgELIABBBGohAAwACwtBACACNgKwChAlQQAPC0EAIAI2ArAKQd0AC0kBA39BACEDAkAgAkUNAAJAA0AgAC0AACIEIAEtAAAiBUcNASABQQFqIQEgAEEBaiEAIAJBf2oiAg0ADAILCyAEIAVrIQMLIAMLC+wBAgBBgAgLzgEAAHgAcABvAHIAdABtAHAAbwByAHQAZgBvAHIAZQB0AGEAbwB1AHIAYwBlAHIAbwBtAHUAbgBjAHQAaQBvAG4AcwBzAGUAcgB0AHYAbwB5AGkAZQBkAGUAbABlAGMAbwBuAHQAaQBuAGkAbgBzAHQAYQBuAHQAeQBiAHIAZQBhAHIAZQB0AHUAcgBkAGUAYgB1AGcAZwBlAGEAdwBhAGkAdABoAHIAdwBoAGkAbABlAGkAZgBjAGEAdABjAGYAaQBuAGEAbABsAGUAbABzAABB0AkLEAEAAAACAAAAAAQAAEA5AAA=",typeof Buffer<"u"?Buffer.from(e,"base64"):Uint8Array.from(atob(e),(t=>t.charCodeAt(0)));var e},st=WebAssembly.compile(kt()).then(WebAssembly.instantiate).then((({exports:e})=>{g=e})),Ie="/lion",Ae=Ie.endsWith("/")?Ie:`${Ie}/`,ee=`${Ae}lion-playground-node-demo/`,be=new URL(`${ee}engine.js`,location.href).href,St=!1,j=document.querySelector("#project"),T=document.querySelector("#editor"),oe=document.querySelector("#preview");T.project=j;oe.project=j;oe.htmlFile="index.html";let Ne={imports:{}},It=st;const xt=(e,t)=>{const o=Object.entries(Ne.scopes||{}).filter(([s])=>t.startsWith(s.replace(/^\//,""))).sort((s,r)=>r[0].length-s[0].length);for(const[,s]of o)if(s[e])return s[e];return Ne.imports?.[e]},jt="https://esm.sh/",Nt=e=>!/^[./]|^[a-z]+:/i.test(e),Lt=async(e,t)=>{await It;let o;try{[o]=ot(e)}catch{return e}if(o.length===0)return e;let s="",r=0;for(const{s:n,e:d,n:i}of o){const a=i;if(!a||!Nt(a))continue;const l=xt(a,t)||`${jt}${a}`,c=e[n]==='"'||e[n]==="'"?e[n]:"";s+=e.slice(r,n)+c+l+c,r=d}return s+=e.slice(r),s},Dt=j._getFile.bind(j);j._getFile=async e=>{const t=await Dt(e);return t&&"content"in t&&e.endsWith(".js")?{...t,content:await Lt(t.content,e)}:t};const Qe=document.querySelector("#modes"),E=document.querySelector("#status"),Rt=document.querySelector("#content-check"),_e=document.querySelector("#findings"),he=document.querySelector("#output"),Fe=document.querySelector("#node-panes"),Le=document.querySelector("#files"),Ge=document.querySelector("#packages"),Kt=document.querySelector("#mode-note"),Ye=document.querySelector("#governance"),Ce=document.querySelector("#busy"),De=document.querySelector("#preview-console"),ce=document.querySelector("#preview-console-toggle"),Pe=document.querySelector("#preview-console-badge");ce.addEventListener("click",()=>{const e=ce.getAttribute("aria-expanded")!=="true";ce.setAttribute("aria-expanded",String(e)),De.hidden=!e});const Be=document.querySelector("#add-file-dialog"),Mt=document.querySelector("#add-file-form"),Jt=document.querySelector("#add-file-cancel"),we=document.querySelector("#add-file-name"),rt=document.querySelector("#add-file-content"),le=document.querySelector("#add-file-error");document.querySelector("#add-file").addEventListener("click",()=>{const e=m[f];!e||e.files===void 0||(we.value="client/",rt.value="",le.hidden=!0,Be.showModal(),we.focus(),we.select())});Jt.addEventListener("click",()=>Be.close());Mt.addEventListener("submit",e=>{e.preventDefault();const t=m[f],o=we.value.trim();if(!o){le.textContent="Enter a file path.",le.hidden=!1;return}if(!t||t.files===void 0){Be.close();return}if(t.files[o]!==void 0){le.textContent=`"${o}" already exists in this project.`,le.hidden=!1;return}const s=rt.value;t.files[o]=s||(o.endsWith(".js")?`// new file
`:""),t.open=[...new Set([...t.open,o])],t.active=o,Be.close(),q(f)});let $=document.querySelector("#file-tree");const nt=e=>e.endsWith(".html")?"html":e.endsWith(".js")||e.endsWith(".mjs")?"javascript":e.endsWith(".json")?"data_object":e.endsWith(".css")?"css":e.endsWith(".md")?"description":"draft",Re=(e,t)=>{const o=document.createElement("span");o.className="material-symbols-outlined",o.setAttribute("aria-hidden","true"),o.textContent=t,e.prepend(o)},Ft={client:["web","in the browser"],server:["dns","on the server"]},se={"client/polyfill-v0.js":"client/node_modules/@webcomponents/scoped-custom-element-registry","client/polyfill-v1-forced.js":"client/node_modules/@lion/scoped-registry-v1-polyfill (poc/scoped-registry-spec-v1)","client/polyfill-hybrid-forced.js":"client/node_modules/@lion/scoped-registry-hybrid-polyfill"},ve=(e,t)=>{const o={children:new Map};for(const a of Object.keys(t)){const l=(se[a]??a).split("/");let c=o;l.forEach((A,p)=>{c.children.has(A)||c.children.set(A,{children:new Map}),c=c.children.get(A),p===l.length-1&&(c.file=a)})}const s=new Map(Array.from(e.querySelectorAll?.("[data-folder]")??[]).map(a=>[a.dataset.path,a.getAttribute("aria-expanded")==="true"])),r=document.createElement("demo-tree");r.id=e.id;const n=(a,l,c)=>{const A=document.createElement("div");A.setAttribute("role","treeitem");const p=document.createElement("span");return p.textContent=l,A.append(p),Re(A,c),a.appendChild(A),A},d=(a,l,c,A,p)=>{const h=A===0?Ft[l]:void 0,w=l==="node_modules",v=n(a,w?"deps":l,h?h[0]:w?"folder_zip":"folder_open");v.dataset.folder="",v.dataset.path=p;const Q=s.has(p)?s.get(p):!w;if(v.setAttribute("aria-expanded",String(Q)),h){v.dataset.side=l;const D=document.createElement("span");D.className="tree-hint",D.textContent=h[1],v.append(D)}else if(w){const D=document.createElement("span");D.className="tree-hint",D.textContent="external dependency",v.append(D)}!h&&!w&&!Q&&(v.querySelector(".material-symbols-outlined").textContent="folder");const N=document.createElement("demo-tree");N.hidden=!Q,w&&(v.dataset.external="",N.dataset.external=""),i(N,c,A+1,p),a.appendChild(N),v.addEventListener("click",()=>{const D=v.getAttribute("aria-expanded")!=="true";v.setAttribute("aria-expanded",String(D)),h||(v.querySelector(".material-symbols-outlined").textContent=D?"folder_open":"folder"),N.hidden=!D})};function i(a,l,c,A){for(const[p,h]of l.children)if(h.file){const w=!(h.file in se)&&/(^|\/)node_modules\//.test(h.file),C=h.file in se,v=w||C||J.has(h.file),Q=n(a,p,v?"lock":nt(p));if(ke.has(h.file)){const N=document.createElement("span");N.className="tree-size",N.textContent=`${(ke.get(h.file)/1024).toFixed(1)} kB`,Q.append(N)}Q.dataset.file=h.file,w?(Q.dataset.readonly="",Q.title=`${p}: fetched from /deps, read-only`,Q.addEventListener("click",()=>{ye(h.file)})):C||J.has(h.file)?(Q.dataset.readonly="",Q.title=C?`${h.file}: shown here because it is external to this demo, not because it is uneditable`:`${h.file} (read-only: regenerated on the next run)`,Q.addEventListener("click",()=>{ye(h.file)})):Q.addEventListener("click",()=>{ye(h.file)})}else h.children.size&&d(a,p,h,c,A?`${A}/${p}`:p)}return i(r,o,0,""),e.replaceWith(r),r},M=document.querySelector("#open-files"),O=M.parentElement,Oe=()=>{const e=O.scrollWidth>O.clientWidth+1;O.classList.toggle("is-overflowing",e),O.classList.toggle("is-at-end",O.scrollLeft+O.clientWidth>=O.scrollWidth-1)};O.addEventListener("scroll",Oe,{passive:!0});new ResizeObserver(Oe).observe(O);let b=[],B=null,te=null;const ne=()=>{M.textContent="",b.forEach(e=>{const t=document.createElement("div");t.slot="tab",t.draggable=!0,t.dataset.file=e;const o=document.createElement("span"),s=e.split("/").pop(),r=b.some(i=>i!==e&&i.split("/").pop()===s);o.textContent=r?e:s,t.title=e;const n=document.createElement("button");n.type="button",n.className="close",n.setAttribute("aria-label",`Close ${e}`),Re(n,"close"),n.addEventListener("click",i=>{i.stopPropagation(),qt(e)}),t.append(o,n),Re(t,nt(e)),zt(e)&&(t.dataset.readonly="",t.title=J.has(e)?`${e} (read-only: regenerated on the next run)`:`${e} (read-only)`),t.addEventListener("dragstart",i=>{te=e,t.classList.add("dragging"),i.dataTransfer?.setData("text/plain",e)}),t.addEventListener("dragend",()=>{t.classList.remove("dragging"),te=null,ze()}),t.addEventListener("dragover",i=>{if(!te||te===e)return;i.preventDefault();const a=M.querySelector(`[slot="tab"][data-file="${CSS.escape(te)}"]`);if(!a||a===t)return;const l=t.getBoundingClientRect(),c=i.clientX>l.left+l.width/2;M.insertBefore(a,c?t.nextSibling:t),a.__panel&&M.insertBefore(a.__panel,a.nextSibling)}),t.addEventListener("drop",i=>{i.preventDefault(),ze()}),M.appendChild(t),t.getAttribute("role")||t.setAttribute("role","tab"),t.setAttribute("aria-selected",String(e===B)),t.tabIndex=e===B?0:-1,t.hasAttribute("aria-controls")||t.setAttribute("aria-controls","editor");const d=document.createElement("div");d.slot="panel",d.hidden=!0,d.setAttribute("aria-hidden","true"),t.__panel=d,M.appendChild(d)}),M.selectedIndex=Math.max(0,b.indexOf(B)),requestAnimationFrame(Oe),T.readonly=J.has(B);for(const e of $.querySelectorAll('[role="treeitem"][data-file]'))e.dataset.file===B?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current")},Ot=new Set("area base br col embed hr img input link meta param source track wbr".split(" ")),Tt=e=>{const t=e.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g)??[],o=[];let s=0;for(const r of t){if(/^<!--/.test(r)){o.push({depth:s,text:r.trim()});continue}if(r.match(/^<\/([a-zA-Z][\w-]*)/)){s=Math.max(0,s-1),o.push({depth:s,text:r.trim()});continue}const d=r.match(/^<([a-zA-Z][\w-]*)/);if(d){o.push({depth:s,text:r.trim()}),/\/>\s*$/.test(r)||Ot.has(d[1].toLowerCase())||(s+=1);continue}const i=r.trim();i&&o.push({depth:s,text:i})}return o.map(({depth:r,text:n})=>"  ".repeat(r)+n).join(`
`)},_=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),$t=e=>(e.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g)??[]).map(t=>{if(/^<!--/.test(t))return`<span class="html-comment">${_(t)}</span>`;const o=t.match(/^(<\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?>)$/);if(!o)return _(t);const[,s,r,n,d]=o,i=n.replace(/([\w-:]+)(\s*=\s*)("[^"]*"|'[^']*')/g,(a,l,c,A)=>`<span class="html-attr">${_(l)}</span>${_(c)}<span class="html-string">${_(A)}</span>`);return`<span class="html-tag">${_(s)}${_(r)}</span>${i}<span class="html-tag">${_(d)}</span>`}).join(""),We=(e,t)=>{e.endsWith(".html")?z.innerHTML=$t(Tt(t)):z.textContent=t},z=document.querySelector("#generated-view"),ye=e=>{if(b.includes(e)||(b=[...b,e]),B=e,G.has(e))We(e,G.get(e)),z.hidden=!1,T.hidden=!0;else{const t=Vt(e);t?(z.textContent=`Loading ${t} …`,z.hidden=!1,T.hidden=!0,fetch(t).then(o=>o.ok?o.text():Promise.reject(new Error(`${o.status} ${o.statusText}`))).then(o=>{G.set(e,o),B===e&&We(e,o)}).catch(o=>{B===e&&(z.textContent=`Could not load ${t}: ${o.message}`)})):(T.filename=e,z.hidden=!0,T.hidden=!1)}ne()},qt=e=>{const t=b.indexOf(e);b=b.filter(o=>o!==e),B===e&&(B=b[Math.min(t,b.length-1)]??null,B&&(T.filename=B)),ne()},ze=()=>{const e=[...M.querySelectorAll('[slot="tab"]')].map(t=>t.dataset.file);e.length===b.length&&(b=e),te=null,ne()},Ht=(e,t)=>{const o=b.indexOf(e),s=o+t;s<0||s>=b.length||(b=b.map((r,n)=>n===o?b[s]:n===s?b[o]:r),ne())};M.addEventListener("click",e=>{const t=e.target.closest('[slot="tab"]');t?.dataset.file&&ye(t.dataset.file)});document.addEventListener("keydown",e=>{!e.altKey||e.key!=="ArrowLeft"&&e.key!=="ArrowRight"||e.target instanceof Element&&e.target.closest("#editor")||B&&(e.preventDefault(),Ht(B,e.key==="ArrowLeft"?-1:1))});function Te(e,t){const o=new Set("assert async_hooks buffer child_process cluster console crypto dgram diagnostics_channel dns events fs http http2 https inspector module net os path perf_hooks process querystring readline repl stream string_decoder timers tls tty url util v8 vm worker_threads zlib".split(" ")),s=[];for(const[r,n]of Object.entries(e))!r.startsWith("client/")||typeof n!="string"||n.split(`
`).forEach((d,i)=>{for(const a of d.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"\n]+)\1/g)){let l=a[2];t&&l.startsWith(t)&&(l=l.slice(t.length).replace(/^\/+/,"").replace(/\.js$/,"").replace("fs-promises","fs/promises").replace(/-/g,"_"));const c=`${r}:${i+1}`;l.startsWith("node:")||o.has(l.split("/")[0])?s.push({file:r,line:i+1,specifier:l,message:`${c} imports "${l}", a Node builtin — client/ runs in the browser, where there is no "${l}". Move this code to server/, or have the server send its result to the client.`}):/^\.\.?\//.test(l)&&new URL(l,`file:///${r}`).pathname.startsWith("/server/")&&s.push({file:r,line:i+1,specifier:l,message:`${c} imports "${l}", which is server code — client/ runs in the browser, and server/ is never sent to it. Have the server send its result to the client instead.`})}});return s}function Ve(e,t){const o=new Set,s=c=>{const A=c.lastIndexOf("/");return A===-1?"":c.slice(0,A)},r=(c,A)=>{const p=s(c).split("/").filter(Boolean);for(const h of A.split("/"))h==="."||h===""||(h===".."?p.pop():p.push(h));return p.join("/")},n=new Map,d=/^import\s+(?:([\w*{}\s,]+)\s+from\s+)?(['"])((?:\.\.?\/)?[^'"]+)\2;?\s*$/gm,i=c=>{if(o.has(c))return"";o.add(c);const A=t[c];if(A==null)throw new Error(`inlineRelativeImports: ${e} needs missing file ${c}`);return A.replace(d,(p,h,w,C)=>{if(C.startsWith("./")||C.startsWith("../"))return i(r(c,C));if(n.has(C)||n.set(C,new Set),h)for(const v of h.trim().replace(/^\{|\}$/g,"").split(",").map(Q=>Q.trim()).filter(Boolean))n.get(C).add(v);return""})},a=i(e),l=[...n.entries()].map(([c,A])=>A.size?`import { ${[...A].join(", ")} } from '${c}';`:"").filter(Boolean).join(`
`);return l?`${l}
${a}`:a}const Ut=({names:e,entry:t,hydrate:o,polyfill:s})=>`const checkBoundary = ${Te.toString()};
const names = ${JSON.stringify(e)};
const files = {};
let styles = '';
for (const name of names) {
  const content = await (await fetch(name)).text();
  files['/' + name] = { content };
  if (name.startsWith('client/') && name.endsWith('.css')) styles += content;
}
const report = (log, exitCode, written) =>
  window.parent.postMessage({ source: 'lion-node-demo-runner', log, exitCode, files: written || {} }, '*');

// 0. Polyfills, evaluated as classic scripts in the order given, before anything imports a module
// that defines a custom element: a scoped-custom-element-registry polyfill has to patch
// \`customElements\`/\`attachShadow\` before any \`customElements.define\` call reaches them.
const polyfillNames = ${JSON.stringify(s||[])};
for (const polyfillName of polyfillNames) {
  (0, eval)(files['/' + polyfillName].content);
}

// What this document can actually do, measured *here* rather than assumed by the page. The worker's policy is
// what stands in for a boundary in the same-origin posture, so its presence is checked instead of trusted.
const policy = await fetch(location.href).then(
  response => response.headers.get('content-security-policy'),
  () => null,
);
let evalOutcome = 'allowed';
try {
  (0, eval)('1 + 1');
} catch (error) {
  evalOutcome = 'blocked: ' + error.name;
}
let crossOriginOutcome = 'reached';
try {
  await fetch('https://example.com/', { mode: 'no-cors' });
} catch (error) {
  crossOriginOutcome = 'blocked';
}
window.parent.postMessage(
  {
    source: 'lion-node-demo-runner-governance',
    origin: location.origin,
    controlled: Boolean(navigator.serviceWorker.controller),
    policy,
    eval: evalOutcome,
    crossOrigin: crossOriginOutcome,
  },
  '*',
);

// 1. The build.
const violations = checkBoundary(
  Object.fromEntries(names.map(name => [name, files['/' + name].content])),
  ${JSON.stringify(new URL("./shims/",be).href)},
);
if (violations.length) {
  report(violations.map(violation => ({ stream: 'stderr', text: 'build failed: ' + violation.message + '\\n' })), 1);
} else {
  // 2. The server. The engine is imported without a payload on the window, so it does not start itself; the
  // harness runs it and keeps the report, because for ssr the run is not over when the server is.
  //
  // The entry is served by its real url: its relative imports and \`new URL('./worker.js', import.meta.url)\`
  // then resolve the way they do under Node, which the worker-threads demo needs. Measured limitation (hits
  // every \`run.hydrate\` mode, including the pre-existing \`ssr\` one, not just scoped-elements): the service
  // worker answers a plain \`fetch\` of an in-scope file correctly - 200, the right content-type, its own
  // Origin-Agent-Cluster header - yet the *same* url given to \`import()\` fails with "Failed to fetch
  // dynamically imported module", reproducibly, even with a fresh cache-busting query string on every one of
  // three retries (ruling out the browser's documented "a failed dynamic import is cached forever" gap -
  // https://github.com/whatwg/html/issues/6768 - since each attempt hit a url the module map had never seen).
  // Something about how the worker answers a module-destination request specifically differs from how it
  // answers a plain fetch of the same file; diagnosing that needs the Network panel's view of the raw
  // response the module loader itself receives, which this page's own code cannot get at. Left as a known
  // issue (see the scoped-elements note card) rather than patched here.
  const { runDemo } = await import(${JSON.stringify(be)});
  const entryUrl = new URL(${JSON.stringify(t)}, location.href).href;
  const server = await runDemo({ payload: { entry: entryUrl, files } });
  const log = server.log;
  let exitCode = server.exitCode;

  // 3. The client takes over what the server sent.
  const hydrate = ${JSON.stringify(o||null)};
  if (hydrate && exitCode === 0) {
    if (styles) {
      const style = document.createElement('style');
      style.textContent = styles;
      document.head.appendChild(style);
    }
    // The response is parsed the way a browser parses a page from a server: with its declarative shadow roots
    // attached (\`setHTMLUnsafe\`), which \`innerHTML\` would leave as inert templates for hydration to trip over.
    const response = server.files['/server-generated-index.html'] || '';
    if (document.body.setHTMLUnsafe) document.body.setHTMLUnsafe(response);
    else document.body.innerHTML = response;
    const browserConsole = (...args) => log.push({ stream: 'browser', text: args.map(String).join(' ') + '\\n' });
    globalThis.console = { log: browserConsole, info: browserConsole, debug: browserConsole, warn: browserConsole, error: browserConsole };
    // Lit schedules its actual DOM update in a microtask/rAF, outside the synchronous import() below - a throw
    // there (the importNode TypeError scoped-b's note points at, for one) never reaches the try/catch around
    // the import call below, so without this it is only ever visible in the real devtools console, never in
    // this panel's own Output - exactly the gap this demo's own hydrate.js notes have to tell a reader to go
    // look for manually. Forwarded the same way a caught error already is, stream 'stderr' so it is marked
    // with '!' the same way.
    window.addEventListener('error', event => {
      const detail = event.error && event.error.stack ? event.error.stack : event.message;
      log.push({ stream: 'stderr', text: 'uncaught: ' + detail + '\\n' });
    });
    window.addEventListener('unhandledrejection', event => {
      const reason = event.reason;
      const detail = reason && reason.stack ? reason.stack : String(reason);
      log.push({ stream: 'stderr', text: 'unhandled rejection: ' + detail + '\\n' });
    });
    try {
      await import(new URL(hydrate, location.href).href);
    } catch (error) {
      log.push({ stream: 'stderr', text: hydrate + ': ' + (error && error.message ? error.message : error) + '\\n' });
      exitCode = 1;
    }
  }

  // Only what the run wrote or changed: the project's own files are the input, not the result.
  const written = Object.fromEntries(
    Object.entries(server.files).filter(([pathname, content]) => !files[pathname] || files[pathname].content !== content),
  );
  report(log, exitCode, written);
}
`,$e=({files:e,run:t,importMap:o,visibleNames:s})=>{const r=`<script type="importmap">${JSON.stringify(o).replace(/</g,"\\u003c")}<\/script>`,n={...e},d=new Set;return t&&(t.entry&&(n[t.entry]=Ve(t.entry,e)),t.hydrate&&(n[t.hydrate]=Ve(t.hydrate,e)),n["index.html"]=`<script type="module" src="./boot.js"><\/script>
`,n["boot.js"]=Ut({names:s,entry:t.entry,hydrate:t.hydrate,polyfill:t.polyfill,useBlobEntry:t.useBlobEntry}),d.add("index.html"),d.add("boot.js")),Object.fromEntries(Object.entries(n).map(([i,a])=>[i,{filename:i,contentType:dt(i),content:i.endsWith(".html")?`${r}
${a}`:a,...d.has(i)?{hidden:!0}:{}}]))},F=`:root {
  color-scheme: light;
}
body {
  font-family: system-ui, sans-serif;
  background: #f3f3f4;
  color: #1c1c20;
  line-height: 1.5;
  padding: 28px 32px;
  margin: 0;
}
h1 {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0 0 1rem;
}
lion-input, lion-button {
  display: block;
  max-width: 24rem;
  margin-bottom: 0.75rem;
}
.bench-results {
  border-collapse: collapse;
  font-size: 0.85rem;
  margin: 0.5rem 0 1rem;
}
.bench-results th, .bench-results td {
  border: 1px solid #d4d4d8;
  padding: 0.3rem 0.6rem;
  text-align: left;
}
.bench-results thead { background: #e4e4e7; }
.bench-note {
  font-size: 0.82rem;
  color: #52525b;
  max-width: 42rem;
}
.preview-heading {
  margin: 1.2rem 0 0.3rem;
  font-size: 1rem;
}
.card-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 0.6rem 0 1.4rem;
}
`,m={client:{label:"client",hint:"browser",note:"client/ is what a browser runs: index.html is the document and main.js its module. There is no filesystem and no Node builtins on this side — a client file that imports fs, path or process fails the build check, the way a bundler fails it, and the document has no import for them either.",open:["client/index.html","client/main.js"],active:"client/index.html",files:{"client/index.html":['<link rel="stylesheet" href="./styles.css">',"<h1>A Lion component, running in the browser</h1>",'<lion-input label="Your name"></lion-input>',"<lion-button>Save</lion-button>",'<script type="module" src="./main.js"><\/script>',""].join(`
`),"client/main.js":`import '@lion/ui/define/lion-input.js';
import '@lion/ui/define/lion-button.js';

const button = document.querySelector('lion-button');
button.addEventListener('click', () => {
  button.textContent = 'Saved';
});
`,"client/styles.css":F}},rollup:{label:"rollup",hint:"browser",note:"Rollup itself, running in this tab: two virtual modules are bundled with a tiny in-memory plugin and the generated code is printed below. Nothing is fetched for the sources — the bundler only sees strings — and the unused export in greet.js is gone from the output, which is the tree-shaking check. @rollup/browser comes from the CDN through the same bare-specifier route the other demos use.",open:["client/main.js","client/index.html"],active:"client/main.js",files:{"client/index.html":['<link rel="stylesheet" href="./styles.css">',"<h1>Rollup, bundling in this tab</h1>","<p>Two in-memory modules, bundled by Rollup in the browser.</p>",'<pre id="out">bundling…</pre>','<script type="module" src="./main.js"><\/script>',""].join(`
`),"client/main.js":["import { rollup } from '@rollup/browser';","","const out = document.querySelector('#out');","","// The bundler never touches the network: the modules are strings, and the plugin","// resolves an id only if it is one of them.","const sources = {",`  'entry.js': "import { greet } from './greet.js';\\n\\nconsole.log(greet('Lion'));\\n",`,`  'greet.js': "export const greet = (name) => 'Hello, ' + name + '!';\\n\\nexport const unused = () => 'tree-shaken away';\\n",`,"};","","const virtual = {","  name: 'virtual',","  resolveId(id) {","    // A relative specifier keeps its ./ here; the sources are keyed without it.","    const name = id.startsWith('./') ? id.slice(2) : id;","    return name in sources ? name : null;","  },","  load(id) {","    return sources[id] ?? null;","  },","};","","try {","  const bundle = await rollup({ input: 'entry.js', plugins: [virtual] });","  const { output } = await bundle.generate({ format: 'es' });","  const code = output[0].code;","","  console.log('Rollup bundled ' + Object.keys(sources).length + ' virtual modules:');","  console.log(code);","  // `unused` must not survive: if it does, tree-shaking is not happening.","  console.log('tree-shaken:', !code.includes('tree-shaken away'));","  out.textContent = code;","} catch (error) {","  // A bundling failure is information, not a blank panel.","  out.textContent = 'Rollup failed: ' + (error && error.stack ? error.stack : error);","}",""].join(`
`),"client/styles.css":F}},rollupApp:{label:"rollup (lion app)",hint:"real build",note:"Every rollup call for this tab happened on the server: server/rollup.config.js imports the real @open-wc/building-rollup preset and server/build.js runs it over client/ - index.html, app.js and styles.css - writing client/dist/. The app imports two systems (forms: input + button; overlays: dialog + tooltip + drawer) and the build splits @lion/ui per system, so the tree says what each one costs. server/client/ is the same input as the server reads it (read-only, mirrored, not a second copy you can edit). The generated files are in the tree too, greyed and read-only, with their real sizes; opening one shows the bytes the build wrote. viewer.html only loads that output and the build report beside it. Nothing is bundled in the browser; the in-tab bundler is the sibling rollup tab, kept as the contrast.",preview:"viewer.html",hideTree:["viewer.html","main.js","viewer.css"],hideDeps:!0,generated:{into:"client/dist"},mirror:{"server/client/index.html":"client/index.html","server/client/app.js":"client/app.js","server/client/app-template.js":"client/app-template.js","server/client/styles.css":"client/styles.css"},open:["server/rollup.config.js","client/index.html","client/app.js"],active:"server/rollup.config.js",files:{"viewer.html":['<link rel="stylesheet" href="./viewer.css">',"<h1>A Lion app, built by rollup</h1>","<p>What you see below is a real <code>npm run build</code>: Node, rollup and the actual","@open-wc/building-rollup preset. The numbers are the build report it wrote.</p>",'<p class="build">','  <button id="build" type="button">Run server/build.js</button>','  <span id="build-state"></span>',"</p>",'<pre id="build-log" hidden></pre>','<pre id="report">loading the build report…</pre>','<iframe id="app" title="The built Lion app" hidden></iframe>','<script type="module" src="./main.js"><\/script>'].join(`
`),"main.js":["// The tab shows a build that already happened: packages-node/open-wc-rollup-example is built by Node with","// rollup and the actual @open-wc/building-rollup preset, and its client/dist/ is served next to this page.","// Nothing is bundled here - this loads that output and reads the report the build wrote beside it.","const base = `${location.pathname.split('/lion-playground/')[0]}/`;","const root = `${base}open-wc-rollup`;","const reportEl = document.querySelector('#report');","const frame = document.querySelector('#app');","const buildButton = document.querySelector('#build');","const buildState = document.querySelector('#build-state');","const buildLog = document.querySelector('#build-log');","","function showReport(report) {","  const bundles = report.bundles ?? [];","  reportEl.textContent = [","    `rollup ${report.rollup} + @open-wc/building-rollup ${report.openWcBuildingRollup}`,","    `input ${report.input} -> ${report.output}/`,","    ...bundles.map(item => `${item.name.padEnd(18)} ${(item.bytes / 1024).toFixed(1).padStart(6)} kB  ${item.file}`),","    ...(report.assets ?? []).map(item => `asset               ${(item.bytes / 1024).toFixed(1).padStart(6)} kB  ${item.file}`),","    `lazy                ${((report.lazy?.bytes ?? 0) / 1024).toFixed(1).padStart(6)} kB  in ${report.lazy?.chunks ?? 0} dynamic chunks`,","    `${report.modules} modules, ${report.chunks} chunks`,","  ].join('\\n');","}","","// A rebuild reloads this page (the page re-applies the mode to refetch the tree), so the outcome of the run","// that caused the reload is handed over in sessionStorage - same origin, survives the navigation.","const lastRun = sessionStorage.getItem('open-wc-rollup:last-build');","if (lastRun) {","  sessionStorage.removeItem('open-wc-rollup:last-build');","  buildLog.hidden = false;","  buildLog.textContent = lastRun;","  buildState.textContent = 'rebuilt';","}","","try {","  const response = await fetch(`${root}/build-report.json`, { cache: 'no-store' });","  if (!response.ok) throw new Error(`build-report.json -> ${response.status}`);","  showReport(await response.json());","  frame.src = `${root}/index.html`;","  frame.hidden = false;","} catch (error) {","  reportEl.textContent =","    `No build found (${error.message}).\\n` +","    'Run: cd packages-node/open-wc-rollup-example && npm install && npm run build\\n' +","    'Then reload this tab.';","}","","// Run: only works where a Node can answer (the dev server's /open-wc-rollup/build endpoint). A static","// deploy has no such endpoint, and says so instead of pretending to build.","buildButton.addEventListener('click', async () => {","  buildButton.disabled = true;","  buildState.textContent = 'building…';","  try {","    const response = await fetch(`${root}/build`, { method: 'POST' });","    if (!response.ok) throw new Error(`build endpoint -> ${response.status}`);","    const result = await response.json();","    if (!result.ok) throw new Error(result.log || 'build failed');","    sessionStorage.setItem('open-wc-rollup:last-build', result.log);","    buildState.textContent = 'rebuilt';","    // The page owns the tree: ask it to refetch the generated files (and reload this preview onto them).","    window.parent.postMessage({ type: 'open-wc-rollup:built' }, '*');","  } catch (error) {","    buildLog.hidden = false;","    buildLog.textContent =","      `${error.message}\\n` +","      'No build endpoint on this host - run `npm run build` in packages-node/open-wc-rollup-example.';","    buildState.textContent = 'build failed';","  } finally {","    buildButton.disabled = false;","  }","});"].join(`
`),"viewer.css":["iframe {","  width: 100%;","  min-height: 260px;","  border: 1px solid #ccc;","  border-radius: 4px;","  background: #fff;","}","",".build {","  display: flex;","  align-items: center;","  gap: 0.75rem;","}","","#build {","  font: inherit;","  padding: 0.35rem 0.8rem;","  border: 1px solid #bbb;","  border-radius: 4px;","  background: #f4f4f5;","  cursor: pointer;","}","","#build:disabled {","  cursor: progress;","  opacity: 0.6;","}","","#build-state {","  font: 400 12px/1 ui-monospace, monospace;","  color: #6b6b73;","}","","#build-log {","  max-height: 12rem;","  overflow: auto;","  background: #f4f4f5;","}"].join(`
`),"client/index.html":["<!doctype html>",'<html lang="en">',"  <head>",'    <meta charset="utf-8" />','    <meta name="viewport" content="width=device-width, initial-scale=1" />',"    <title>A Lion app, bundled by rollup</title>",'    <link rel="stylesheet" href="./styles.css" />',"  </head>","  <body>","    <h1>A Lion app, bundled by rollup</h1>","    <p>@lion/ui components, run through the real @open-wc/building-rollup config.</p>","",'    <div id="app"></div>',"","    <!-- client/app.js is the only module the browser loads: everything under it is in the bundle. -->",'    <script type="module" src="./app.js"><\/script>',"  </body>","</html>"].join(`
`),"client/app.js":["/* eslint-disable import/no-extraneous-dependencies -- @lion/ui is this monorepo's own package; it resolves","   through the repo root node_modules, which is the point: the example bundles the Lion in this checkout. */","// Must come before lit is evaluated: it teaches LitElement to adopt the server-rendered shadow roots","// (declarative shadow DOM) instead of re-rendering them.","import '@lit-labs/ssr-client/lit-element-hydrate-support.js';","import { hydrate } from '@lit-labs/ssr-client';","import { render } from 'lit';","","// Two systems of @lion/ui, on purpose: the form side (input, button) and the overlays (dialog, tooltip,","// drawer). Each system ends up in its own chunk (see `manualChunks` in server/rollup.config.js), so the",'// report says what each one costs instead of lumping them into one "lion" number.',"import '@lion/ui/define/lion-input.js';","import '@lion/ui/define/lion-button.js';","import '@lion/ui/define/lion-dialog.js';","import '@lion/ui/define/lion-tooltip.js';","import '@lion/ui/define/lion-drawer.js';","import { appTemplate } from './app-template.js';","","// The same template the server rendered (server/prerender.js): the markup is already there, this either","// hydrates it or renders it from scratch when the page was served without SSR. `hydrate()` is the half of","// @lit-labs/ssr-client that walks lit's part markers; the hydrate support above covers the components'","// shadow roots.","const root = document.querySelector('#app');","const template = appTemplate();","if (root.firstChild) {","  hydrate(template, root);","} else {","  render(template, root);","}"].join(`
`),"client/app-template.js":["import { html } from 'lit';","","// The app's markup, in one place: the browser entry renders it, and server/prerender.js renders the same","// template in Node so the first paint has content (the markup arrives as declarative shadow DOM).","export function greet() {","  const input = document.querySelector('#name');","  const name = input.modelValue;","  document.querySelector('#output').textContent = name ? `Hello, ${name}!` : 'Type a name first.';","}","","export const appTemplate = () => html`",`  <lion-input id="name" label="Your name" .modelValue=\${''}></lion-input>`,"  <p>","    <lion-button @click=${() => greet()}>Greet</lion-button>","  </p>",'  <p id="output">Waiting for a name…</p>',"","  <h2>Overlays</h2>","  <!-- Not a <p>: the html parser closes it before the overlay panels' <div>s, which would take the","       content out of the dialog element and leave OverlayController without a .contentNode. -->",'  <div class="row">',"    <lion-dialog>",'      <lion-button slot="invoker">Open dialog</lion-button>','      <div slot="content" class="panel">',"        <p>A modal dialog, from the overlays system.</p>","        <lion-button @click=${event => event.target.closest('lion-dialog').close()}>Close</lion-button>","      </div>","    </lion-dialog>","","    <lion-tooltip>",'      <lion-button slot="invoker">Hover for a tooltip</lion-button>','      <span slot="content">Rendered in the overlay container, not in this subtree.</span>',"    </lion-tooltip>","","    <lion-drawer>",'      <lion-button slot="invoker">Toggle drawer</lion-button>','      <div slot="content" class="panel">',"        <p>A drawer, same overlay machinery, different placement.</p>","      </div>","    </lion-drawer>","  </div>","`;"].join(`
`),"client/styles.css":["body {","        font: 16px/1.5 system-ui, sans-serif;","        margin: 2rem auto;","        max-width: 32rem;","      }","      #output {","        margin-top: 1rem;","        font-family: ui-monospace, monospace;","      }","","h2 {","  margin-top: 2rem;","}","",".row {","  display: flex;","  flex-wrap: wrap;","  gap: 0.75rem;","}","",".panel {","  padding: 1rem;","  background: #fff;","}"].join(`
`),"server/rollup.config.js":["import { readFileSync } from 'node:fs';","import { createRequire } from 'node:module';","import { VERSION as rollupVersion } from 'rollup';","import { createSpaConfig } from '@open-wc/building-rollup';","import { litSsr } from './rollup-plugin-lit-ssr.js';","","// This file is the build, and it is a server file: rollup and the open-wc preset run in Node, reading","// client/ and writing client/dist/. The browser never sees any of it.","const input = './client/index.html';","","// `OUT_DIR` lets a measurement build a second copy (SSR off / on) next to the normal one; `LIT_SSR=1`","// appends the prerender plugin, which turns the same template into the first paint.","const outputDir = process.env.OUT_DIR ?? 'client/dist';","","// createSpaConfig is the open-wc preset for an app with an index.html entry: it reads the <script",'// type="module"> tags out of the html (@web/rollup-plugin-html), resolves bare imports from node_modules',"// (@rollup/plugin-node-resolve), transpiles what needs it (@rollup/plugin-babel), minifies","// (@rollup/plugin-terser) and writes the hashed bundle back into a built index.html. The preset's own","// plugin list is kept below and only extended - never replaced.","const preset = createSpaConfig({","  input,","  outputDir,","  injectServiceWorker: false,","  developmentMode: false,","});","","// Which subsystem a file of @lion/ui belongs to. The bars in the playground's tree and the report's bundle","// list are these names: lion-core (the base classes and helpers), lion-forms (form-core and everything that","// builds on it), lion-overlays (dialog, drawer, tooltip, the overlay container itself), lion-localize, and","// lion-components for the rest (accordion, calendar, tabs, menu, …).","const LION_SYSTEMS = new Map([","  ['lion-core', ['core', 'helpers']],","  ['lion-localize', ['localize']],","  [","    'lion-forms',","    [","      'form-core',","      'form',","      'form-integrations',","      'input',","      'input-amount',","      'input-amount-dropdown',","      'input-date',","      'input-datepicker',","      'input-email',","      'input-file',","      'input-iban',","      'input-range',","      'input-stepper',","      'input-tel',","      'input-tel-dropdown',","      'fieldset',","      'checkbox-group',","      'radio-group',","      'select',","      'select-rich',","      'listbox',","      'combobox',","      'switch',","      'textarea',","    ],","  ],","  ['lion-overlays', ['overlays', 'dialog', 'drawer', 'tooltip']],","]);","","const lionSystemFor = id => {","  // `exports/define/lion-dialog.js` is a define shim, and it belongs with the thing it defines.","  const define = id.match(/exports\\/define\\/lion-([^/]+)\\.js$/);","  const dir = define ? define[1] : id.match(/\\/packages\\/ui\\/components\\/([^/]+)\\//)?.[1];","  if (dir) {","    for (const [system, dirs] of LION_SYSTEMS) {","      if (dirs.some(candidate => dir === candidate || dir.startsWith(`${candidate}-`)))","        return system;","    }","  }","  // Anything not in a system keeps rollup's own chunking: naming a catch-all here would pull every","  // dynamically imported module that matches nothing (the overlay controller, for one) into it.","  return undefined;","};","","let moduleCount = 0;","","/**"," * Writes what the build actually did next to its output (`client/dist/build-report.json`), so a page can"," * show real numbers instead of a claim about them: versions, the bundles and their sizes, module counts."," * Timings are left out on purpose - they move with the machine and would make two builds of the same code"," * differ."," */","const buildReport = {","  name: 'build-report',","  // `getModuleIds` belongs to the build phase: in `generateBundle` rollup has already handed the graph over.","  buildEnd() {","    moduleCount = [...this.getModuleIds()].length;","  },","  generateBundle(_options, bundle) {","    const require = createRequire(import.meta.url);","    const openWcVersion = JSON.parse(","      readFileSync(require.resolve('@open-wc/building-rollup/package.json'), 'utf8'),","    ).version;","    const chunks = Object.values(bundle).filter(item => item.type === 'chunk');","    const entryChunk = chunks.find(chunk => chunk.isEntry);","    // The split is the point of `manualChunks` below: lion-* is @lion/ui, vendor-* everything else external,",`    // app this app's own code. Their sizes are what "how big is Lion here" actually means.`,"    // Only the named system chunks plus the entry: dynamic-import chunks (one locale each) are not what the","    // first load costs, and listing 35 of them would bury the numbers that matter.","    const isSystemChunk = chunk => chunk.isEntry || /^(lion-|vendor$)/.test(chunk.name ?? '');","    const lazilyLoaded = chunks.filter(chunk => !isSystemChunk(chunk));","    const bundles = chunks","      .filter(isSystemChunk)","      .map(chunk => ({","        name: chunk.isEntry ? 'app' : chunk.name,","        file: chunk.fileName,","        bytes: Buffer.byteLength(chunk.code),","      }))","      .sort((a, b) => b.bytes - a.bytes);","    const report = {","      rollup: rollupVersion,","      openWcBuildingRollup: openWcVersion,","      input,","      output: 'client/dist',","      entry: entryChunk ? entryChunk.fileName : null,","      entryBytes: entryChunk ? Buffer.byteLength(entryChunk.code) : 0,","      bundles,","      modules: moduleCount,","      chunks: chunks.length,","      // What stays off the critical path: every dynamic import the build kept dynamic, and its total.","      lazy: {","        chunks: lazilyLoaded.length,","        bytes: lazilyLoaded.reduce((total, chunk) => total + Buffer.byteLength(chunk.code), 0),","      },","      // Anything the build emitted that is not a chunk - the css the html plugin extracts, mostly. Named so","      // the tree can show them with their size like the bundles.","      assets: Object.values(bundle)","        .filter(item => item.type === 'asset' && item.fileName !== 'build-report.json')","        .map(item => ({ file: item.fileName, bytes: Buffer.byteLength(String(item.source)) })),","    };","","    this.emitFile({","      type: 'asset',","      fileName: 'build-report.json',","      source: JSON.stringify(report, null, 2),","    });","    console.log(","      `built ${report.input} -> ${report.output}/${report.entry} (${report.entryBytes} bytes), ${bundles","        .map(item => `${item.name} ${item.bytes} B`)","        .join(', ')} - ${report.modules} modules, rollup ${report.rollup}, ` +","        `@open-wc/building-rollup ${report.openWcBuildingRollup}`,","    );","  },","};","","export default {","  ...preset,","  input,","  output: {","    ...preset.output,","    // Readable chunk names, so the output folder says which is which.","    chunkFileNames: '[name]-[hash].js',","    manualChunks(id) {","      // Locale files are reached through `import()` (form-core's loader picks one at runtime). Giving them a","      // chunk name would move every locale into that chunk - 35 of them here - and defeat the lazy load: a","      // static number would then be honest about bytes and wrong about what the browser ever fetches.","      if (id.includes('/translations/')) return undefined;","      // The mixin imports the controller dynamically; a chunk name here would drag it back into the eager","      // overlays chunk and defeat exactly that (see OverlayMixin's `loadOverlayController`).","      if (id.endsWith('/overlays/src/OverlayController.js')) return undefined;",'      // Per system, not one "lion" blob: @lion/ui is a monorepo of subsystems (packages/ui/components/<x>),',"      // and a single number hides which of them costs what. A workspace package is reached through the","      // repo's own packages/ folder, not node_modules; a *dependency* reached through that folder's own","      // node_modules (packages/ui/node_modules/@bundled-es-modules/...) is third-party, not Lion.","      if (id.includes('/node_modules/@lion/')) return lionSystemFor(id);","      if (id.includes('/packages/ui/') && !id.includes('/node_modules/')) return lionSystemFor(id);","      if (id.includes('/node_modules/')) return 'vendor';","      return undefined;","    },","  },","  plugins: [...preset.plugins, buildReport, ...(process.env.LIT_SSR === '1' ? [litSsr()] : [])],","};"].join(`
`),"server/prerender.js":["import { readFileSync, writeFileSync } from 'node:fs';","","// Runs the app's template in Node and writes the result into the built index.html, so the first paint has","// content. Invoked by server/rollup-plugin-lit-ssr.js in its own process: the DOM shim installs globals","// (document, window, customElements) and must do so before any component module is evaluated, which is also","// why every import below is dynamic - a static import would hoist above the shim.","const { render } = await import('@lit-labs/ssr/lib/render-with-global-dom-shim.js');","const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');","","// The shim installs window/document/customElements but not the Node constructor on globalThis, and Lion's","// form-core reads Node.DOCUMENT_POSITION_* while its module evaluates.","const { Node: NodeShim } = await import('@lit-labs/ssr-dom-shim');","globalThis.Node ??= NodeShim;","","// The shim copies window's enumerable members onto globalThis but never defines `window` itself, while","// @open-wc/scoped-elements reads window.scopedElementsVersions at module scope.","globalThis.window ??= globalThis;","","// @lit-labs/ssr-dom-shim invokes listeners as `listener(event)`, while the DOM calls them with","// `this` set to the current target. Lion's form controls register methods in their constructor and","// dispatch during it, so without this binding the server render throws on `this === undefined`.","// Upstream fix belongs in the shim; this keeps the experiment honest about where the gap is.","const { EventTarget: EventTargetShim } = await import('@lit-labs/ssr-dom-shim');","const boundListeners = new WeakMap();","const addListener = EventTargetShim.prototype.addEventListener;","const removeListener = EventTargetShim.prototype.removeEventListener;","EventTargetShim.prototype.addEventListener = function addEventListener(type, listener, options) {","  if (typeof listener !== 'function') return addListener.call(this, type, listener, options);","  let perTarget = boundListeners.get(this);","  if (!perTarget) {","    perTarget = new Map();","    boundListeners.set(this, perTarget);","  }","  let perType = perTarget.get(type);","  if (!perType) {","    perType = new Map();","    perTarget.set(type, perType);","  }","  let bound = perType.get(listener);","  if (!bound) {","    bound = listener.bind(this);","    perType.set(listener, bound);","  }","  return addListener.call(this, type, bound, options);","};","EventTargetShim.prototype.removeEventListener = function removeEventListener(type, listener, options) {","  const bound = boundListeners.get(this)?.get(type)?.get(listener) ?? listener;","  return removeListener.call(this, type, bound, options);","};","","// A browser element always has a `children` NodeList; the shim element only gets one once children are","// appended, which happens after the shadow render. Lion's templates read it while rendering, so the","// server would throw where the browser sees an empty list.","const { Element: ElementShim } = await import('@lit-labs/ssr-dom-shim');","if (!('children' in ElementShim.prototype)) {","  Object.defineProperty(ElementShim.prototype, 'children', {","    get() {","      return [];","    },","    configurable: true,","  });","}","","// The definitions are the point of SSR here: the shimmed registry needs to know the elements, otherwise","// <lion-input> renders as an empty tag with no shadow root.","await import('@lion/ui/define/lion-input.js');","await import('@lion/ui/define/lion-button.js');","await import('@lion/ui/define/lion-dialog.js');","await import('@lion/ui/define/lion-tooltip.js');","await import('@lion/ui/define/lion-drawer.js');","","const { appTemplate } = await import('../client/app-template.js');","","const indexPath = process.argv[2];","if (!indexPath) throw new Error('usage: node server/prerender.js <built index.html>');","","const markup = await collectResult(render(appTemplate()));",`const marker = '<div id="app"></div>';`,"const html = readFileSync(indexPath, 'utf8');","if (!html.includes(marker)) {","  throw new Error(`lit-ssr: ${indexPath} has no ${marker} to render into`);","}",'writeFileSync(indexPath, html.replace(marker, `<div id="app">${markup}</div>`));'].join(`
`),"server/rollup-plugin-lit-ssr.js":["import { execFileSync } from 'node:child_process';","import { join } from 'node:path';","import { fileURLToPath } from 'node:url';","","/**"," * Renders the app with @lit-labs/ssr after rollup has written the bundle and injects the markup into the"," * emitted index.html as declarative shadow DOM. A rollup plugin is all this needs to be: rollup's job is"," * done by `writeBundle`, the SSR itself is one `render()` call, and it runs in a child process because the"," * SSR DOM shim installs globals that must not leak into rollup's own process."," */","export function litSsr() {","  return {","    name: 'lit-ssr',","    async writeBundle(outputOptions) {","      const dir = outputOptions.dir;","      if (!dir) throw new Error('lit-ssr: this plugin needs an output.dir');","      const indexPath = join(dir, 'index.html');","      execFileSync(process.execPath, [fileURLToPath(new URL('./prerender.js', import.meta.url)), indexPath], {","        stdio: 'inherit',","      });","      console.log(`lit-ssr: prerendered ${indexPath}`);","    },","  };","}"].join(`
`),"server/build.js":["/* eslint-disable import/no-extraneous-dependencies -- rollup arrives as @open-wc/building-rollup's peer","   rather than a declared dependency (see README: the repo's version linter allows one rollup version), and","   the preset is a devDependency because this build is a dev step. */","import { rollup } from 'rollup';","import config from './rollup.config.js';","","// Runs the build in server/rollup.config.js. Keeping the two apart is the point: the config is the thing you","// read, and this is the three lines that execute it.","const bundle = await rollup(config);","await bundle.write(config.output);","await bundle.close();"].join(`
`)}},rollupNode:{label:"rollup (node)",hint:"node",note:"The same bundler, driven the way a Node program drives it: entry.js and greet.js are read from the in-memory filesystem with fs, handed to Rollup through a plugin, and the bundle is written back with writeFileSync. Nothing here is a browser API — the runner answers fs and the package resolves through the node-demo import map, which now carries rollup.",open:["server/main.js","server/entry.js"],active:"server/main.js",run:{entry:"server/main.js",status:"Bundling server/entry.js…"},files:{"server/main.js":["import { rollup } from 'rollup';","import { readFileSync, writeFileSync } from 'fs';","","// The filesystem is the project, the way it would be under real Node in this directory.","const files = ['server/entry.js', 'server/greet.js'];","const sources = Object.fromEntries(files.map(f => [f, readFileSync(f, 'utf8')]));","","const virtualFs = {","  name: 'in-memory-fs',","  resolveId(id, importer) {","    if (sources[id]) return id;","    if (id.startsWith('.') && importer) {","      const resolved = new URL(id, `file:///${importer}`).pathname.slice(1);","      if (sources[resolved]) return resolved;","    }","    return null;","  },","  load(id) {","    return sources[id] ?? null;","  },","};","","const bundle = await rollup({ input: 'server/entry.js', plugins: [virtualFs] });","const { output } = await bundle.generate({ format: 'es' });","const code = output[0].code;","","writeFileSync('bundle.js', code);","console.log('bundled ' + files.length + ' files -> bundle.js (' + code.length + ' bytes)');","console.log('tree-shaken:', !code.includes('tree-shaken away'));","console.log(code.trim());",""].join(`
`),"server/entry.js":["import { greet } from './greet.js';","","console.log(greet('Node'));",""].join(`
`),"server/greet.js":["export const greet = (name) => 'Hello, ' + name + '!';","","// Never imported: it must not survive the bundle.","export const unused = () => 'tree-shaken away';",""].join(`
`)}},server:{label:"server",hint:"node",note:"server/ is what a server runs: main.js reads server/data.json, writes out.txt, prints to stdout and starts a worker thread that answers with a message. There is no real server — this runs in your browser, against an in-memory filesystem and a dependency-free layer that answers Node’s API (fs, path, process, os, util, events, url, worker_threads); the worker is a real Web Worker. A server has no page, so its result is the console.",open:["server/main.js","server/worker.js"],active:"server/main.js",run:{entry:"server/main.js",status:"Running server/main.js…"},files:{"server/main.js":`import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { Worker } from 'worker_threads';

// Relative paths resolve against the working directory: the project root, under real Node as here.
const data = JSON.parse(readFileSync(join('server', 'data.json'), 'utf8'));
console.log('read server/data.json:', data.message);

writeFileSync('out.txt', data.message.toUpperCase());
console.log('wrote out.txt:', readFileSync('out.txt', 'utf8'));
console.log('in the project root:', readdirSync('.').join(', '));

// A real thread: server/worker.js runs beside this one and answers with a message.
const worker = new Worker(new URL('./worker.js', import.meta.url), { workerData: { value: data.value } });
worker.on('message', message => console.log('worker said', JSON.stringify(message)));
worker.on('error', error => console.error('worker failed:', error.message));
`,"server/worker.js":`import { parentPort, workerData, isMainThread } from 'worker_threads';

parentPort.postMessage({ doubled: workerData.value * 2, inWorker: !isMainThread });
`,"server/data.json":`{
  "message": "hello from the server",
  "value": 21
}
`}},ssr:{label:"ssr",hint:"render + hydrate",note:"One app, two halves. server/render.js renders client/app.js to a string with @lit-labs/ssr and writes it out as the response, with the data it rendered from; the client puts that markup in the page and client/hydrate.js takes over the same components in place, without rendering them again. The server may import client code to render it; the client may not import server code. The server’s stdout and the browser’s console are printed as two sections of the console.",open:["server/render.js","client/app.js","client/hydrate.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",status:"Rendering on the server…"},files:{"server/render.js":`import { readFileSync, writeFileSync } from 'fs';
import { render } from '@lit-labs/ssr';
// \`index.js\` re-exports \`render\` and the element renderers, not the collectors: those live in
// \`lib/render-result.js\`, and since this package has no exports map that subpath is a plain specifier the
// import map already carries.
import { collectResult } from '@lit-labs/ssr/lib/render-result.js';
// The server renders the client's own components: server code may import client code, never the reverse.
import { app } from '../client/app.js';

const data = JSON.parse(readFileSync('server/data.json', 'utf8'));

// What a server does: no document, no mount — a string.
const markup = await collectResult(render(app(data)));
console.log('rendered', markup.length, 'characters of markup:');
console.log(markup);

// The response: the markup, and the data it was rendered from, so the client can take over without a refetch.
writeFileSync(
  'server-generated-index.html',
  '<div id="app">' + markup + '</div>' +
    '<script type="application/json" id="app-data">' + JSON.stringify(data).replace(/</g, '\\\\u003c') + '<\/script>',
);
`,"server/data.json":`{
  "title": "Rendered on the server, hydrated here",
  "field": "Your name",
  "action": "Save"
}
`,"client/app.js":`// One component tree, used by both halves: the server renders it to a string, the client hydrates it.
// The hydrate support has to load before any component is defined, so it comes first.
import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import { html } from 'lit';
import '@lion/ui/define/lion-button.js';
import '@lion/ui/define/lion-input.js';

export const app = data => html\`<h1>\${data.title}</h1>
<lion-input label="\${data.field}"></lion-input>
<lion-button>\${data.action}</lion-button>\`;
`,"client/hydrate.js":`import { hydrate } from '@lit-labs/ssr-client';
import { app } from './app.js';

// The server's markup is already in the page. Hydrating attaches the components to it instead of rendering again.
const data = JSON.parse(document.querySelector('#app-data').textContent);
hydrate(app(data), document.querySelector('#app'));

await customElements.whenDefined('lion-button');
console.log('hydrated: the button in the page is a', document.querySelector('lion-button').constructor.name);
`,"client/styles.css":F}}},it=JSON.parse(document.querySelector("#scoped-polyfill-v0").textContent),_t=JSON.parse(document.querySelector("#scoped-polyfill-v1").textContent),Gt=JSON.parse(document.querySelector("#scoped-polyfill-hybrid").textContent),Yt=JSON.parse(document.querySelector("#scoped-hydrate-declarative-registries").textContent),at=`window.CustomElementRegistryPolyfill = { force: true };
${_t}`,lt=`window.CustomElementRegistryPolyfill = { force: true };
${Gt}`,ie=`import { adoptStyles, isServer } from 'lit';

// The three attributes the 1.x polyfill itself reads off a host to decide "this shadow root wants a
// scoped registry" (it does not care about their values, only that they are present - confirmed against
// its own vendored source, which checks for these three names and never reads a value out of any of them).
// NextScopedElementsMixin stamps these on itself during attachShadow, so no app-level code has to know
// this list exists at all, let alone repeat it in server/render.js on every host.
function polyfillMarkerAttributes() {
  return {
    'polyfill-shadowrootcustomelementregistry': '',
    scopedcustomelementregistry: '',
    'polyfill-scopedcustomelementregistry': '',
  };
}

export function claimScopedRegistry(root, registry) {
  if (!root || !registry || root.customElementRegistry) return false;
  if (typeof registry.initialize !== 'function') return false;
  registry.initialize(root);
  return true;
}

export function supportsScopedRegistryV0() {
  return Boolean(globalThis.ShadowRoot?.prototype.createElement && globalThis.ShadowRoot?.prototype.importNode);
}
export function supportsScopedRegistryV1() {
  if (supportsScopedRegistryV0()) return false;
  const proto = globalThis.Element?.prototype;
  return Boolean(proto && typeof Object.getOwnPropertyDescriptor(proto, 'customElementRegistry')?.get === 'function');
}
export function supportsScopedRegistry() {
  return supportsScopedRegistryV0() || supportsScopedRegistryV1();
}
function scopedCreationScope(registry) {
  return {
    createElement(tagName) { return document.createElement(tagName, { customElementRegistry: registry }); },
    importNode(node, deep = true) {
      return document.importNode(node, deep ? { customElementRegistry: registry } : { selfOnly: true, customElementRegistry: registry });
    },
  };
}
function scopedRegistryInit(registry) {
  if (supportsScopedRegistryV1()) return { customElementRegistry: registry };
  if (supportsScopedRegistryV0()) return { customElements: registry, registry };
  return {};
}

export function NextScopedElementsMixin(Base) {
  return class extends Base {
    static scopedElements;
    static __registry;
    get registry() { return this.constructor.__registry; }
    set registry(value) { this.constructor.__registry = value; }
    constructor(...args) {
      super(...args);
      // Not isServer: in @lit-labs/ssr's own browser-worker sandbox (this demo's "server" mode runs
      // inside a worker shimmed to look enough like a browser for the ssr-dom-shim's own needs), lit's
      // isServer reads false even while this constructor is running as part of an actual SSR render
      // pass - there is no real Node process to detect. !this.shadowRoot is reliable either way: real
      // SSR and this sandbox both construct a bare instance with no shadow root at all (nothing to
      // upgrade), while a real browser hydrating an existing declarative shadow root already has one
      // attached by the HTML parser *before* this constructor runs - that is the one case this must NOT
      // run for, since attachShadow (below) claims that root through DSR-aware logic instead.
      if (!this.shadowRoot && !this.registry) {
        // Marks this host so a hydration-side polyfill workaround (see
        // scoped-registry-hybrid-polyfill/src/hydrate-declarative-registries.js) can find it: a
        // polyfill has no hook into the native HTML parser, so it cannot read back
        // 'shadowrootcustomelementregistry' (the <template> attribute is gone by the time any JS runs) -
        // it needs a marker that survives on the HOST element itself instead. setAttribute here runs
        // during SSR (this branch only), so it is serialized out by @lit-labs/ssr's generic
        // renderAttributes() like any other attribute - no renderer patch needed for this one.
        this.setAttribute('data-scoped-registry-host', '');
        // Per CLASS, not per instance: registry is backed by a static field (static __registry +
        // this.constructor.__registry, above) - that was the design from the start, matching
        // attachShadow's own "if (!this.registry)" guard below. Every instance of the SAME class shares
        // one registry and pays the define()/finalize() cost exactly once; only a DIFFERENT class (a
        // different package's own implementation under the same tag name, the actual two-packages case)
        // needs its own. Omitting this guard - which an earlier revision of this constructor branch did -
        // silently rebuilt a fresh registry, and redefined every scoped tag on it, on EVERY construction
        // of the SAME class; harmless for a one-off demo card, wasteful for anything instantiated more than
        // once.
        this.registry = new CustomElementRegistry();
        for (const [tag, klass] of Object.entries(this.constructor.scopedElements || {})) {
          this.defineScopedElement(tag, klass);
          // @lit-labs/ssr decides whether a hyphenated tag is a custom element AT ALL (the opcode it
          // builds the first time it ever parses this template) by checking the GLOBAL registry at that
          // one moment - it has no host, and so no scoped registry, to consult yet. A tag that is ONLY
          // ever defined on a per-instance registry (immediately above) is therefore invisible to that
          // check and renders as plain, unprocessed markup - no shadow root at all. Registering it
          // globally too (first come, first served, same as before this patch) is what makes @lit-labs/ssr
          // treat the tag as a custom element in the first place; which CLASS it actually resolves to
          // per host is what the render-value.js patch (patches/@lit-labs+ssr+*.patch) decides instead.
          if (!customElements.get(tag)) customElements.define(tag, klass);
        }
      }
    }
    defineScopedElement(tagName, klass) {
      if (!this.registry.get(tagName)) this.registry.define(tagName, klass);
    }
    attachShadow(options) {
      const { scopedElements } = this.constructor;
      const declarativeRoot = !isServer ? this.shadowRoot : null;
      if (declarativeRoot) {
        // Hydration only ever supports v1: v0 (Chrome's original, long-dead experimental draft) never
        // had declarative shadow DOM at all - there is no real browser combination of "v0 registry" +
        // "DSD" to hydrate against, so there is nothing to keep working here. supportsScopedRegistry()
        // (v0 || v1) stays for the NON-declarative branch below, which a v0 browser could still use for
        // a freshly-created (non-hydrating) shadow root.
        const rootRegistry = declarativeRoot.customElementRegistry;
        if (rootRegistry) this.registry = rootRegistry;
        else if (!this.registry) this.registry = supportsScopedRegistryV1() ? new CustomElementRegistry() : customElements;
        if (this.registry && !rootRegistry) claimScopedRegistry(declarativeRoot, this.registry);
        for (const [tag, klass] of Object.entries(scopedElements ?? {})) this.defineScopedElement(tag, klass);
        return declarativeRoot;
      }
      if (!this.registry) {
        this.registry = supportsScopedRegistry() ? new CustomElementRegistry() : customElements;
        for (const [tag, klass] of Object.entries(scopedElements ?? {})) this.defineScopedElement(tag, klass);
      }
      // Stamped here, once, generically - not by server/render.js splicing a string onto markup it did not
      // otherwise touch. Every host built with this mixin gets the polyfill markers on itself automatically,
      // on the server, before the markup is ever serialized - an app importing the mixin gets this for free.
      if (isServer) for (const [name, value] of Object.entries(polyfillMarkerAttributes())) this.setAttribute(name, value);
      return Element.prototype.attachShadow.call(this, { ...options, ...scopedRegistryInit(this.registry) });
    }
    createRenderRoot() {
      const { shadowRootOptions, elementStyles } = this.constructor;
      const root = this.attachShadow(shadowRootOptions ?? { mode: 'open' });
      if (supportsScopedRegistryV1()) this.renderOptions.creationScope = scopedCreationScope(this.registry ?? null);
      else if (supportsScopedRegistryV0()) this.renderOptions.creationScope = root;
      if (root instanceof ShadowRoot) {
        adoptStyles(root, elementStyles);
        this.renderOptions.renderBefore ??= root.firstChild;
      }
      return root;
    }
  };
}
`,pe=`import { LitElement, html } from 'lit';
import { ScopedElementsMixin as CurrentScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';

export class ChildEl extends LitElement {
  render() { return html\`<span data-testid="child">child ok</span>\`; }
}
export class CurrentHostEl extends CurrentScopedElementsMixin(LitElement) {
  static scopedElements = { 'demo-ssr-child': ChildEl };
  render() { return html\`<div data-testid="host">current (@open-wc/scoped-elements) host: <demo-ssr-child></demo-ssr-child></div>\`; }
}
customElements.define('demo-ssr-child', ChildEl);
customElements.define('demo-ssr-current-host', CurrentHostEl);
`,ue=`import { render } from '@lit-labs/ssr';
import { collectResult } from '@lit-labs/ssr/lib/render-result.js';
import { html } from 'lit';
import { writeFileSync } from 'fs';
import '../client/app.js';

const markup = await collectResult(render(html\`<demo-ssr-current-host></demo-ssr-current-host>\`));
console.log('rendered', markup.length, 'characters of declarative-shadow-DOM markup:');
console.log(markup);
writeFileSync('server-generated-index.html', markup);
`,ct=`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the platform upgraded it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
);
`;m.scopedA={label:"scoped a",hint:"old polyfill + @open-wc/scoped-elements",note:"Baseline - what every @lion/ui page running today does. @open-wc/scoped-elements ScopedElementsMixin (what the published @lion/ui also implements) speaks only the 0.x contract: the registry is created with attachShadow({ customElements }) and read back off the shadow root. server/render.js server-renders the declarative shadow DOM with @lit-labs/ssr; client/hydrate.js reports what the browser, running the 0.x polyfill, did with it.",open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v0.js"],status:"Rendering with the 0.x polyfill…"},files:{"client/polyfill-v0.js":it,"client/core-scoped-elements.js":ie,"client/app.js":pe,"server/render.js":ue,"client/hydrate.js":ct,"client/styles.css":F}};m.scopedB={label:"scoped b",hint:"new polyfill + @open-wc/scoped-elements — avoid",note:"The scenario to avoid: the redesigned (spec 1.x) scoped-custom-element-registry polyfill, forced, under the SAME unmodified @open-wc/scoped-elements mixin as scoped a. That mixin always builds a 0.x-shaped attachShadow({ customElements, registry }) call; under the 1.x polyfill the resulting root has no importNode, and lit-html throws the moment it has to clone the child into it. Open the preview console (output below) to see the real error.",open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v1-forced.js"],status:"Rendering with the 1.x polyfill, forced…"},files:{"client/polyfill-v1-forced.js":at,"client/core-scoped-elements.js":ie,"client/app.js":pe,"server/render.js":ue,"client/hydrate.js":`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the platform tried to upgrade it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
  '— check the console for a TypeError on importNode.',
);
`,"client/styles.css":F}};m.scopedC={label:"recommended",hint:"patched polyfill + NextScopedElementsMixin — the ideal state",note:`The complete picture, as a component that actually looks like one: a card (slotted heading/content, an accessible faux-nested link + button) built with NextScopedElementsMixin under the hybrid-PATCHED 1.x polyfill. card-a and card-b both scope the SAME tag name, action-button, to a DIFFERENT class each - the two-packages-same-tag-name case: nothing in the markup says which is which, only each card's own scopedElements static does. A current-card, built with the SAME markup but @open-wc/scoped-elements, is on the same page for contrast - it still breaks. The scoping itself is now patched end to end: @lit-labs/ssr had no concept of a scoped registry at all - it resolved (and cached, forever, per template) every custom element tag against the one GLOBAL customElements.get(), never against whichever host's own scoped registry it was nested under, so card-a and card-b's action-button always came out as whichever class defined that tag name FIRST, server-side. patches/@lit-labs+ssr+4.1.0.patch (patch-package, applied automatically on install) fixes three spots in render-value.js/element-renderer.js/lit-element-renderer.js so each host's own registry wins server-side. Open the server stdout: card-a and card-b now render DIFFERENT shadow content (1392 vs 1394 chars) - the split is real on the server, not just claimed after hydration. This page now also shows a second pair, card-a-ssg/card-b-ssg (client/app-ssg.js), that is never hydrated at all: client/hydrate.js never imports that file, so the browser never learns those two tag names and never upgrades them - the server's declarative shadow DOM is the final output, forever, zero client JS. That pair sidesteps the one gap the hydrated pair still has: a real browser (or the polyfill loaded here) has no way to attach a per-shadow-root CustomElementRegistry at PARSE time, so the native upgrade process for demo-card-a/demo-card-b resolves their action-button against the single global registry before any of this page's own JS runs, and card-b still shows "(impl A)" once hydrated - a v1-spec/polyfill gap, not something another @lit-labs/ssr patch can fix. The SSG pair never hits that gap, because it is never upgraded at all.`,open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v0.js"],status:"Rendering with the 0.x polyfill…"},files:{"client/polyfill-v0.js":it,"client/core-scoped-elements.js":ie,"client/app.js":pe,"server/render.js":ue,"client/hydrate.js":ct,"client/styles.css":F}};m.scopedB={label:"scoped b",hint:"new polyfill + @open-wc/scoped-elements — avoid",note:"The scenario to avoid: the redesigned (spec 1.x) scoped-custom-element-registry polyfill, forced, under the SAME unmodified @open-wc/scoped-elements mixin as scoped a. That mixin always builds a 0.x-shaped attachShadow({ customElements, registry }) call; under the 1.x polyfill the resulting root has no importNode, and lit-html throws the moment it has to clone the child into it. Open the preview console (output below) to see the real error.",open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v1-forced.js"],status:"Rendering with the 1.x polyfill, forced…"},files:{"client/polyfill-v1-forced.js":at,"client/core-scoped-elements.js":ie,"client/app.js":pe,"server/render.js":ue,"client/hydrate.js":`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the platform tried to upgrade it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
  '— check the console for a TypeError on importNode.',
);
`,"client/styles.css":F}};m.scopedC={label:"recommended",hint:"patched polyfill + NextScopedElementsMixin — the ideal state",note:"The complete picture, as a component that actually looks like one: a card (slotted heading/content, an accessible faux-nested link + button) built with NextScopedElementsMixin under the hybrid-PATCHED 1.x polyfill. card-a and card-b both scope the SAME tag name, action-button, to a DIFFERENT class each - the two-packages-same-tag-name case: nothing in the markup says which is which, only each card's own scopedElements static does. A current-card, built with the SAME markup but @open-wc/scoped-elements, is on the same page for contrast - it still breaks. This is patched now: @lit-labs/ssr had no concept of a scoped registry at all - it resolved (and cached, forever, per template) every custom element tag against the one GLOBAL customElements.get(), never against whichever host's own scoped registry it was nested under, so card-a and card-b's action-button always came out as whichever class defined that tag name FIRST, server-side. patches/@lit-labs+ssr+4.1.0.patch (patch-package, applied automatically on install) fixes three spots: render-value.js now re-resolves the constructor per render against the current host's own registry when it has one, and stamps shadowrootcustomelementregistry on the <template> so a NATIVELY supporting browser leaves that root's registry null instead of global; element-renderer.js now passes that resolved class through instead of letting the renderer silently re-derive it from the global registry; lit-element-renderer.js actually instantiates it. Open the server stdout for this run: card-a and card-b now render DIFFERENT shadow content - the split is real on the server now, not just claimed after hydration. The remaining gap - no polyfill can hook the native HTML parser, so shadowrootcustomelementregistry does nothing under a FORCED polyfill like this scenario - is now closed too, at the hydration layer instead of the parser layer: client/hydrate.js detaches each scoped host's shadow content BEFORE importing app.js (so the global customElements.define() it does for action-button cannot reach it), then reattaches with a fresh, correctly-scoped CustomElementRegistry per host (packages-node/scoped-registry-hybrid-polyfill/src/hydrate-declarative-registries.js) - card-b now resolves to ActionButtonB even under this forced, pre-DSD-registry polyfill.",open:["client/app.js","client/app-ssg.js","client/core-scoped-elements.js","server/render.js","client/hydrate.js","client/hydrate-declarative-registries.js"],active:"client/app.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-hybrid-forced.js"],status:"Rendering current/card-a/card-b/card-a-ssg/card-b-ssg with the patched 1.x polyfill, forced…"},files:{"client/polyfill-hybrid-forced.js":lt,"client/core-scoped-elements.js":ie,"client/app.js":`import { LitElement, html, css } from 'lit';
import { ScopedElementsMixin as CurrentScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
import { NextScopedElementsMixin } from './core-scoped-elements.js';

// Two implementations of the SAME tag name ('action-button', below) - standing in for pkg-a's and pkg-b's
// own button, each styling and labelling itself differently so the rendered page actually shows which one
// a given card resolved to, not just a log line.
export class ActionButtonA extends LitElement {
  static styles = css\`button { background: #2b6cb0; color: #fff; border: 0; border-radius: 4px; padding: 0.4rem 0.8rem; font: inherit; cursor: pointer; }\`;
  render() { return html\`<button part="button" data-testid="action-button"><slot></slot> (impl A)</button>\`; }
}
export class ActionButtonB extends LitElement {
  static styles = css\`button { background: #9c4221; color: #fff; border: 0; border-radius: 999px; padding: 0.4rem 0.8rem; font: inherit; cursor: pointer; }\`;
  render() { return html\`<button part="button" data-testid="action-button"><slot></slot> (impl B)</button>\`; }
}
// All three cards' render() calls go through the SAME shared template function (cardTemplate, below) -
// one shared template literal identity, one opcode cache entry in @lit-labs/ssr (see the patch's own
// comment on render-value.js for why that caching exists). That first-ever opcode build is what decides,
// once, forever, whether 'action-button' is even TREATED as a custom element at all; if the FIRST card to
// render happens to be current-card (whose mixin, from @open-wc, never registers anything on the real
// global registry server-side), the answer gets baked in as "no" before either of the other two cards gets
// a chance to make it "yes" in their own constructor (see NextScopedElementsMixin's constructor, above).
// Registering SOMETHING under the tag name here, at module load, before any card ever constructs, removes
// the render-order dependency; which class each host's shadow root actually resolves to is decided per
// render by the host's own scoped registry (the render-value.js patch), not by this placeholder.
customElements.get('action-button') || customElements.define('action-button', ActionButtonA);
// A real browser (and @lit-labs/ssr-dom-shim's HTMLElement, which mirrors this on purpose) refuses "new"
// on ANY custom element class that was never itself passed through customElements.define, under ANY tag
// name - a genuine platform restriction, not something this demo's own code enforces. ActionButtonA just
// got that for free (the line above); ActionButtonB never does unless it is *also* registered somewhere -
// under its own placeholder tag, never 'action-button' itself, so this does not reintroduce the very
// collision the two-packages scenario exists to demonstrate.
customElements.get('action-button-b-impl') || customElements.define('action-button-b-impl', ActionButtonB);

// The card's own styles: a real link's ::after stretched over the whole card makes the WHOLE card
// clickable without nesting a button inside an anchor (invalid HTML, and a screen reader trap) - the
// action-button stays a plain sibling in the light DOM, raised above the stretched link with z-index so
// it is independently clickable, not "nested" in the accessibility tree even though it looks nested.
// The "setup" slot is the one thing that differs card to card and matters for THIS demo (which mixin, which
// implementation it resolved action-button to, hydrated vs never-hydrated) - a coloured pill rather than a
// caption, so the four cards read at a glance instead of requiring the prose above them. Its accent colour
// comes from a custom property set on the slotted element itself (server/render.js, light DOM, per card) -
// custom properties pierce the shadow boundary, so one shared stylesheet still lets every card pick its own.
const cardStyles = css\`
  .card {
    position: relative; max-width: 24rem; padding: 1.25rem; border: 1px solid #e2e8f0; border-radius: 12px;
    background: #fff; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06), 0 1px 1px rgba(15, 23, 42, 0.04);
    transition: box-shadow 0.15s ease, transform 0.15s ease;
  }
  .card:hover { box-shadow: 0 4px 12px rgba(15, 23, 42, 0.1); transform: translateY(-1px); }
  .card-heading { margin: 0.6rem 0 0.4rem; font-size: 1.05rem; font-weight: 600; }
  .card-heading ::slotted(a) { color: inherit; text-decoration: none; }
  .card-heading ::slotted(a)::after { content: ''; position: absolute; inset: 0; z-index: 1; }
  .card-content { margin: 0 0 0.85rem; color: #4b5563; font-size: 0.92rem; line-height: 1.4; }
  .card-action { position: relative; z-index: 2; }
  ::slotted([slot='setup']) {
    display: inline-block; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.02em;
    padding: 0.2rem 0.55rem; border-radius: 999px; color: var(--setup-accent, #475569);
    background: color-mix(in srgb, var(--setup-accent, #475569) 12%, transparent);
  }
\`;
const cardTemplate = () => html\`
  <article class="card">
    <slot name="setup"></slot>
    <h2 class="card-heading"><slot name="heading"></slot></h2>
    <div class="card-content"><slot name="content"></slot></div>
    <action-button class="card-action">Read more</action-button>
  </article>
\`;

export class CurrentCardEl extends CurrentScopedElementsMixin(LitElement) {
  static scopedElements = { 'action-button': ActionButtonA };
  static styles = cardStyles;
  render() { return cardTemplate(); }
}
export class CardAEl extends NextScopedElementsMixin(LitElement) {
  static scopedElements = { 'action-button': ActionButtonA };
  static styles = cardStyles;
  render() { return cardTemplate(); }
}
export class CardBEl extends NextScopedElementsMixin(LitElement) {
  static scopedElements = { 'action-button': ActionButtonB };
  static styles = cardStyles;
  render() { return cardTemplate(); }
}
customElements.get('demo-current-card') || customElements.define('demo-current-card', CurrentCardEl);
customElements.get('demo-card-a') || customElements.define('demo-card-a', CardAEl);
customElements.get('demo-card-b') || customElements.define('demo-card-b', CardBEl);
export { cardStyles, cardTemplate };
`,"client/app-ssg.js":`import { LitElement, html } from 'lit';
import { NextScopedElementsMixin } from './core-scoped-elements.js';
import { ActionButtonA, ActionButtonB, cardStyles, cardTemplate } from './app.js';

// Same two-packages-same-tag-name scoping as card-a/card-b (app.js) - action-button mapped to a
// DIFFERENT class per card - just never hydrated. The server-side resolution (patches/@lit-labs+ssr+
// *.patch) is exactly as real here as it is for the hydrated pair; the only difference is what happens
// (nothing) once this markup reaches the browser.
export class CardAStaticEl extends NextScopedElementsMixin(LitElement) {
  static scopedElements = { 'action-button': ActionButtonA };
  static styles = cardStyles;
  render() { return cardTemplate(); }
}
export class CardBStaticEl extends NextScopedElementsMixin(LitElement) {
  static scopedElements = { 'action-button': ActionButtonB };
  static styles = cardStyles;
  render() { return cardTemplate(); }
}
customElements.get('demo-card-a-ssg') || customElements.define('demo-card-a-ssg', CardAStaticEl);
customElements.get('demo-card-b-ssg') || customElements.define('demo-card-b-ssg', CardBStaticEl);
`,"server/render.js":`import { render } from '@lit-labs/ssr';
import { collectResult } from '@lit-labs/ssr/lib/render-result.js';
import { html } from 'lit';
import { writeFileSync } from 'fs';
import '../client/app.js';
import '../client/app-ssg.js';

// Import, render, write - nothing else. The polyfill markers used to be spliced onto this markup by hand,
// string-replace-style, right here; they are no longer this file's problem, because
// NextScopedElementsMixin stamps them on itself during its own attachShadow now (see
// core-scoped-elements.js) - any host built with that mixin gets this for free, this file included.
// (lit-html's tag position cannot be an expression - \${tag} there is a parse error, not a runtime one -
// so this is five literal templates, not one template with the tag name filled in.)
const currentMarkup = await collectResult(render(html\`
  <demo-current-card>
    <span slot="setup" style="--setup-accent:#64748b">@open-wc/scoped-elements (unmodified) · action-button → impl A</span>
    <a slot="heading" href="#">current card (@open-wc/scoped-elements)</a>
    <p slot="content">Rendered on the server, hydrated in the browser.</p>
  </demo-current-card>
\`));
const cardAMarkup = await collectResult(render(html\`
  <demo-card-a>
    <span slot="setup" style="--setup-accent:#2b6cb0">NextScopedElementsMixin · hydrated · action-button → impl A</span>
    <a slot="heading" href="#">card a - hydrated (action-button = ActionButtonA)</a>
    <p slot="content">Rendered on the server, hydrated in the browser.</p>
  </demo-card-a>
\`));
const cardBMarkup = await collectResult(render(html\`
  <demo-card-b>
    <span slot="setup" style="--setup-accent:#9c4221">NextScopedElementsMixin · hydrated · action-button → impl B</span>
    <a slot="heading" href="#">card b - hydrated (action-button = ActionButtonB)</a>
    <p slot="content">Rendered on the server, hydrated in the browser.</p>
  </demo-card-b>
\`));
// Same two classes, same scoped tag name, same server-side resolution - the ONLY difference from card-a/
// card-b above is that client/hydrate.js never imports client/app-ssg.js, so these two tags are never
// defined in the browser at all: no upgrade, no Lit instance, the server's own declarative shadow DOM is
// the final, permanent output.
const cardASsgMarkup = await collectResult(render(html\`
  <demo-card-a-ssg>
    <span slot="setup" style="--setup-accent:#2b6cb0">NextScopedElementsMixin · zero client JS (SSG) · action-button → impl A</span>
    <a slot="heading" href="#">card a - SSG, no hydration (action-button = ActionButtonA)</a>
    <p slot="content">Rendered on the server. Never hydrated - this is the final HTML.</p>
  </demo-card-a-ssg>
\`));
const cardBSsgMarkup = await collectResult(render(html\`
  <demo-card-b-ssg>
    <span slot="setup" style="--setup-accent:#9c4221">NextScopedElementsMixin · zero client JS (SSG) · action-button → impl B</span>
    <a slot="heading" href="#">card b - SSG, no hydration (action-button = ActionButtonB)</a>
    <p slot="content">Rendered on the server. Never hydrated - this is the final HTML.</p>
  </demo-card-b-ssg>
\`));
console.log('rendered current-card:', currentMarkup.length, 'chars of declarative shadow DOM');
console.log('rendered card-a (hydrated):', cardAMarkup.length, 'chars of declarative shadow DOM');
console.log('rendered card-b (hydrated):', cardBMarkup.length, 'chars of declarative shadow DOM');
console.log('rendered card-a-ssg (no hydration):', cardASsgMarkup.length, 'chars of declarative shadow DOM');
console.log('rendered card-b-ssg (no hydration):', cardBSsgMarkup.length, 'chars of declarative shadow DOM');
writeFileSync(
  'server-generated-index.html',
  currentMarkup + '\\n' + cardAMarkup + '\\n' + cardBMarkup + '\\n' + cardASsgMarkup + '\\n' + cardBSsgMarkup,
);
`,"client/hydrate-declarative-registries.js":Yt,"client/hydrate.js":`import { detachScopedShadowRoots, reattachWithScopedRegistry } from './hydrate-declarative-registries.js';

// Phase 1 MUST run before 'client/app.js' is ever imported: that module's own top-level code calls
// customElements.define('action-button', ActionButtonA) as its very first side effect (see app.js's own
// comment on why), and once that runs, every matching element still connected to the document upgrades
// synchronously - there is no undo. Detaching first is what makes phase 2 able to give card-a and card-b
// their own, correctly-scoped registry instead of both ending up on the global one.
const pending = detachScopedShadowRoots(document);

const { ActionButtonA, ActionButtonB } = await import('./app.js');

// Phase 2: now that the real classes exist, give each detached host back its shadow content, freshly
// re-parsed inside a registry that only knows about ITS OWN action-button class - see
// hydrate-declarative-registries.js's own header comment for why re-parsing (not just reinserting the
// original nodes) is the part that actually matters.
reattachWithScopedRegistry(pending, tagName => ({
  'demo-card-a': { 'action-button': ActionButtonA },
  'demo-card-b': { 'action-button': ActionButtonB },
})[tagName]);

// NextScopedElementsMixin's own attachShadow claims the already-rendered declarative shadow root the
// moment a card upgrades - that upgrade is what importing app.js (above) triggers for its side effect
// (customElements.define). What makes that upgrade resolve to the RIGHT class per host, under a forced
// polyfill with no native per-shadow-root registry support, is the detach/reattach above - without it
// this reports card-b resolving to ActionButtonA, same as the note below used to say was unfixable.
const resolvedActionButton = async selector => {
  await customElements.whenDefined(selector);
  const host = document.querySelector(selector);
  const button = host?.shadowRoot?.querySelector('action-button');
  return {
    hostShadow: host?.shadowRoot ? '(claimed, ' + host.shadowRoot.innerHTML.length + ' chars)' : '(none)',
    buttonText: button?.shadowRoot ? button.shadowRoot.textContent.trim() : '(no shadow root - not upgraded as a scoped element)',
  };
};
console.log('current-card action-button:', JSON.stringify(await resolvedActionButton('demo-current-card')));
console.log('card-a action-button:', JSON.stringify(await resolvedActionButton('demo-card-a')));
console.log('card-b action-button:', JSON.stringify(await resolvedActionButton('demo-card-b')));
// The SSG pair (demo-card-a-ssg / demo-card-b-ssg): this file never imports client/app-ssg.js, so
// customElements.get() for either tag comes back undefined - the browser was never told these tag names
// exist, so it never upgraded them, so the server's own declarative shadow DOM is still sitting there
// completely untouched. Read directly below (not through whenDefined, which would hang forever for a tag
// nobody ever defines) - this is the proof that it survived, not an assumption.
const readStaticShadow = selector => {
  const host = document.querySelector(selector);
  const button = host?.shadowRoot?.querySelector('action-button');
  return {
    tagDefined: customElements.get(selector) !== undefined,
    hostShadow: host?.shadowRoot ? '(' + host.shadowRoot.innerHTML.length + ' chars, server-rendered, never touched by JS)' : '(none)',
    buttonText: button?.shadowRoot ? button.shadowRoot.textContent.trim() : '(no shadow root)',
  };
};
console.log('card-a-ssg action-button:', JSON.stringify(readStaticShadow('demo-card-a-ssg')));
console.log('card-b-ssg action-button:', JSON.stringify(readStaticShadow('demo-card-b-ssg')));
`,"client/styles.css":F}};m.scopedD={label:"scoped d",hint:"patched polyfill + @open-wc/scoped-elements — narrower fix",note:'A fourth angle on scoped b: the SAME unmodified @open-wc/scoped-elements mixin, but under the patched 1.x polyfill (packages-node/scoped-registry-hybrid-polyfill) rather than a patched mixin. Reading the 1.x polyfill source turned up an asymmetry: `attachShadow` already aliases the 0.x `registry`/`customElements` option keys to `customElementRegistry` - `importNode`, `createElement` and `createElementNS` did not get the same aliasing, so the unmodified mixin building `importNode(node, { registry })` silently used the document global registry instead of the scoped one. Adding that alias to those three methods alone (not rewriting the mixin) is enough for this specific failure to go away - see that package README for the measured limits of this narrower fix, and compare with "recommended" for why the mixin still has to change too.',open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-hybrid-forced.js"],status:"Rendering with the hybrid-patched 1.x polyfill, forced…"},files:{"client/polyfill-hybrid-forced.js":lt,"client/core-scoped-elements.js":ie,"client/app.js":pe,"server/render.js":ue,"client/hydrate.js":`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the hybrid-patched polyfill tried to upgrade it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
  '— compare with scoped b: the same mixin, the unpatched polyfill.',
);
`,"client/styles.css":F}};m.scopeIdea={label:"@scope idea",hint:"light DOM + @scope — dedup cost, measured live",note:`Follow-up to "recommended": that tab's cards each carry their own shadow root and their own copy of cardStyles (measured: 1199 bytes unique -> 5995 bytes once duplicated across 5 cards, ~99% of which gzip recovers on the wire - so the real cost is parse time and per-root CSSOM memory, not bandwidth). This tab builds the SAME visual card two ways - one shadow root + inline <style> per instance (today's DSD reality) vs light DOM + one shared <style> scoped with native @scope (:scope selector limits the rule set to matching subtrees, no DOM boundary needed) - and benchmarks both live for N = 5, 50 and 200 instances: construction time, serialized bytes, and document stylesheet count. Open the output below for the numbers this browser actually produced, not an estimate.`,open:["client/index.html","client/main.js"],active:"client/main.js",files:{"client/index.html":['<link rel="stylesheet" href="./styles.css">',"<h1>Shadow-DOM style duplication vs light-DOM + @scope</h1>","<p>Live benchmark, running in this browser now (the table below <em>is</em> the output, not a hidden console): for N = 5, 50 and 200 card instances, real construction time, real serialized bytes, real stylesheet count, for both approaches.</p>",'<h2 class="preview-heading">Live preview — same markup, same CSS, two different roots</h2>',"<p>One real &lt;shadow-card&gt; and one real &lt;scope-card&gt;, rendered right here (not removed, unlike the benchmark instances below). Pixel-identical by design — the difference is invisible on purpose, which is the whole point.</p>",'<div id="preview" class="card-preview"></div>','<table id="results" class="bench-results"><thead><tr><th>N</th><th>approach</th><th>time (ms)</th><th>bytes</th><th>stylesheets</th></tr></thead><tbody></tbody></table>','<p id="bench-note" class="bench-note"></p>','<div id="bench" hidden></div>','<script type="module" src="./main.js"><\/script>',""].join("\\n"),"client/main.js":`// Same visual card as the "recommended" tab's cardStyles/cardTemplate, trimmed to what this
// comparison needs. Two implementations of the identical markup+CSS:
//   ShadowCard — attaches its OWN shadow root and its OWN <style> copy, every instance (today's reality).
//   ScopeCard  — renders to LIGHT dom; one shared <style>, scoped with native @scope, installed once.
// CARD_CSS below is intentionally identical for both sides — the fancy styling (gradient rail, hover
// lift, pill button, host-tag badge) proves the two approaches are visually indistinguishable, not a
// cosmetic add-on. The badge text differs only via a CSS tag selector, never via markup, so
// cardMarkup() below stays byte-for-byte the same string for both sides (what the benchmark measures).
const CARD_CSS = \`
  .card { position: relative; max-width: 24rem; padding: 1.35rem 1.4rem 1.2rem; border: 1px solid #e7e9f3;
    border-radius: 16px; background: linear-gradient(180deg, #ffffff 0%, #fbfbff 100%); overflow: hidden;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05), 0 8px 20px -12px rgba(76, 29, 149, 0.18);
    transition: transform 0.18s ease, box-shadow 0.18s ease; }
  .card::before { content: ''; position: absolute; inset: 0 0 auto 0; height: 4px;
    background: linear-gradient(90deg, #6366f1, #06b6d4); }
  .card:hover { transform: translateY(-3px); box-shadow: 0 2px 4px rgba(15, 23, 42, 0.06), 0 16px 28px -14px rgba(76, 29, 149, 0.28); }
  .card-heading { margin: 0.75rem 0 0.4rem; font-size: 1.08rem; font-weight: 700; color: #1e1b3a;
    display: flex; align-items: center; gap: 0.45rem; }
  .card-heading::before { content: '◆'; color: #6366f1; font-size: 0.7rem; }
  .card-content { margin: 0 0 1rem; color: #5b5f73; font-size: 0.92rem; line-height: 1.5; }
  button { background: linear-gradient(135deg, #6366f1, #4f46e5); color: #fff; border: 0; border-radius: 999px;
    padding: 0.45rem 1.1rem; font: inherit; font-weight: 600; font-size: 0.85rem; cursor: pointer;
    box-shadow: 0 4px 10px -4px rgba(79, 70, 229, 0.55); transition: transform 0.15s ease, box-shadow 0.15s ease; }
  button:hover { transform: translateY(-1px); box-shadow: 0 6px 14px -4px rgba(79, 70, 229, 0.65); }
  button:active { transform: translateY(0); }
  shadow-card .card::after, scope-card .card::after { position: absolute; top: 0.6rem; right: 0.75rem;
    font-size: 0.62rem; font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase;
    padding: 0.15rem 0.5rem; border-radius: 999px; }
  shadow-card .card::after { content: 'shadow root'; color: #9333ea; background: #f3e8ff; }
  scope-card .card::after { content: '@scope'; color: #0e7490; background: #e0f7fa; }
\`;
const cardMarkup = i => \`
  <h2 class="card-heading">Card \${i}</h2>
  <div class="card-content">Identical markup and CSS to the other side of this benchmark.</div>
  <button type="button">Read more</button>
\`;

// --- Approach 1: today's reality for a DSD/shadow-scoped component ---
class ShadowCard extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return; // moved, not re-rendered
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = \`<style>\${CARD_CSS}</style><div class="card">\${cardMarkup(this.dataset.i)}</div>\`;
  }
}
customElements.define('shadow-card', ShadowCard);

// --- Approach 2: light dom, one shared stylesheet, isolated by @scope instead of a shadow boundary ---
let scopeStyleInstalled = false;
function installScopeStyleOnce() {
  if (scopeStyleInstalled) return;
  const style = document.createElement('style');
  // :scope inside @scope(...) matches the element the block is scoped to (scope-card itself) -
  // the isolation @scope provides is selector-based, not DOM-boundary-based, so one <style> covers
  // every <scope-card> on the page, however many there are.
  style.textContent = \`@scope (scope-card) { :scope { display: block; } \${CARD_CSS} }\`;
  document.head.appendChild(style);
  scopeStyleInstalled = true;
}
class ScopeCard extends HTMLElement {
  connectedCallback() {
    installScopeStyleOnce();
    if (this.__rendered) return;
    this.__rendered = true;
    this.innerHTML = \`<div class="card">\${cardMarkup(this.dataset.i)}</div>\`;
  }
}
customElements.define('scope-card', ScopeCard);

// Live, permanent preview (not measured, not removed) so the visual claim above — "pixel-identical,
// the difference is invisible" — is something to actually look at, not just take on faith.
const preview = document.querySelector('#preview');
const shadowPreview = document.createElement('shadow-card');
shadowPreview.dataset.i = '1 (shadow root)';
const scopePreview = document.createElement('scope-card');
scopePreview.dataset.i = '1 (@scope)';
preview.append(shadowPreview, scopePreview);

// "Serialized bytes" mirrors what each approach actually ships as markup: the shadow root's own
// innerHTML (which includes its private <style> copy) for ShadowCard, the light-dom outerHTML for
// ScopeCard (its <style> is shared and counted once, below, not per instance).
const bytesOf = el => (el.shadowRoot ? el.shadowRoot.innerHTML.length : el.outerHTML.length);

async function benchmarkOneSide(tagName, N, container) {
  const t0 = performance.now();
  const els = [];
  for (let i = 0; i < N; i += 1) {
    const el = document.createElement(tagName);
    el.dataset.i = i;
    container.appendChild(el);
    els.push(el);
  }
  void container.offsetHeight; // force layout, the same cost a real page pays once per batch
  const timeMs = performance.now() - t0;
  const bytes = els.reduce((sum, el) => sum + bytesOf(el), 0);
  els.forEach(el => el.remove());
  return { timeMs: Number(timeMs.toFixed(2)), bytes };
}

async function benchmark(N, container) {
  const shadow = await benchmarkOneSide('shadow-card', N, container);
  const scope = await benchmarkOneSide('scope-card', N, container);
  // Every ShadowCard carries its own CSSOM stylesheet (one per shadow root, never shared with any
  // other instance); every ScopeCard shares the ONE stylesheet installed in <head>, regardless of N.
  shadow.styleSheets = N;
  scope.styleSheets = 1;
  scope.bytes += CARD_CSS.length + 30; // the shared <style> tag, paid once, not per instance
  const byteSavingPct = Number((100 * (1 - scope.bytes / shadow.bytes)).toFixed(1));
  const timeDeltaPct = Number((100 * (shadow.timeMs - scope.timeMs) / shadow.timeMs).toFixed(1));
  return { N, shadow, scope, byteSavingPct, timeDeltaPct };
}

// No hidden "run" harness exists for a plain client-side mode (nodePanes.hidden = !config.run
// in applyMode, above) - console.log alone would be invisible here. The result table IS the
// output: a visible row per N per approach, built from the real numbers this benchmark produced.
window.addEventListener('error', e => {
  document.querySelector('#bench-note').textContent = 'ERROR: ' + e.message;
});
window.addEventListener('unhandledrejection', e => {
  document.querySelector('#bench-note').textContent = 'UNHANDLED REJECTION: ' + (e.reason?.message || e.reason);
});
const bench = document.querySelector('#bench');
const resultsBody = document.querySelector('#results tbody');
const addRow = (N, approach, r) => {
  const tr = document.createElement('tr');
  tr.innerHTML = \`<td>\${N}</td><td>\${approach}</td><td>\${r.timeMs}</td><td>\${r.bytes}</td><td>\${r.styleSheets}</td>\`;
  resultsBody.appendChild(tr);
};
for (const N of [5, 50, 200]) {
  const r = await benchmark(N, bench);
  addRow(N, 'shadow (today)', r.shadow);
  addRow(N, '@scope (idea)', r.scope);
  console.log(
    \`N=\${r.N}: shadow \${r.shadow.timeMs}ms / \${r.shadow.bytes}B / \${r.shadow.styleSheets} stylesheets\`,
    \`vs @scope \${r.scope.timeMs}ms / \${r.scope.bytes}B / \${r.scope.styleSheets} stylesheet\`,
    \`→ \${r.byteSavingPct}% fewer bytes, construction time delta \${r.timeDeltaPct}%\`,
  );
}
document.querySelector('#bench-note').textContent =
  'Reading the numbers: bytes and stylesheet count scale with N for shadow, stay flat for @scope. ' +
  'Construction-time delta is noisy at small N (DOM ops dominate, not style application) - the cost ' +
  '@scope actually removes is PARSE time of N copies of the same CSS text and N separate CSSOM ' +
  'entries in memory, not raw wall-clock here. Bandwidth is a red herring too: gzip recovered ~99% ' +
  'of the byte duplication on the wire when measured on the "recommended" cards (see that tab's note).';
console.log('Reading the numbers: bytes and stylesheet count scale with N for shadow, stay flat for @scope.');
console.log('Construction-time delta is noisy at small N (DOM ops dominate, not style application) - the');
console.log('cost @scope actually removes is PARSE time of N copies of the same CSS text and N separate');
console.log('CSSOM entries in memory, not raw wall-clock here. Bandwidth is a red herring too: gzip');
console.log('recovered ~99% of the byte duplication on the wire when measured on the "recommended" cards.');
`,"client/styles.css":F}};const dt=e=>e.endsWith(".html")?"text/html":e.endsWith(".css")?"text/css":e.endsWith(".json")?"application/json":"sample/js";let f="client",Z=null;const ae=e=>import(e),At=async()=>{if(!Z){const[e,t,o,s]=await Promise.all([ae(`${ee}importMapPerPackage.js`).then(n=>n.default),ae(`${ee}packageMains.js`).then(n=>n.default),ae(`${ee}importMapScopes.js`).then(n=>n.default).catch(()=>({})),ae(`${ee}host.js`),ae(`${ee}checkDemoContent.js`).then(n=>Z={...Z,...n}).catch(()=>{})]);Z={...Z,importMapPerPackage:(n=>n&&n.imports?{...n,imports:Object.fromEntries(Object.entries(n.imports).map(([d,i])=>[d,typeof i=="string"&&i[0]==="/"&&i[1]!=="/"?`${Ae}${i}`:i]))}:n)(e),packageMains:t,importMapScopes:o,host:s}}return Z},k={log:[],exitCode:null,files:{}},Pt=()=>{let t=k.log.some(r=>r.stream==="browser")?`── server · stdout
`:"",o=!1;for(const r of k.log)r.stream==="browser"&&!o&&(o=!0,t+=`
── client · browser console
`),t+=r.stream==="stderr"?`! ${r.text}`:r.text;he.textContent=t,De.textContent=t;const s=k.log.filter(r=>r.stream==="stderr").length;Pe.hidden=s===0,Pe.textContent=s?`! ${s}`:"",s>0&&ce.getAttribute("aria-expanded")!=="true"&&(ce.setAttribute("aria-expanded","true"),De.hidden=!1),Le.textContent="";for(const[r,n]of Object.entries(k.files||{})){const d=document.createElement("li");d.textContent=`${r} (${n.length} chars)`,Le.appendChild(d)}};window.addEventListener("message",e=>{e.data?.type==="open-wc-rollup:built"&&document.body.dataset.mode==="rollupApp"&&q("rollupApp")});window.addEventListener("message",e=>{const t=e.data;if(!t)return;if((t.source==="lion-node-demo-runner"||t.source==="lion-node-demo-runner-governance")&&(Ce.hidden=!0),t.source==="lion-node-demo-runner-governance"){const s=!!t.policy,r=!0;Ye.textContent=[`served by the worker: ${t.controlled?"yes":"no"}`,`policy: ${s?"set by the worker":"none"}`,`eval: ${t.eval}`,`cross-origin fetch: ${t.crossOrigin}`,"own-origin posture: no policy expected, the browser is the boundary"].join(" · "),Ye.dataset.consistent=String(r);return}if(t.source!=="lion-node-demo-runner")return;k.log=t.log||[],k.exitCode=t.exitCode,k.files=t.files||{},Pt();for(const[s,r]of Object.entries(k.files)){const n=`client${s}`;J.add(n),G.set(n,r),L.includes(n)||(L=[...L,n])}Object.keys(k.files).length&&($=ve($,{...Object.fromEntries(Object.entries(j.config.files).filter(([s])=>!j.config.files[s].hidden)),...Object.fromEntries(Array.from(G.keys()).map(s=>[s,""])),...Ke}));const o=k.log.find(s=>s.text.startsWith("build failed: "));E.textContent=o?`Build failed (exit code ${k.exitCode}): ${o.text.slice(14).trim()}`:`Finished with exit code ${k.exitCode}.`,E.dataset.state=k.exitCode===0?"ok":"error"});const Xe=document.querySelector("#boundary");let L=[];const J=new Set,ke=new Map,G=new Map;let Ke={};const Wt=e=>!(e in se)&&/(^|\/)node_modules\//.test(e),zt=e=>Wt(e)||e in se||J.has(e),Vt=e=>{const t=e.match(/^(?:client|server)\/node_modules\/(.+)$/);return t?`/deps/${t[1]}`:null},ht=e=>{const t=L.filter(o=>o.startsWith("client/")).length;Xe.dataset.consistent=String(e.length===0),Xe.textContent=e.length?`client/server boundary: ${e.length} violation(s) — ${e.map(o=>o.message).join(" · ")}`:t?`client/server boundary: ${t} client file(s) checked the way a bundler checks them — no Node builtins, no imports from server/`:"client/server boundary: no client/ files here — server/ may import anything, Node builtins included",m[f].run?e.length&&(E.textContent=`Build failed: ${e[0].message}`,E.dataset.state="error"):(Fe.hidden=e.length===0,he.textContent=e.map(o=>`! build failed: ${o.message}
`).join(""),e.length?(E.textContent=`Build failed: ${e[0].message}`,E.dataset.state="error"):E.dataset.state==="error"&&(E.textContent=m[f].status,E.dataset.state="ok"))},Xt=e=>{const t=new Set(Object.keys(e.imports).filter(o=>o.startsWith("node:")).flatMap(o=>[o,o.slice(5)]));return{imports:Object.fromEntries(Object.entries(e.imports).filter(([o])=>!t.has(o)))}};m.client.status="Served by the worker; the preview renders client/index.html.";let V="log";const pt=document.querySelector(".output-views"),Me=document.querySelector("#shell"),de=document.querySelector("#shell-log"),Zt=document.querySelector("#shell-form"),Y=document.querySelector("#shell-input"),Ze=document.querySelector("#shell-output"),ut=()=>{const e=he.textContent;Ze.textContent=e,Ze.hidden=!e};new MutationObserver(ut).observe(he,{childList:!0,characterData:!0,subtree:!0});const mt=()=>{const e=m[f];Fe.hidden=V!=="log"||!e?.run,Me.hidden=V!=="shell",V==="shell"&&ut();for(const t of pt.querySelectorAll('[role="tab"]'))t.setAttribute("aria-selected",String(t.dataset.outputView===V))};pt.addEventListener("click",e=>{const t=e.target.closest('[role="tab"]');t&&(V=t.dataset.outputView,mt(),V==="shell"&&Y.focus())});const I=e=>{de.textContent+=e.endsWith(`
`)?e:`${e}
`,de.scrollTop=de.scrollHeight},eo=()=>{const e=m[f];if(!e||e.files===void 0)return null;const t=Object.fromEntries((j.files||[]).filter(o=>L.includes(o.name)).map(o=>[o.name,o.content]));return e.files={...e.files,...t},e.files},et=e=>typeof e=="string"?e:e&&typeof e.content=="string"?e.content:"",gt=e=>Object.keys(e).filter(t=>typeof e[t]=="string"),to=(e,t)=>{const o=t&&t!=="."?`${t.replace(/\/+$/,"")}/`:"",s=new Set,r=[];for(const n of gt(e)){if(!n.startsWith(o))continue;const d=n.slice(o.length),i=d.indexOf("/"),a=i===-1?d:`${d.slice(0,i)}/`;s.has(a)||(s.add(a),r.push(a))}return r.length?r.sort().join(`
`):`ls: nothing under ${t||"."}`},oo=e=>{const t=[],o=(s,r)=>{const n=new Set;for(const d of s.sort()){const i=d.indexOf("/"),a=i===-1?d:d.slice(0,i);n.has(a)||(n.add(a),i===-1?t.push(`${"  ".repeat(r)}${a}`):(t.push(`${"  ".repeat(r)}${a}/`),o(s.filter(l=>l.startsWith(`${a}/`)).map(l=>l.slice(a.length+1)),r+1)))}};return o(gt(e),0),t.join(`
`)};let re=[],W=0;Y.addEventListener("keydown",e=>{e.key==="ArrowUp"&&W>0?(e.preventDefault(),W-=1,Y.value=re[W]??""):e.key==="ArrowDown"&&W<re.length&&(e.preventDefault(),W+=1,Y.value=re[W]??"")});Me.addEventListener("click",e=>{(e.target===Me||e.target===de)&&Y.focus()});Zt.addEventListener("submit",async e=>{e.preventDefault();const t=Y.value.trim();if(Y.value="",!t)return;re=[...re,t],W=re.length,I(`$ ${t}`);const o=eo();if(!o){I("no project loaded.");return}const s=t.match(/^echo\s+(.*?)\s*(>>?)\s*(\S+)$/),[r,...n]=s?["echo"]:t.split(/\s+/),d=n.join(" ").trim(),i=d.replace(/^\.\//,"");if(r==="help")I(["ls [dir]               list files","tree                   the project as a tree","cat <file>             print a file","echo <text> > <file>   write a file (>> appends)","rm <file>              delete a file","run <file>             run a file in the node runner","clear                  clear this pane"].join(`
`));else if(r==="ls")I(to(o,i));else if(r==="tree")I(oo(o)||"tree: empty project");else if(r==="cat")i?o[i]===void 0?I(`cat: no such file: ${i}`):I(et(o[i])||"(empty file)"):I("cat: which file?");else if(r==="rm")if(o[i]===void 0)I(`rm: no such file: ${i}`);else{delete o[i];const a=m[f];a.open=(a.open||[]).filter(l=>l!==i),a.active===i&&(a.active=a.open[0]??Object.keys(o).find(l=>typeof o[l]=="string")),I(`removed ${i}`),await q(f)}else if(r==="echo")if(!s)I(d);else{const[,a,l,c]=s,A=c.replace(/^\.\//,""),p=l===">>"?et(o[A]):"",h=`${p}${a.replace(/^(['"])(.*)\1$/,"$2")}${p.endsWith(`
`)||!p?"":`
`}`;o[A]=h.endsWith(`
`)?h:`${h}
`;const w=m[f];w.open=[...new Set([...w.open||[],A])],w.active=A,I(`${l===">>"?"appended to":"wrote"} ${A}`),await q(f)}else r==="run"?i?o[i]===void 0?I(`run: no such file: ${i}`):(m.__shellRun={label:"run",hint:"node",note:`Running ${i} from the shell, against the files as they are now.`,open:[i],active:i,run:{entry:i,status:`Running ${i}…`},files:o},V="log",I(`running ${i}…`),await q("__shellRun")):I("run: which file?"):r==="clear"?de.textContent="":I(`${r}: unknown command. Type help.`);Y.focus()});const q=async e=>{f=e,J.clear(),G.clear(),ke.clear();for(const u of Object.keys(se))J.add(u);const t=m[e];document.body.dataset.mode=e;for(const u of Qe.querySelectorAll('[role="tab"]'))u.setAttribute("aria-selected",String(u.dataset.mode===e));Kt.textContent=t.note,mt(),E.textContent="Not run yet.",E.dataset.state="running",Ce.hidden=!1,k.log=[],k.files={},k.exitCode=null,he.textContent="",Le.textContent="";const{importMapPerPackage:o,packageMains:s,importMapScopes:r,host:n,checkDemoContent:d,describeContentReport:i,decideRun:a}=await At();if(!Ge.childElementCount)for(const u of Object.keys(o)){const y=document.createElement("li");y.textContent=u,Ge.appendChild(y)}const l=d(t.files),c=a({report:l,sameOriginSandbox:St});Rt.textContent=`${i(l)} — ${c.reason}`,_e.textContent="";for(const u of l.findings){const y=document.createElement("li");y.textContent=`${u.file}:${u.line} ${u.rule} (${u.severity})`,_e.appendChild(y)}if(!c.allow){j.config={importMap:{imports:{}},files:{}},E.textContent=c.reason,E.dataset.state="error";return}const A=n.buildFenceImportMap({importMapPerPackage:o,packageMains:s,importMapScopes:r},new URL(Ae,location.href).href.replace(/\/$/,""),new URL("./shims",be).href),p=t.run?A:Xt(A);Ne=p,L=Object.keys(t.files);const h=t.preview??(t.run?"index.html":"client/index.html");oe.htmlFile===h&&(oe.htmlFile=""),oe.htmlFile=h;const w=new Set("assert async_hooks buffer child_process cluster console crypto dgram diagnostics_channel dns events fs http http2 https inspector module net os path perf_hooks process querystring readline repl stream string_decoder timers tls tty url util v8 vm worker_threads zlib".split(" ")),C=u=>{if(u.startsWith(".")||u.startsWith("/")||u.startsWith("node:"))return null;const y=u.split("/"),S=u.startsWith("@")?y.slice(0,2).join("/"):y[0];return w.has(S)?null:S},v=u=>{const y=s[u],S=`node_modules/${u}/`,R=y?.indexOf(S)??-1;return R===-1?null:y.slice(R+S.length)},Q=new Map;for(const[u,y]of Object.entries(t.files)){if(typeof y!="string")continue;const S=u.startsWith("server/")?"server":u.startsWith("client/")?"client":null;if(S)for(const R of y.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"\n]+)\1/g)){const x=R[2],P=C(x);if(!P)continue;const X=`${S}\0${P}`;Q.has(X)||Q.set(X,new Set),x.length>P.length&&Q.get(X).add(x.slice(P.length+1))}}const N={};for(const[u,y]of Q){const[S,R]=u.split("\0");if(y.size)for(const x of y)N[`${S}/node_modules/${R}/${x}`]="";else{const x=v(R);N[`${S}/node_modules/${R}${x?`/${x}`:""}`]=""}}Ke=N,$=ve($,{...t.files,...N});const D={imports:p.imports};j.config={importMap:D,files:$e({files:t.files,run:t.run,importMap:p,visibleNames:L})},b=[...t.open],B=t.active,T.filename=B,ne(),E.textContent=t.run?t.run.status:t.status,E.dataset.state=t.run?"running":"ok",Ce.hidden=!0,ht(Te(t.files));const ge={};if(t.mirror)for(const[u,y]of Object.entries(t.mirror))J.add(u),G.set(u,t.files[y]??""),ge[u]="";if(t.generated){const u=`${Ae}open-wc-rollup`;try{const y=await fetch(`${u}/build-report.json`,{cache:"no-store"}),S=y.ok?await y.json():null,R=S?[...new Set(["index.html",...S.bundles?.map(x=>x.file)??[S.entry],...S.assets?.map(x=>x.file)??[],"build-report.json"])]:[];for(const x of R){const P=await fetch(`${u}/${x}`,{cache:"no-store"});if(!P.ok)continue;const X=await P.text(),fe=`${t.generated.into}/${x}`;J.add(fe),G.set(fe,X),ke.set(fe,new TextEncoder().encode(X).length),ge[fe]=""}}catch{}}Object.keys(ge).length&&($=ve($,{...Object.fromEntries(Object.entries(t.files).filter(([u])=>!(t.hideTree??[]).includes(u))),...t.hideDeps?{}:Ke,...ge}))};j.addEventListener("compileDone",()=>{const e=Object.fromEntries((j.files||[]).filter(o=>L.includes(o.name)).map(o=>[o.name,o.content])),t=Te(e);m[f]?.run&&k.exitCode===null&&!t.length&&E.dataset.state!=="running"&&(E.textContent=m[f].run.status,E.dataset.state="running"),ht(t)});for(const e of Object.keys(m)){const t=document.createElement("button");t.type="button",t.setAttribute("role","tab"),t.dataset.mode=e;const{label:o,hint:s}=m[e],r=document.createElement("span");r.className="mode-name",r.textContent=o;const n=document.createElement("span");n.className="mode-hint",n.textContent=s,t.append(r," ",n),t.addEventListener("click",()=>q(e)),Qe.appendChild(t)}const so=[...document.querySelectorAll(".view-rail button")],ft=e=>{document.body.dataset.view=e;for(const t of so)t.classList.toggle("is-active",t.dataset.view===e)};document.querySelector(".view-rail").addEventListener("click",e=>{const t=e.target.closest("button[data-view]");t&&ft(t.dataset.view)});ft("files");const H=document.querySelector("#parts"),U=[...H.querySelectorAll(":scope > .part-head[data-part]")],ro=[...document.querySelectorAll(".mobile-tabs button")],me=window.matchMedia("(max-width: 48rem)"),no=window.matchMedia("(prefers-reduced-motion: reduce)"),io=()=>no.matches?"instant":"smooth";let Ee=null;const Je=()=>{for(const e of ro){const t=e.dataset.view===Ee;e.classList.toggle("is-active",t),t?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current")}},wt=e=>{requestAnimationFrame(()=>e.scrollIntoView({behavior:io(),block:"start"}))},ao=e=>{const t=U.findIndex(o=>o.dataset.part===e);t!==-1&&(H.expanded.includes(t)||(H.expanded=[...H.expanded,t]),Je(),wt(U[t]))};let Se=[];H.addEventListener("expanded-changed",()=>{const e=H.expanded.filter(t=>!Se.includes(t));if(Se=[...H.expanded],!!me.matches)for(const t of e){const o=U[t].getBoundingClientRect().top;(o<48||o>window.innerHeight-57)&&wt(U[t])}});let yt=0;const qe=()=>{if(!me.matches){Ee=null,Je();return}let e=null;for(const t of U)t.getBoundingClientRect().top<=yt+1&&(e=t.dataset.part??null);e===null&&(e=U[0]?.dataset.part??null),e!==Ee&&(Ee=e,Je())};let xe=!1;window.addEventListener("scroll",()=>{xe||(xe=!0,requestAnimationFrame(()=>{xe=!1,qe()}))},{passive:!0});document.querySelector(".mobile-tabs").addEventListener("click",e=>{const t=e.target.closest("button[data-view]");t&&me.matches&&ao(t.dataset.view)});const Et=()=>{me.matches&&(Se=[U.findIndex(e=>e.dataset.part==="code")],H.expanded=[...Se]),yt=U.length&&parseFloat(getComputedStyle(U[0]).scrollMarginTop)||0,qe()};me.addEventListener("change",Et);Et();new ResizeObserver(()=>qe()).observe(H);const je=location.hash.match(/^#mode=([a-zA-Z0-9_-]+)$/);je&&m[je[1]]?q(je[1]):location.hash.match(/^#project=/)||q("client");const lo=e=>{const t=new TextEncoder().encode(e);let o="";for(const s of t)o+=String.fromCharCode(s);return btoa(o).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},co=e=>{const t=e.replace(/-/g,"+").replace(/_/g,"/"),o=atob(t+"=".repeat((4-t.length%4)%4)),s=Uint8Array.from(o,r=>r.charCodeAt(0));return new TextDecoder().decode(s)},Ao=(e,t)=>lo(JSON.stringify({files:Object.entries(e).map(([o,s])=>({name:o,content:typeof s=="string"?s:s.content,...typeof s=="object"&&s.hidden?{hidden:!0}:{}})),...t?{run:t}:{}})),ho=e=>{const t=JSON.parse(co(e)),o=Array.isArray(t)?t:t.files;return{files:Object.fromEntries(o.map(({name:r,content:n,hidden:d})=>[r,{filename:r,contentType:dt(r),content:n,...d?{hidden:!0}:{}}])),run:Array.isArray(t)?void 0:t.run}},K=document.querySelector("#share-link"),po=()=>{const e=Object.fromEntries(Object.entries(j.config.files).filter(([,r])=>!(typeof r=="object"&&r.hidden))),t=m[f]?$e({files:m[f].files,run:m[f].run,importMap:j.config.importMap,visibleNames:Object.keys(m[f].files)}):null,s=f!=="shared"&&m[f]&&Object.keys(e).length===Object.keys(m[f].files).length&&Object.keys(m[f].files).every(r=>e[r]?.content===t[r]?.content)?`#mode=${f}`:`#project=${Ao(e,m[f]?.run)}`;return history.replaceState(null,"",s),s.length},uo=8e3;K.addEventListener("click",async()=>{const e=po();delete K.dataset.warn,delete K.dataset.copied,e>uo&&(K.dataset.warn="true");try{await Promise.race([navigator.clipboard.writeText(location.href),new Promise((t,o)=>setTimeout(()=>o(new Error("timed out")),2e3))]),K.dataset.warn?setTimeout(()=>delete K.dataset.warn,4e3):(K.dataset.copied="true",setTimeout(()=>delete K.dataset.copied,1600))}catch{K.dataset.warn&&setTimeout(()=>delete K.dataset.warn,4e3)}});const tt=location.hash.match(/^#project=(.+)$/);if(tt){for(const s of Qe.querySelectorAll('[role="tab"]'))s.setAttribute("aria-selected","false");const e=document.createElement("button");e.type="button",e.setAttribute("role","tab"),e.setAttribute("aria-selected","true"),e.dataset.mode="shared",e.textContent="shared (from URL)",Qe.prepend(e),f="shared";let t,o;try{({files:t,run:o}=ho(tt[1]))}catch(s){E.textContent=`Could not read #project= from the URL: ${s.message}`,E.dataset.state="error",t=null}t&&q("client").then(()=>At()).then(({importMapPerPackage:s,packageMains:r,host:n})=>{const d=n.buildFenceImportMap({importMapPerPackage:s,packageMains:r},new URL(Ae,location.href).href.replace(/\/$/,""),new URL("./shims",be).href),i=Object.fromEntries(Object.entries(t).filter(([c])=>!t[c].hidden).map(([c,A])=>[c,typeof A=="string"?A:A.content]));L=Object.keys(i);const a=$e({files:i,run:o,importMap:d,visibleNames:L});j.config={importMap:d,files:a};const l=!!o;oe.htmlFile=a["index.html"]?"index.html":L.find(c=>c.endsWith(".html"))||L[0],Fe.hidden=!l,$=ve($,i),b=L,B=L[0]??null,B&&(T.filename=B),ne(),E.textContent=l?o?.status??"Running the shared project…":"Shared project loaded from the URL.",E.dataset.state=l?"running":"ok",Ce.hidden=!l})}
