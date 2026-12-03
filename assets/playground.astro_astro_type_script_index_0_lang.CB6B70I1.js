import"./playground-preview.Cvrxsvqu.js";import"./DemoTree.Bym4JiGz.js";import"./lion-progress-indicator.hHndt_rR.js";import{L as nt}from"./LionAccordion.CCw3hAmZ.js";const Le="ui-portal-section-accordion";class at extends nt{static get properties(){return{sections:{type:Boolean,reflect:!0},sectionsFrom:{type:String,attribute:"sections-from"}}}constructor(){super(),this.sections=!1,this.sectionsFrom="(min-width: 48.01rem)",this.__query=null,this.__onQueryChange=()=>{this.sections=!!this.__query?.matches},this.__swallowSectionClicks=t=>{if(!this.sections)return;const s=t.target;s.closest?.(".invoker")&&this.contains(s)&&t.stopPropagation()}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.__swallowSectionClicks,!0),this.__watch()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.__swallowSectionClicks,!0),this.__query?.removeEventListener("change",this.__onQueryChange)}updated(t){super.updated(t),t.has("sectionsFrom")&&this.isConnected&&this.__watch(),t.has("sections")&&(this.expanded=[...this.expanded])}__watch(){this.__query?.removeEventListener("change",this.__onQueryChange),this.__query=window.matchMedia(this.sectionsFrom),this.__query.addEventListener("change",this.__onQueryChange),this.__onQueryChange()}_setupInvoker(t){super._setupInvoker(t);const s=t.invoker.firstElementChild;s&&(s.__sectionKeydown||(s.__sectionKeydown=o=>{this.sections||o.key!=="Enter"&&o.key!==" "||(o.preventDefault(),s.click())},s.addEventListener("keydown",s.__sectionKeydown)),this.__applyControlSemantics(t))}_expand(t){super._expand(t),this.__applyControlSemantics(t)}_collapse(t){if(this.sections){this._expand(t);return}super._collapse(t),this.__applyControlSemantics(t)}__applyControlSemantics(t){const s=t.invoker.firstElementChild;s&&(this.sections?(s.removeAttribute("role"),s.removeAttribute("tabindex"),s.removeAttribute("aria-expanded"),s.removeAttribute("aria-controls")):(s.setAttribute("role","button"),s.setAttribute("tabindex","0"),s.setAttribute("aria-controls",t.content.id),s.setAttribute("aria-expanded",String(t.content.hasAttribute("expanded")))))}}customElements.get(Le)||customElements.define(Le,at);var je;(function(e){e[e.Static=1]="Static",e[e.Dynamic=2]="Dynamic",e[e.ImportMeta=3]="ImportMeta",e[e.StaticSourcePhase=4]="StaticSourcePhase",e[e.DynamicSourcePhase=5]="DynamicSourcePhase",e[e.StaticDeferPhase=6]="StaticDeferPhase",e[e.DynamicDeferPhase=7]="DynamicDeferPhase"})(je||(je={}));const it=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;function Te(e,t="@"){if(!m)return Ge.then((()=>Te(e)));const s=e.length+1,o=(m.__heap_base.value||m.__heap_base)+4*s-m.memory.buffer.byteLength;o>0&&m.memory.grow(Math.ceil(o/65536));const r=m.sa(s-1);if((it?lt:ct)(e,new Uint16Array(m.memory.buffer,r,s)),!m.parse())throw Object.assign(new Error(`Parse error ${t}:${e.slice(0,m.e()).split(`
`).length}:${m.e()-e.lastIndexOf(`
`,m.e()-1)}`),{idx:m.e()});const n=[],d=[];for(;m.ri();){const c=m.is(),a=m.ie(),l=m.it(),A=m.ai(),p=m.id(),h=m.ss(),E=m.se();let w;m.ip()&&(w=i(e.slice(p===-1?c-1:c,p===-1?a+1:a))),n.push({n:w,t:l,s:c,e:a,ss:h,se:E,d:p,a:A})}for(;m.re();){const c=m.es(),a=m.ee(),l=m.els(),A=m.ele(),p=e.slice(c,a),h=p[0],E=l<0?void 0:e.slice(l,A),w=E?E[0]:"";d.push({s:c,e:a,ls:l,le:A,n:h==='"'||h==="'"?i(p):p,ln:w==='"'||w==="'"?i(E):E})}function i(c){try{return(0,eval)(c)}catch{}}return[n,d,!!m.f(),!!m.ms()]}function ct(e,t){const s=e.length;let o=0;for(;o<s;){const r=e.charCodeAt(o);t[o++]=(255&r)<<8|r>>>8}}function lt(e,t){const s=e.length;let o=0;for(;o<s;)t[o]=e.charCodeAt(o++)}let m;const At=()=>{return e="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GzYCHAtBAEEAKAKwCkECajYCsAoCQAJAAkACQEEAECkiAUHhAEYNACABQfcARg0BQQAoArAKIQEMAgtBACgCsAoiAUECakHACEEKEC8NAUEGIQIMAgtBACgCsAoiAS8BAkHpAEcNACABLwEEQfQARw0AQQQhAiABLwEGQegARg0BC0EAIAFBfmo2ArAKDwtBACABIAJBAXRqNgKwCgJAQQEQKUH7AEYNAEEAIAE2ArAKDwtBACgCsAoiACECA0BBACACQQJqNgKwCgJAAkACQEEBECkiAkEiRg0AIAJBJ0cNAUEnEBpBAEEAKAKwCkECajYCsApBARApIQIMAgtBIhAaQQBBACgCsApBAmo2ArAKQQEQKSECDAELIAIQLCECCwJAIAJBOkYNAEEAIAE2ArAKDwtBAEEAKAKwCkECajYCsAoCQEEBECkiAkEiRg0AIAJBJ0YNAEEAIAE2ArAKDwsgAhAaQQBBACgCsApBAmo2ArAKAkACQEEBECkiAkEsRg0AIAJB/QBGDQFBACABNgKwCg8LQQBBACgCsApBAmo2ArAKQQEQKUH9AEYNAEEAKAKwCiECDAELC0EAKALwCSIBIAA2AhAgAUEAKAKwCkECajYCDAttAQJ/AkACQANAAkAgAEH//wNxIgFBd2oiAkEXSw0AQQEgAnRBn4CABHENAgsgAUGgAUYNASAAIQIgARAoDQJBACECQQBBACgCsAoiAEECajYCsAogAC8BAiIADQAMAgsLIAAhAgsgAkH//wNxC6sBAQR/AkACQEEAKAKwCiICLwEAIgNB4QBGDQAgASEEIAAhBQwBC0EAIAJBBGo2ArAKQQEQKSECQQAoArAKIQUCQAJAIAJBIkYNACACQSdGDQAgAhAsGkEAKAKwCiEEDAELIAIQGkEAQQAoArAKQQJqIgQ2ArAKC0EBECkhA0EAKAKwCiECCwJAIAIgBUYNACAFIARBACAAIAAgAUYiAhtBACABIAIbEAILIAMLcgEEf0EAKAKwCiEAQQAoArQKIQECQAJAA0AgAEECaiECIAAgAU8NAQJAAkAgAi8BACIDQaR/ag4CAQQACyACIQAgA0F2ag4EAgEBAgELIABBBGohAAwACwtBACACNgKwChAlQQAPC0EAIAI2ArAKQd0AC0kBA39BACEDAkAgAkUNAAJAA0AgAC0AACIEIAEtAAAiBUcNASABQQFqIQEgAEEBaiEAIAJBf2oiAg0ADAILCyAEIAVrIQMLIAMLC+wBAgBBgAgLzgEAAHgAcABvAHIAdABtAHAAbwByAHQAZgBvAHIAZQB0AGEAbwB1AHIAYwBlAHIAbwBtAHUAbgBjAHQAaQBvAG4AcwBzAGUAcgB0AHYAbwB5AGkAZQBkAGUAbABlAGMAbwBuAHQAaQBuAGkAbgBzAHQAYQBuAHQAeQBiAHIAZQBhAHIAZQB0AHUAcgBkAGUAYgB1AGcAZwBlAGEAdwBhAGkAdABoAHIAdwBoAGkAbABlAGkAZgBjAGEAdABjAGYAaQBuAGEAbABsAGUAbABzAABB0AkLEAEAAAACAAAAAAQAAEA5AAA=",typeof Buffer<"u"?Buffer.from(e,"base64"):Uint8Array.from(atob(e),(t=>t.charCodeAt(0)));var e},Ge=WebAssembly.compile(At()).then(WebAssembly.instantiate).then((({exports:e})=>{m=e})),fe="/lion",ue=fe.endsWith("/")?fe:`${fe}/`,$=`${ue}lion-playground-node-demo/`,Ae=new URL(`${$}engine.js`,location.href).href,dt=!1,k=document.querySelector("#project"),R=document.querySelector("#editor"),P=document.querySelector("#preview");R.project=k;P.project=k;P.htmlFile="index.html";let we={imports:{}},ht=Ge;const pt=(e,t)=>{const s=Object.entries(we.scopes||{}).filter(([o])=>t.startsWith(o.replace(/^\//,""))).sort((o,r)=>r[0].length-o[0].length);for(const[,o]of s)if(o[e])return o[e];return we.imports?.[e]},mt="https://esm.sh/",ut=e=>!/^[./]|^[a-z]+:/i.test(e),gt=async(e,t)=>{await ht;let s;try{[s]=Te(e)}catch{return e}if(s.length===0)return e;let o="",r=0;for(const{s:n,e:d,n:i}of s){const c=i;if(!c||!ut(c))continue;const a=pt(c,t)||`${mt}${c}`;o+=e.slice(r,n)+a,r=d}return o+=e.slice(r),o},ft=k._getFile.bind(k);k._getFile=async e=>{const t=await ft(e);return t&&"content"in t&&e.endsWith(".js")?{...t,content:await gt(t.content,e)}:t};const de=document.querySelector("#modes"),f=document.querySelector("#status"),Qt=document.querySelector("#content-check"),Ke=document.querySelector("#findings"),ve=document.querySelector("#output"),Ie=document.querySelector("#node-panes"),Ce=document.querySelector("#files"),Re=document.querySelector("#packages"),Et=document.querySelector("#mode-note"),Me=document.querySelector("#governance"),he=document.querySelector("#busy"),ye=document.querySelector("#preview-console"),te=document.querySelector("#preview-console-toggle"),Je=document.querySelector("#preview-console-badge");te.addEventListener("click",()=>{const e=te.getAttribute("aria-expanded")!=="true";te.setAttribute("aria-expanded",String(e)),ye.hidden=!e});const pe=document.querySelector("#add-file-dialog"),wt=document.querySelector("#add-file-form"),Ct=document.querySelector("#add-file-cancel"),ie=document.querySelector("#add-file-name"),Ye=document.querySelector("#add-file-content"),ee=document.querySelector("#add-file-error");document.querySelector("#add-file").addEventListener("click",()=>{const e=u[y];!e||e.files===void 0||(ie.value="client/",Ye.value="",ee.hidden=!0,pe.showModal(),ie.focus(),ie.select())});Ct.addEventListener("click",()=>pe.close());wt.addEventListener("submit",e=>{e.preventDefault();const t=u[y],s=ie.value.trim();if(!s){ee.textContent="Enter a file path.",ee.hidden=!1;return}if(!t||t.files===void 0){pe.close();return}if(t.files[s]!==void 0){ee.textContent=`"${s}" already exists in this project.`,ee.hidden=!1;return}const o=Ye.value;t.files[s]=o||(s.endsWith(".js")?`// new file
`:""),t.open=[...new Set([...t.open,s])],t.active=s,pe.close(),se(y)});let G=document.querySelector("#file-tree");const $e=e=>e.endsWith(".html")?"html":e.endsWith(".js")||e.endsWith(".mjs")?"javascript":e.endsWith(".json")?"data_object":e.endsWith(".css")?"css":e.endsWith(".md")?"description":"draft",Be=(e,t)=>{const s=document.createElement("span");s.className="material-symbols-outlined",s.setAttribute("aria-hidden","true"),s.textContent=t,e.prepend(s)},yt={client:["web","in the browser"],server:["dns","on the server"]},W={"client/polyfill-v0.js":"client/node_modules/@webcomponents/scoped-custom-element-registry","client/polyfill-v1-forced.js":"client/node_modules/@lion/scoped-registry-v1-polyfill (poc/scoped-registry-spec-v1)","client/polyfill-hybrid-forced.js":"client/node_modules/@lion/scoped-registry-hybrid-polyfill"},ke=(e,t)=>{const s={children:new Map};for(const c of Object.keys(t)){const a=(W[c]??c).split("/");let l=s;a.forEach((A,p)=>{l.children.has(A)||l.children.set(A,{children:new Map}),l=l.children.get(A),p===a.length-1&&(l.file=c)})}const o=new Map(Array.from(e.querySelectorAll?.("[data-folder]")??[]).map(c=>[c.dataset.path,c.getAttribute("aria-expanded")==="true"])),r=document.createElement("demo-tree");r.id=e.id;const n=(c,a,l)=>{const A=document.createElement("div");A.setAttribute("role","treeitem");const p=document.createElement("span");return p.textContent=a,A.append(p),Be(A,l),c.appendChild(A),A},d=(c,a,l,A,p)=>{const h=A===0?yt[a]:void 0,E=a==="node_modules",b=n(c,E?"deps":a,h?h[0]:E?"folder_zip":"folder_open");b.dataset.folder="",b.dataset.path=p;const C=o.has(p)?o.get(p):!E;if(b.setAttribute("aria-expanded",String(C)),h){b.dataset.side=a;const S=document.createElement("span");S.className="tree-hint",S.textContent=h[1],b.append(S)}else if(E){const S=document.createElement("span");S.className="tree-hint",S.textContent="external dependency",b.append(S)}!h&&!E&&!C&&(b.querySelector(".material-symbols-outlined").textContent="folder");const N=document.createElement("demo-tree");N.hidden=!C,E&&(b.dataset.external="",N.dataset.external=""),i(N,l,A+1,p),c.appendChild(N),b.addEventListener("click",()=>{const S=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",String(S)),h||(b.querySelector(".material-symbols-outlined").textContent=S?"folder_open":"folder"),N.hidden=!S})};function i(c,a,l,A){for(const[p,h]of a.children)if(h.file){const E=!(h.file in W)&&/(^|\/)node_modules\//.test(h.file),w=h.file in W,b=E||w||U.has(h.file),C=n(c,p,b?"lock":$e(p));C.dataset.file=h.file,E?(C.dataset.readonly="",C.title=`${p}: fetched from /deps, read-only`,C.addEventListener("click",()=>{ce(h.file)})):w||U.has(h.file)?(C.dataset.readonly="",C.title=w?`${h.file}: shown here because it is external to this demo, not because it is uneditable`:`${h.file} (read-only: regenerated on the next run)`,C.addEventListener("click",()=>{ce(h.file)})):C.addEventListener("click",()=>{ce(h.file)})}else h.children.size&&d(c,p,h,l,A?`${A}/${p}`:p)}return i(r,s,0,""),e.replaceWith(r),r},j=document.querySelector("#open-files"),K=j.parentElement,Se=()=>{const e=K.scrollWidth>K.clientWidth+1;K.classList.toggle("is-overflowing",e),K.classList.toggle("is-at-end",K.scrollLeft+K.clientWidth>=K.scrollWidth-1)};K.addEventListener("scroll",Se,{passive:!0});new ResizeObserver(Se).observe(K);let Q=[],B=null,_=null;const z=()=>{j.textContent="",Q.forEach(e=>{const t=document.createElement("div");t.slot="tab",t.draggable=!0,t.dataset.file=e;const s=document.createElement("span"),o=e.split("/").pop(),r=Q.some(i=>i!==e&&i.split("/").pop()===o);s.textContent=r?e:o,t.title=e;const n=document.createElement("button");n.type="button",n.className="close",n.setAttribute("aria-label",`Close ${e}`),Be(n,"close"),n.addEventListener("click",i=>{i.stopPropagation(),It(e)}),t.append(s,n),Be(t,$e(e)),Kt(e)&&(t.dataset.readonly="",t.title=U.has(e)?`${e} (read-only: regenerated on the next run)`:`${e} (read-only)`),t.addEventListener("dragstart",i=>{_=e,t.classList.add("dragging"),i.dataTransfer?.setData("text/plain",e)}),t.addEventListener("dragend",()=>{t.classList.remove("dragging"),_=null,Oe()}),t.addEventListener("dragover",i=>{if(!_||_===e)return;i.preventDefault();const c=j.querySelector(`[slot="tab"][data-file="${CSS.escape(_)}"]`);if(!c||c===t)return;const a=t.getBoundingClientRect(),l=i.clientX>a.left+a.width/2;j.insertBefore(c,l?t.nextSibling:t),c.__panel&&j.insertBefore(c.__panel,c.nextSibling)}),t.addEventListener("drop",i=>{i.preventDefault(),Oe()}),j.appendChild(t),t.getAttribute("role")||t.setAttribute("role","tab"),t.setAttribute("aria-selected",String(e===B)),t.tabIndex=e===B?0:-1,t.hasAttribute("aria-controls")||t.setAttribute("aria-controls","editor");const d=document.createElement("div");d.slot="panel",d.hidden=!0,d.setAttribute("aria-hidden","true"),t.__panel=d,j.appendChild(d)}),j.selectedIndex=Math.max(0,Q.indexOf(B)),requestAnimationFrame(Se),R.readonly=U.has(B);for(const e of G.querySelectorAll('[role="treeitem"][data-file]'))e.dataset.file===B?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current")},Bt=new Set("area base br col embed hr img input link meta param source track wbr".split(" ")),bt=e=>{const t=e.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g)??[],s=[];let o=0;for(const r of t){if(/^<!--/.test(r)){s.push({depth:o,text:r.trim()});continue}if(r.match(/^<\/([a-zA-Z][\w-]*)/)){o=Math.max(0,o-1),s.push({depth:o,text:r.trim()});continue}const d=r.match(/^<([a-zA-Z][\w-]*)/);if(d){s.push({depth:o,text:r.trim()}),/\/>\s*$/.test(r)||Bt.has(d[1].toLowerCase())||(o+=1);continue}const i=r.trim();i&&s.push({depth:o,text:i})}return s.map(({depth:r,text:n})=>"  ".repeat(r)+n).join(`
`)},H=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),vt=e=>(e.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g)??[]).map(t=>{if(/^<!--/.test(t))return`<span class="html-comment">${H(t)}</span>`;const s=t.match(/^(<\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?>)$/);if(!s)return H(t);const[,o,r,n,d]=s,i=n.replace(/([\w-:]+)(\s*=\s*)("[^"]*"|'[^']*')/g,(c,a,l,A)=>`<span class="html-attr">${H(a)}</span>${H(l)}<span class="html-string">${H(A)}</span>`);return`<span class="html-tag">${H(o)}${H(r)}</span>${i}<span class="html-tag">${H(d)}</span>`}).join(""),Fe=(e,t)=>{e.endsWith(".html")?T.innerHTML=vt(bt(t)):T.textContent=t},T=document.querySelector("#generated-view"),ce=e=>{if(Q.includes(e)||(Q=[...Q,e]),B=e,X.has(e))Fe(e,X.get(e)),T.hidden=!1,R.hidden=!0;else{const t=Rt(e);t?(T.textContent=`Loading ${t} …`,T.hidden=!1,R.hidden=!0,fetch(t).then(s=>s.ok?s.text():Promise.reject(new Error(`${s.status} ${s.statusText}`))).then(s=>{X.set(e,s),B===e&&Fe(e,s)}).catch(s=>{B===e&&(T.textContent=`Could not load ${t}: ${s.message}`)})):(R.filename=e,T.hidden=!0,R.hidden=!1)}z()},It=e=>{const t=Q.indexOf(e);Q=Q.filter(s=>s!==e),B===e&&(B=Q[Math.min(t,Q.length-1)]??null,B&&(R.filename=B)),z()},Oe=()=>{const e=[...j.querySelectorAll('[slot="tab"]')].map(t=>t.dataset.file);e.length===Q.length&&(Q=e),_=null,z()},kt=(e,t)=>{const s=Q.indexOf(e),o=s+t;o<0||o>=Q.length||(Q=Q.map((r,n)=>n===s?Q[o]:n===o?Q[s]:r),z())};j.addEventListener("click",e=>{const t=e.target.closest('[slot="tab"]');t?.dataset.file&&ce(t.dataset.file)});document.addEventListener("keydown",e=>{!e.altKey||e.key!=="ArrowLeft"&&e.key!=="ArrowRight"||e.target instanceof Element&&e.target.closest("#editor")||B&&(e.preventDefault(),kt(B,e.key==="ArrowLeft"?-1:1))});function xe(e,t){const s=new Set("assert async_hooks buffer child_process cluster console crypto dgram diagnostics_channel dns events fs http http2 https inspector module net os path perf_hooks process querystring readline repl stream string_decoder timers tls tty url util v8 vm worker_threads zlib".split(" ")),o=[];for(const[r,n]of Object.entries(e))!r.startsWith("client/")||typeof n!="string"||n.split(`
`).forEach((d,i)=>{for(const c of d.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"\n]+)\1/g)){let a=c[2];t&&a.startsWith(t)&&(a=a.slice(t.length).replace(/^\/+/,"").replace(/\.js$/,"").replace("fs-promises","fs/promises").replace(/-/g,"_"));const l=`${r}:${i+1}`;a.startsWith("node:")||s.has(a.split("/")[0])?o.push({file:r,line:i+1,specifier:a,message:`${l} imports "${a}", a Node builtin — client/ runs in the browser, where there is no "${a}". Move this code to server/, or have the server send its result to the client.`}):/^\.\.?\//.test(a)&&new URL(a,`file:///${r}`).pathname.startsWith("/server/")&&o.push({file:r,line:i+1,specifier:a,message:`${l} imports "${a}", which is server code — client/ runs in the browser, and server/ is never sent to it. Have the server send its result to the client instead.`})}});return o}function qe(e,t){const s=new Set,o=l=>{const A=l.lastIndexOf("/");return A===-1?"":l.slice(0,A)},r=(l,A)=>{const p=o(l).split("/").filter(Boolean);for(const h of A.split("/"))h==="."||h===""||(h===".."?p.pop():p.push(h));return p.join("/")},n=new Map,d=/^import\s+(?:([\w*{}\s,]+)\s+from\s+)?(['"])((?:\.\.?\/)?[^'"]+)\2;?\s*$/gm,i=l=>{if(s.has(l))return"";s.add(l);const A=t[l];if(A==null)throw new Error(`inlineRelativeImports: ${e} needs missing file ${l}`);return A.replace(d,(p,h,E,w)=>{if(w.startsWith("./")||w.startsWith("../"))return i(r(l,w));if(n.has(w)||n.set(w,new Set),h)for(const b of h.trim().replace(/^\{|\}$/g,"").split(",").map(C=>C.trim()).filter(Boolean))n.get(w).add(b);return""})},c=i(e),a=[...n.entries()].map(([l,A])=>A.size?`import { ${[...A].join(", ")} } from '${l}';`:"").filter(Boolean).join(`
`);return a?`${a}
${c}`:c}const St=({names:e,entry:t,hydrate:s,polyfill:o})=>`const checkBoundary = ${xe.toString()};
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
const polyfillNames = ${JSON.stringify(o||[])};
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
  ${JSON.stringify(new URL("./shims/",Ae).href)},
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
  const { runDemo } = await import(${JSON.stringify(Ae)});
  const entryUrl = new URL(${JSON.stringify(t)}, location.href).href;
  const server = await runDemo({ payload: { entry: entryUrl, files } });
  const log = server.log;
  let exitCode = server.exitCode;

  // 3. The client takes over what the server sent.
  const hydrate = ${JSON.stringify(s||null)};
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
`,De=({files:e,run:t,importMap:s,visibleNames:o})=>{const r=`<script type="importmap">${JSON.stringify(s).replace(/</g,"\\u003c")}<\/script>`,n={...e},d=new Set;return t&&(t.entry&&(n[t.entry]=qe(t.entry,e)),t.hydrate&&(n[t.hydrate]=qe(t.hydrate,e)),n["index.html"]=`<script type="module" src="./boot.js"><\/script>
`,n["boot.js"]=St({names:o,entry:t.entry,hydrate:t.hydrate,polyfill:t.polyfill,useBlobEntry:t.useBlobEntry}),d.add("index.html"),d.add("boot.js")),Object.fromEntries(Object.entries(n).map(([i,c])=>[i,{filename:i,contentType:ze(i),content:i.endsWith(".html")?`${r}
${c}`:c,...d.has(i)?{hidden:!0}:{}}]))},F=`:root {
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
`,u={client:{label:"client",hint:"browser",note:"client/ is what a browser runs: index.html is the document and main.js its module. There is no filesystem and no Node builtins on this side — a client file that imports fs, path or process fails the build check, the way a bundler fails it, and the document has no import for them either.",open:["client/index.html","client/main.js"],active:"client/index.html",files:{"client/index.html":['<link rel="stylesheet" href="./styles.css">',"<h1>A Lion component, running in the browser</h1>",'<lion-input label="Your name"></lion-input>',"<lion-button>Save</lion-button>",'<script type="module" src="./main.js"><\/script>',""].join(`
`),"client/main.js":`import '@lion/ui/define/lion-input.js';
import '@lion/ui/define/lion-button.js';

const button = document.querySelector('lion-button');
button.addEventListener('click', () => {
  button.textContent = 'Saved';
});
`,"client/styles.css":F}},server:{label:"server",hint:"node",note:"server/ is what a server runs: main.js reads server/data.json, writes out.txt, prints to stdout and starts a worker thread that answers with a message. There is no real server — this runs in your browser, against an in-memory filesystem and a dependency-free layer that answers Node’s API (fs, path, process, os, util, events, url, worker_threads); the worker is a real Web Worker. A server has no page, so its result is the console.",open:["server/main.js","server/worker.js"],active:"server/main.js",run:{entry:"server/main.js",status:"Running server/main.js…"},files:{"server/main.js":`import { readFileSync, writeFileSync, readdirSync } from 'fs';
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
`,"client/styles.css":F}}},_e=JSON.parse(document.querySelector("#scoped-polyfill-v0").textContent),xt=JSON.parse(document.querySelector("#scoped-polyfill-v1").textContent),Dt=JSON.parse(document.querySelector("#scoped-polyfill-hybrid").textContent),Nt=JSON.parse(document.querySelector("#scoped-hydrate-declarative-registries").textContent),Pe=`window.CustomElementRegistryPolyfill = { force: true };
${xt}`,We=`window.CustomElementRegistryPolyfill = { force: true };
${Dt}`,V=`import { adoptStyles, isServer } from 'lit';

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
`,oe=`import { LitElement, html } from 'lit';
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
`,re=`import { render } from '@lit-labs/ssr';
import { collectResult } from '@lit-labs/ssr/lib/render-result.js';
import { html } from 'lit';
import { writeFileSync } from 'fs';
import '../client/app.js';

const markup = await collectResult(render(html\`<demo-ssr-current-host></demo-ssr-current-host>\`));
console.log('rendered', markup.length, 'characters of declarative-shadow-DOM markup:');
console.log(markup);
writeFileSync('server-generated-index.html', markup);
`,Xe=`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the platform upgraded it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
);
`;u.scopedA={label:"scoped a",hint:"old polyfill + @open-wc/scoped-elements",note:"Baseline - what every @lion/ui page running today does. @open-wc/scoped-elements ScopedElementsMixin (what the published @lion/ui also implements) speaks only the 0.x contract: the registry is created with attachShadow({ customElements }) and read back off the shadow root. server/render.js server-renders the declarative shadow DOM with @lit-labs/ssr; client/hydrate.js reports what the browser, running the 0.x polyfill, did with it.",open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v0.js"],status:"Rendering with the 0.x polyfill…"},files:{"client/polyfill-v0.js":_e,"client/core-scoped-elements.js":V,"client/app.js":oe,"server/render.js":re,"client/hydrate.js":Xe,"client/styles.css":F}};u.scopedB={label:"scoped b",hint:"new polyfill + @open-wc/scoped-elements — avoid",note:"The scenario to avoid: the redesigned (spec 1.x) scoped-custom-element-registry polyfill, forced, under the SAME unmodified @open-wc/scoped-elements mixin as scoped a. That mixin always builds a 0.x-shaped attachShadow({ customElements, registry }) call; under the 1.x polyfill the resulting root has no importNode, and lit-html throws the moment it has to clone the child into it. Open the preview console (output below) to see the real error.",open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v1-forced.js"],status:"Rendering with the 1.x polyfill, forced…"},files:{"client/polyfill-v1-forced.js":Pe,"client/core-scoped-elements.js":V,"client/app.js":oe,"server/render.js":re,"client/hydrate.js":`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the platform tried to upgrade it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
  '— check the console for a TypeError on importNode.',
);
`,"client/styles.css":F}};u.scopedC={label:"recommended",hint:"patched polyfill + NextScopedElementsMixin — the ideal state",note:`The complete picture, as a component that actually looks like one: a card (slotted heading/content, an accessible faux-nested link + button) built with NextScopedElementsMixin under the hybrid-PATCHED 1.x polyfill. card-a and card-b both scope the SAME tag name, action-button, to a DIFFERENT class each - the two-packages-same-tag-name case: nothing in the markup says which is which, only each card's own scopedElements static does. A current-card, built with the SAME markup but @open-wc/scoped-elements, is on the same page for contrast - it still breaks. The scoping itself is now patched end to end: @lit-labs/ssr had no concept of a scoped registry at all - it resolved (and cached, forever, per template) every custom element tag against the one GLOBAL customElements.get(), never against whichever host's own scoped registry it was nested under, so card-a and card-b's action-button always came out as whichever class defined that tag name FIRST, server-side. patches/@lit-labs+ssr+4.1.0.patch (patch-package, applied automatically on install) fixes three spots in render-value.js/element-renderer.js/lit-element-renderer.js so each host's own registry wins server-side. Open the server stdout: card-a and card-b now render DIFFERENT shadow content (1392 vs 1394 chars) - the split is real on the server, not just claimed after hydration. This page now also shows a second pair, card-a-ssg/card-b-ssg (client/app-ssg.js), that is never hydrated at all: client/hydrate.js never imports that file, so the browser never learns those two tag names and never upgrades them - the server's declarative shadow DOM is the final output, forever, zero client JS. That pair sidesteps the one gap the hydrated pair still has: a real browser (or the polyfill loaded here) has no way to attach a per-shadow-root CustomElementRegistry at PARSE time, so the native upgrade process for demo-card-a/demo-card-b resolves their action-button against the single global registry before any of this page's own JS runs, and card-b still shows "(impl A)" once hydrated - a v1-spec/polyfill gap, not something another @lit-labs/ssr patch can fix. The SSG pair never hits that gap, because it is never upgraded at all.`,open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v0.js"],status:"Rendering with the 0.x polyfill…"},files:{"client/polyfill-v0.js":_e,"client/core-scoped-elements.js":V,"client/app.js":oe,"server/render.js":re,"client/hydrate.js":Xe,"client/styles.css":F}};u.scopedB={label:"scoped b",hint:"new polyfill + @open-wc/scoped-elements — avoid",note:"The scenario to avoid: the redesigned (spec 1.x) scoped-custom-element-registry polyfill, forced, under the SAME unmodified @open-wc/scoped-elements mixin as scoped a. That mixin always builds a 0.x-shaped attachShadow({ customElements, registry }) call; under the 1.x polyfill the resulting root has no importNode, and lit-html throws the moment it has to clone the child into it. Open the preview console (output below) to see the real error.",open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v1-forced.js"],status:"Rendering with the 1.x polyfill, forced…"},files:{"client/polyfill-v1-forced.js":Pe,"client/core-scoped-elements.js":V,"client/app.js":oe,"server/render.js":re,"client/hydrate.js":`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the platform tried to upgrade it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
  '— check the console for a TypeError on importNode.',
);
`,"client/styles.css":F}};u.scopedC={label:"recommended",hint:"patched polyfill + NextScopedElementsMixin — the ideal state",note:"The complete picture, as a component that actually looks like one: a card (slotted heading/content, an accessible faux-nested link + button) built with NextScopedElementsMixin under the hybrid-PATCHED 1.x polyfill. card-a and card-b both scope the SAME tag name, action-button, to a DIFFERENT class each - the two-packages-same-tag-name case: nothing in the markup says which is which, only each card's own scopedElements static does. A current-card, built with the SAME markup but @open-wc/scoped-elements, is on the same page for contrast - it still breaks. This is patched now: @lit-labs/ssr had no concept of a scoped registry at all - it resolved (and cached, forever, per template) every custom element tag against the one GLOBAL customElements.get(), never against whichever host's own scoped registry it was nested under, so card-a and card-b's action-button always came out as whichever class defined that tag name FIRST, server-side. patches/@lit-labs+ssr+4.1.0.patch (patch-package, applied automatically on install) fixes three spots: render-value.js now re-resolves the constructor per render against the current host's own registry when it has one, and stamps shadowrootcustomelementregistry on the <template> so a NATIVELY supporting browser leaves that root's registry null instead of global; element-renderer.js now passes that resolved class through instead of letting the renderer silently re-derive it from the global registry; lit-element-renderer.js actually instantiates it. Open the server stdout for this run: card-a and card-b now render DIFFERENT shadow content - the split is real on the server now, not just claimed after hydration. The remaining gap - no polyfill can hook the native HTML parser, so shadowrootcustomelementregistry does nothing under a FORCED polyfill like this scenario - is now closed too, at the hydration layer instead of the parser layer: client/hydrate.js detaches each scoped host's shadow content BEFORE importing app.js (so the global customElements.define() it does for action-button cannot reach it), then reattaches with a fresh, correctly-scoped CustomElementRegistry per host (packages-node/scoped-registry-hybrid-polyfill/src/hydrate-declarative-registries.js) - card-b now resolves to ActionButtonB even under this forced, pre-DSD-registry polyfill.",open:["client/app.js","client/app-ssg.js","client/core-scoped-elements.js","server/render.js","client/hydrate.js","client/hydrate-declarative-registries.js"],active:"client/app.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-hybrid-forced.js"],status:"Rendering current/card-a/card-b/card-a-ssg/card-b-ssg with the patched 1.x polyfill, forced…"},files:{"client/polyfill-hybrid-forced.js":We,"client/core-scoped-elements.js":V,"client/app.js":`import { LitElement, html, css } from 'lit';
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
`,"client/hydrate-declarative-registries.js":Nt,"client/hydrate.js":`import { detachScopedShadowRoots, reattachWithScopedRegistry } from './hydrate-declarative-registries.js';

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
`,"client/styles.css":F}};u.scopedD={label:"scoped d",hint:"patched polyfill + @open-wc/scoped-elements — narrower fix",note:'A fourth angle on scoped b: the SAME unmodified @open-wc/scoped-elements mixin, but under the patched 1.x polyfill (packages-node/scoped-registry-hybrid-polyfill) rather than a patched mixin. Reading the 1.x polyfill source turned up an asymmetry: `attachShadow` already aliases the 0.x `registry`/`customElements` option keys to `customElementRegistry` - `importNode`, `createElement` and `createElementNS` did not get the same aliasing, so the unmodified mixin building `importNode(node, { registry })` silently used the document global registry instead of the scoped one. Adding that alias to those three methods alone (not rewriting the mixin) is enough for this specific failure to go away - see that package README for the measured limits of this narrower fix, and compare with "recommended" for why the mixin still has to change too.',open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-hybrid-forced.js"],status:"Rendering with the hybrid-patched 1.x polyfill, forced…"},files:{"client/polyfill-hybrid-forced.js":We,"client/core-scoped-elements.js":V,"client/app.js":oe,"server/render.js":re,"client/hydrate.js":`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the hybrid-patched polyfill tried to upgrade it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
  '— compare with scoped b: the same mixin, the unpatched polyfill.',
);
`,"client/styles.css":F}};u.scopeIdea={label:"@scope idea",hint:"light DOM + @scope — dedup cost, measured live",note:`Follow-up to "recommended": that tab's cards each carry their own shadow root and their own copy of cardStyles (measured: 1199 bytes unique -> 5995 bytes once duplicated across 5 cards, ~99% of which gzip recovers on the wire - so the real cost is parse time and per-root CSSOM memory, not bandwidth). This tab builds the SAME visual card two ways - one shadow root + inline <style> per instance (today's DSD reality) vs light DOM + one shared <style> scoped with native @scope (:scope selector limits the rule set to matching subtrees, no DOM boundary needed) - and benchmarks both live for N = 5, 50 and 200 instances: construction time, serialized bytes, and document stylesheet count. Open the output below for the numbers this browser actually produced, not an estimate.`,open:["client/index.html","client/main.js"],active:"client/main.js",files:{"client/index.html":['<link rel="stylesheet" href="./styles.css">',"<h1>Shadow-DOM style duplication vs light-DOM + @scope</h1>","<p>Live benchmark, running in this browser now (the table below <em>is</em> the output, not a hidden console): for N = 5, 50 and 200 card instances, real construction time, real serialized bytes, real stylesheet count, for both approaches.</p>",'<h2 class="preview-heading">Live preview — same markup, same CSS, two different roots</h2>',"<p>One real &lt;shadow-card&gt; and one real &lt;scope-card&gt;, rendered right here (not removed, unlike the benchmark instances below). Pixel-identical by design — the difference is invisible on purpose, which is the whole point.</p>",'<div id="preview" class="card-preview"></div>','<table id="results" class="bench-results"><thead><tr><th>N</th><th>approach</th><th>time (ms)</th><th>bytes</th><th>stylesheets</th></tr></thead><tbody></tbody></table>','<p id="bench-note" class="bench-note"></p>','<div id="bench" hidden></div>','<script type="module" src="./main.js"><\\/script>',""].join("\\n"),"client/main.js":`// Same visual card as the "recommended" tab's cardStyles/cardTemplate, trimmed to what this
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
`,"client/styles.css":F}};const ze=e=>e.endsWith(".html")?"text/html":e.endsWith(".css")?"text/css":e.endsWith(".json")?"application/json":"sample/js";let y="client",Y=null;const Z=e=>import(e),Ve=async()=>{if(!Y){const[e,t,s,o]=await Promise.all([Z(`${$}importMapPerPackage.js`).then(n=>n.default),Z(`${$}packageMains.js`).then(n=>n.default),Z(`${$}importMapScopes.js`).then(n=>n.default).catch(()=>({})),Z(`${$}host.js`),Z(`${$}checkDemoContent.js`).then(n=>Y={...Y,...n}).catch(()=>{})]);Y={...Y,importMapPerPackage:(n=>n&&n.imports?{...n,imports:Object.fromEntries(Object.entries(n.imports).map(([d,i])=>[d,typeof i=="string"&&i[0]==="/"&&i[1]!=="/"?`${ue}${i}`:i]))}:n)(e),packageMains:t,importMapScopes:s,host:o}}return Y},I={log:[],exitCode:null,files:{}},Lt=()=>{let t=I.log.some(r=>r.stream==="browser")?`── server · stdout
`:"",s=!1;for(const r of I.log)r.stream==="browser"&&!s&&(s=!0,t+=`
── client · browser console
`),t+=r.stream==="stderr"?`! ${r.text}`:r.text;ve.textContent=t,ye.textContent=t;const o=I.log.filter(r=>r.stream==="stderr").length;Je.hidden=o===0,Je.textContent=o?`! ${o}`:"",o>0&&te.getAttribute("aria-expanded")!=="true"&&(te.setAttribute("aria-expanded","true"),ye.hidden=!1),Ce.textContent="";for(const[r,n]of Object.entries(I.files||{})){const d=document.createElement("li");d.textContent=`${r} (${n.length} chars)`,Ce.appendChild(d)}};window.addEventListener("message",e=>{const t=e.data;if(!t)return;if((t.source==="lion-node-demo-runner"||t.source==="lion-node-demo-runner-governance")&&(he.hidden=!0),t.source==="lion-node-demo-runner-governance"){const o=!!t.policy,r=!0;Me.textContent=[`served by the worker: ${t.controlled?"yes":"no"}`,`policy: ${o?"set by the worker":"none"}`,`eval: ${t.eval}`,`cross-origin fetch: ${t.crossOrigin}`,"own-origin posture: no policy expected, the browser is the boundary"].join(" · "),Me.dataset.consistent=String(r);return}if(t.source!=="lion-node-demo-runner")return;I.log=t.log||[],I.exitCode=t.exitCode,I.files=t.files||{},Lt();for(const[o,r]of Object.entries(I.files)){const n=`client${o}`;U.add(n),X.set(n,r),x.includes(n)||(x=[...x,n])}Object.keys(I.files).length&&(G=ke(G,{...Object.fromEntries(Object.entries(k.config.files).filter(([o])=>!k.config.files[o].hidden)),...Object.fromEntries(Array.from(X.keys()).map(o=>[o,""])),...Ze}));const s=I.log.find(o=>o.text.startsWith("build failed: "));f.textContent=s?`Build failed (exit code ${I.exitCode}): ${s.text.slice(14).trim()}`:`Finished with exit code ${I.exitCode}.`,f.dataset.state=I.exitCode===0?"ok":"error"});const He=document.querySelector("#boundary");let x=[];const U=new Set,X=new Map;let Ze={};const jt=e=>!(e in W)&&/(^|\/)node_modules\//.test(e),Kt=e=>jt(e)||e in W||U.has(e),Rt=e=>{const t=e.match(/^(?:client|server)\/node_modules\/(.+)$/);return t?`/deps/${t[1]}`:null},et=e=>{const t=x.filter(s=>s.startsWith("client/")).length;He.dataset.consistent=String(e.length===0),He.textContent=e.length?`client/server boundary: ${e.length} violation(s) — ${e.map(s=>s.message).join(" · ")}`:t?`client/server boundary: ${t} client file(s) checked the way a bundler checks them — no Node builtins, no imports from server/`:"client/server boundary: no client/ files here — server/ may import anything, Node builtins included",u[y].run?e.length&&(f.textContent=`Build failed: ${e[0].message}`,f.dataset.state="error"):(Ie.hidden=e.length===0,ve.textContent=e.map(s=>`! build failed: ${s.message}
`).join(""),e.length?(f.textContent=`Build failed: ${e[0].message}`,f.dataset.state="error"):f.dataset.state==="error"&&(f.textContent=u[y].status,f.dataset.state="ok"))},Mt=e=>{const t=new Set(Object.keys(e.imports).filter(s=>s.startsWith("node:")).flatMap(s=>[s,s.slice(5)]));return{imports:Object.fromEntries(Object.entries(e.imports).filter(([s])=>!t.has(s)))}};u.client.status="Served by the worker; the preview renders client/index.html.";const se=async e=>{y=e,U.clear(),X.clear();for(const g of Object.keys(W))U.add(g);const t=u[e];document.body.dataset.mode=e;for(const g of de.querySelectorAll('[role="tab"]'))g.setAttribute("aria-selected",String(g.dataset.mode===e));Et.textContent=t.note,Ie.hidden=!t.run,f.textContent="Not run yet.",f.dataset.state="running",he.hidden=!1,I.log=[],I.files={},I.exitCode=null,ve.textContent="",Ce.textContent="";const{importMapPerPackage:s,packageMains:o,importMapScopes:r,host:n,checkDemoContent:d,describeContentReport:i,decideRun:c}=await Ve();if(!Re.childElementCount)for(const g of Object.keys(s)){const v=document.createElement("li");v.textContent=g,Re.appendChild(v)}const a=d(t.files),l=c({report:a,sameOriginSandbox:dt});Qt.textContent=`${i(a)} — ${l.reason}`,Ke.textContent="";for(const g of a.findings){const v=document.createElement("li");v.textContent=`${g.file}:${g.line} ${g.rule} (${g.severity})`,Ke.appendChild(v)}if(!l.allow){k.config={importMap:{imports:{}},files:{}},f.textContent=l.reason,f.dataset.state="error";return}const A=n.buildFenceImportMap({importMapPerPackage:s,packageMains:o,importMapScopes:r},new URL(ue,location.href).href.replace(/\/$/,""),new URL("./shims",Ae).href),p=t.run?A:Mt(A);we=p,x=Object.keys(t.files);const h=t.run?"index.html":"client/index.html";P.htmlFile===h&&(P.htmlFile=""),P.htmlFile=h;const E=new Set("assert async_hooks buffer child_process cluster console crypto dgram diagnostics_channel dns events fs http http2 https inspector module net os path perf_hooks process querystring readline repl stream string_decoder timers tls tty url util v8 vm worker_threads zlib".split(" ")),w=g=>{if(g.startsWith(".")||g.startsWith("/")||g.startsWith("node:"))return null;const v=g.split("/"),D=g.startsWith("@")?v.slice(0,2).join("/"):v[0];return E.has(D)?null:D},b=g=>{const v=o[g],D=`node_modules/${g}/`,O=v?.indexOf(D)??-1;return O===-1?null:v.slice(O+D.length)},C=new Map;for(const[g,v]of Object.entries(t.files)){if(typeof v!="string")continue;const D=g.startsWith("server/")?"server":g.startsWith("client/")?"client":null;if(D)for(const O of v.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"\n]+)\1/g)){const q=O[2],ae=w(q);if(!ae)continue;const ge=`${D}\0${ae}`;C.has(ge)||C.set(ge,new Set),q.length>ae.length&&C.get(ge).add(q.slice(ae.length+1))}}const N={};for(const[g,v]of C){const[D,O]=g.split("\0");if(v.size)for(const q of v)N[`${D}/node_modules/${O}/${q}`]="";else{const q=b(O);N[`${D}/node_modules/${O}${q?`/${q}`:""}`]=""}}Ze=N,G=ke(G,{...t.files,...N});const S={imports:p.imports};k.config={importMap:S,files:De({files:t.files,run:t.run,importMap:p,visibleNames:x})},Q=[...t.open],B=t.active,R.filename=B,z(),f.textContent=t.run?t.run.status:t.status,f.dataset.state=t.run?"running":"ok",he.hidden=!0,et(xe(t.files))};k.addEventListener("compileDone",()=>{const e=Object.fromEntries((k.files||[]).filter(s=>x.includes(s.name)).map(s=>[s.name,s.content])),t=xe(e);u[y]?.run&&I.exitCode===null&&!t.length&&f.dataset.state!=="running"&&(f.textContent=u[y].run.status,f.dataset.state="running"),et(t)});for(const e of Object.keys(u)){const t=document.createElement("button");t.type="button",t.setAttribute("role","tab"),t.dataset.mode=e;const{label:s,hint:o}=u[e],r=document.createElement("span");r.className="mode-name",r.textContent=s;const n=document.createElement("span");n.className="mode-hint",n.textContent=o,t.append(r," ",n),t.addEventListener("click",()=>se(e)),de.appendChild(t)}const Jt=[...document.querySelectorAll(".view-rail button")],tt=e=>{document.body.dataset.view=e;for(const t of Jt)t.classList.toggle("is-active",t.dataset.view===e)};document.querySelector(".view-rail").addEventListener("click",e=>{const t=e.target.closest("button[data-view]");t&&tt(t.dataset.view)});tt("files");const M=document.querySelector("#parts"),J=[...M.querySelectorAll(":scope > .part-head[data-part]")],Ft=[...document.querySelectorAll(".mobile-tabs button")],ne=window.matchMedia("(max-width: 48rem)"),Ot=window.matchMedia("(prefers-reduced-motion: reduce)"),qt=()=>Ot.matches?"instant":"smooth";let le=null;const be=()=>{for(const e of Ft){const t=e.dataset.view===le;e.classList.toggle("is-active",t),t?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current")}},st=e=>{requestAnimationFrame(()=>e.scrollIntoView({behavior:qt(),block:"start"}))},Ht=e=>{const t=J.findIndex(s=>s.dataset.part===e);t!==-1&&(M.expanded.includes(t)||(M.expanded=[...M.expanded,t]),be(),st(J[t]))};let me=[];M.addEventListener("expanded-changed",()=>{const e=M.expanded.filter(t=>!me.includes(t));if(me=[...M.expanded],!!ne.matches)for(const t of e){const s=J[t].getBoundingClientRect().top;(s<48||s>window.innerHeight-57)&&st(J[t])}});let ot=0;const Ne=()=>{if(!ne.matches){le=null,be();return}let e=null;for(const t of J)t.getBoundingClientRect().top<=ot+1&&(e=t.dataset.part??null);e===null&&(e=J[0]?.dataset.part??null),e!==le&&(le=e,be())};let Qe=!1;window.addEventListener("scroll",()=>{Qe||(Qe=!0,requestAnimationFrame(()=>{Qe=!1,Ne()}))},{passive:!0});document.querySelector(".mobile-tabs").addEventListener("click",e=>{const t=e.target.closest("button[data-view]");t&&ne.matches&&Ht(t.dataset.view)});const rt=()=>{ne.matches&&(me=[J.findIndex(e=>e.dataset.part==="code")],M.expanded=[...me]),ot=J.length&&parseFloat(getComputedStyle(J[0]).scrollMarginTop)||0,Ne()};ne.addEventListener("change",rt);rt();new ResizeObserver(()=>Ne()).observe(M);const Ee=location.hash.match(/^#mode=([a-zA-Z0-9_-]+)$/);Ee&&u[Ee[1]]?se(Ee[1]):location.hash.match(/^#project=/)||se("client");const Ut=e=>{const t=new TextEncoder().encode(e);let s="";for(const o of t)s+=String.fromCharCode(o);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},Tt=e=>{const t=e.replace(/-/g,"+").replace(/_/g,"/"),s=atob(t+"=".repeat((4-t.length%4)%4)),o=Uint8Array.from(s,r=>r.charCodeAt(0));return new TextDecoder().decode(o)},Gt=(e,t)=>Ut(JSON.stringify({files:Object.entries(e).map(([s,o])=>({name:s,content:typeof o=="string"?o:o.content,...typeof o=="object"&&o.hidden?{hidden:!0}:{}})),...t?{run:t}:{}})),Yt=e=>{const t=JSON.parse(Tt(e)),s=Array.isArray(t)?t:t.files;return{files:Object.fromEntries(s.map(({name:r,content:n,hidden:d})=>[r,{filename:r,contentType:ze(r),content:n,...d?{hidden:!0}:{}}])),run:Array.isArray(t)?void 0:t.run}},L=document.querySelector("#share-link"),$t=()=>{const e=Object.fromEntries(Object.entries(k.config.files).filter(([,r])=>!(typeof r=="object"&&r.hidden))),t=u[y]?De({files:u[y].files,run:u[y].run,importMap:k.config.importMap,visibleNames:Object.keys(u[y].files)}):null,o=y!=="shared"&&u[y]&&Object.keys(e).length===Object.keys(u[y].files).length&&Object.keys(u[y].files).every(r=>e[r]?.content===t[r]?.content)?`#mode=${y}`:`#project=${Gt(e,u[y]?.run)}`;return history.replaceState(null,"",o),o.length},_t=8e3;L.addEventListener("click",async()=>{const e=$t();delete L.dataset.warn,delete L.dataset.copied,e>_t&&(L.dataset.warn="true");try{await Promise.race([navigator.clipboard.writeText(location.href),new Promise((t,s)=>setTimeout(()=>s(new Error("timed out")),2e3))]),L.dataset.warn?setTimeout(()=>delete L.dataset.warn,4e3):(L.dataset.copied="true",setTimeout(()=>delete L.dataset.copied,1600))}catch{L.dataset.warn&&setTimeout(()=>delete L.dataset.warn,4e3)}});const Ue=location.hash.match(/^#project=(.+)$/);if(Ue){for(const o of de.querySelectorAll('[role="tab"]'))o.setAttribute("aria-selected","false");const e=document.createElement("button");e.type="button",e.setAttribute("role","tab"),e.setAttribute("aria-selected","true"),e.dataset.mode="shared",e.textContent="shared (from URL)",de.prepend(e),y="shared";let t,s;try{({files:t,run:s}=Yt(Ue[1]))}catch(o){f.textContent=`Could not read #project= from the URL: ${o.message}`,f.dataset.state="error",t=null}t&&se("client").then(()=>Ve()).then(({importMapPerPackage:o,packageMains:r,host:n})=>{const d=n.buildFenceImportMap({importMapPerPackage:o,packageMains:r},new URL(ue,location.href).href.replace(/\/$/,""),new URL("./shims",Ae).href),i=Object.fromEntries(Object.entries(t).filter(([l])=>!t[l].hidden).map(([l,A])=>[l,typeof A=="string"?A:A.content]));x=Object.keys(i);const c=De({files:i,run:s,importMap:d,visibleNames:x});k.config={importMap:d,files:c};const a=!!s;P.htmlFile=c["index.html"]?"index.html":x.find(l=>l.endsWith(".html"))||x[0],Ie.hidden=!a,G=ke(G,i),Q=x,B=x[0]??null,B&&(R.filename=B),z(),f.textContent=a?s?.status??"Running the shared project…":"Shared project loaded from the URL.",f.dataset.state=a?"running":"ok",he.hidden=!a})}
