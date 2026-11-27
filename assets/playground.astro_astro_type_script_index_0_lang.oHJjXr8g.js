import"./playground-preview.Cvrxsvqu.js";import"./DemoTree.Bym4JiGz.js";import"./lion-progress-indicator.hHndt_rR.js";import{L as Ue}from"./LionAccordion.CCw3hAmZ.js";const je="ui-portal-section-accordion";class ze extends Ue{static get properties(){return{sections:{type:Boolean,reflect:!0},sectionsFrom:{type:String,attribute:"sections-from"}}}constructor(){super(),this.sections=!1,this.sectionsFrom="(min-width: 48.01rem)",this.__query=null,this.__onQueryChange=()=>{this.sections=!!this.__query?.matches},this.__swallowSectionClicks=e=>{if(!this.sections)return;const s=e.target;s.closest?.(".invoker")&&this.contains(s)&&e.stopPropagation()}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.__swallowSectionClicks,!0),this.__watch()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.__swallowSectionClicks,!0),this.__query?.removeEventListener("change",this.__onQueryChange)}updated(e){super.updated(e),e.has("sectionsFrom")&&this.isConnected&&this.__watch(),e.has("sections")&&(this.expanded=[...this.expanded])}__watch(){this.__query?.removeEventListener("change",this.__onQueryChange),this.__query=window.matchMedia(this.sectionsFrom),this.__query.addEventListener("change",this.__onQueryChange),this.__onQueryChange()}_setupInvoker(e){super._setupInvoker(e);const s=e.invoker.firstElementChild;s&&(s.__sectionKeydown||(s.__sectionKeydown=o=>{this.sections||o.key!=="Enter"&&o.key!==" "||(o.preventDefault(),s.click())},s.addEventListener("keydown",s.__sectionKeydown)),this.__applyControlSemantics(e))}_expand(e){super._expand(e),this.__applyControlSemantics(e)}_collapse(e){if(this.sections){this._expand(e);return}super._collapse(e),this.__applyControlSemantics(e)}__applyControlSemantics(e){const s=e.invoker.firstElementChild;s&&(this.sections?(s.removeAttribute("role"),s.removeAttribute("tabindex"),s.removeAttribute("aria-expanded"),s.removeAttribute("aria-controls")):(s.setAttribute("role","button"),s.setAttribute("tabindex","0"),s.setAttribute("aria-controls",e.content.id),s.setAttribute("aria-expanded",String(e.content.hasAttribute("expanded")))))}}customElements.get(je)||customElements.define(je,ze);const de="/lion",ae=de.endsWith("/")?de:`${de}/`,I=`${ae}lion-playground-node-demo/`,se=new URL(`${I}engine.js`,location.href).href,Ve=!1,R=document.querySelector("#project"),L=document.querySelector("#editor"),le=document.querySelector("#preview");L.project=R;le.project=R;le.htmlFile="index.html";const oe=document.querySelector("#modes"),y=document.querySelector("#status"),Ge=document.querySelector("#content-check"),Ee=document.querySelector("#findings"),ge=document.querySelector("#output"),ye=document.querySelector("#node-panes"),me=document.querySelector("#files"),ke=document.querySelector("#packages"),Ye=document.querySelector("#mode-note"),Ce=document.querySelector("#governance"),re=document.querySelector("#busy");let P=document.querySelector("#file-tree");const Le=t=>t.endsWith(".html")?"html":t.endsWith(".js")||t.endsWith(".mjs")?"javascript":t.endsWith(".json")?"data_object":t.endsWith(".css")?"css":t.endsWith(".md")?"description":"draft",ue=(t,e)=>{const s=document.createElement("span");s.className="material-symbols-outlined",s.setAttribute("aria-hidden","true"),s.textContent=e,t.prepend(s)},Ze={client:["web","in the browser"],server:["dns","on the server"]},U={"client/polyfill-v0.js":"client/node_modules/@webcomponents/scoped-custom-element-registry","client/polyfill-v1-forced.js":"client/node_modules/@lion/scoped-registry-v1-polyfill (poc/scoped-registry-spec-v1)","client/polyfill-hybrid-forced.js":"client/node_modules/@lion/scoped-registry-hybrid-polyfill"},be=(t,e)=>{const s={children:new Map};for(const d of Object.keys(e)){const a=(U[d]??d).split("/");let l=s;a.forEach((h,f)=>{l.children.has(h)||l.children.set(h,{children:new Map}),l=l.children.get(h),f===a.length-1&&(l.file=d)})}const o=new Map(Array.from(t.querySelectorAll?.("[data-folder]")??[]).map(d=>[d.dataset.path,d.getAttribute("aria-expanded")==="true"])),n=document.createElement("demo-tree");n.id=t.id;const r=(d,a,l)=>{const h=document.createElement("div");h.setAttribute("role","treeitem");const f=document.createElement("span");return f.textContent=a,h.append(f),ue(h,l),d.appendChild(h),h},m=(d,a,l,h,f)=>{const p=h===0?Ze[a]:void 0,C=a==="node_modules",u=r(d,a,p?p[0]:C?"folder_zip":"folder_open");u.dataset.folder="",u.dataset.path=f;const k=o.has(f)?o.get(f):!C;if(u.setAttribute("aria-expanded",String(k)),p){u.dataset.side=a;const c=document.createElement("span");c.className="tree-hint",c.textContent=p[1],u.append(c)}else if(C){const c=document.createElement("span");c.className="tree-hint",c.textContent="external dependency",u.append(c)}!p&&!C&&!k&&(u.querySelector(".material-symbols-outlined").textContent="folder");const b=document.createElement("demo-tree");b.hidden=!k,C&&(u.dataset.external="",b.dataset.external=""),i(b,l,h+1,f),d.appendChild(b),u.addEventListener("click",()=>{const c=u.getAttribute("aria-expanded")!=="true";u.setAttribute("aria-expanded",String(c)),p||(u.querySelector(".material-symbols-outlined").textContent=c?"folder_open":"folder"),b.hidden=!c})};function i(d,a,l,h){for(const[f,p]of a.children)if(p.file){const C=!(p.file in U)&&/(^|\/)node_modules\//.test(p.file),u=p.file in U,k=C||u||D.has(p.file),b=r(d,f,k?"lock":Le(f));b.dataset.file=p.file,C?(b.dataset.readonly="",b.title=`${f}: fetched from node_modules, read-only`,b.addEventListener("click",()=>{ee(p.file)})):u||D.has(p.file)?(b.dataset.readonly="",b.title=u?`${p.file}: shown here because it is external to this demo, not because it is uneditable`:`${p.file} (read-only: regenerated on the next run)`,b.addEventListener("click",()=>{ee(p.file)})):b.addEventListener("click",()=>{ee(p.file)})}else p.children.size&&m(d,f,p,l,h?`${h}/${f}`:f)}return i(n,s,0,""),t.replaceWith(n),n},M=document.querySelector("#open-files"),$=M.parentElement,we=()=>{const t=$.scrollWidth>$.clientWidth+1;$.classList.toggle("is-overflowing",t),$.classList.toggle("is-at-end",$.scrollLeft+$.clientWidth>=$.scrollWidth-1)};$.addEventListener("scroll",we,{passive:!0});new ResizeObserver(we).observe($);let w=[],v=null,J=null;const V=()=>{M.textContent="",w.forEach(t=>{const e=document.createElement("div");e.slot="tab",e.draggable=!0,e.dataset.file=t;const s=document.createElement("span"),o=t.split("/").pop(),n=w.some(i=>i!==t&&i.split("/").pop()===o);s.textContent=n?t:o,e.title=t;const r=document.createElement("button");r.type="button",r.className="close",r.setAttribute("aria-label",`Close ${t}`),ue(r,"close"),r.addEventListener("click",i=>{i.stopPropagation(),et(t)}),e.append(s,r),ue(e,Le(t)),at(t)&&(e.dataset.readonly="",e.title=D.has(t)?`${t} (read-only: regenerated on the next run)`:`${t} (read-only)`),e.addEventListener("dragstart",i=>{J=t,e.classList.add("dragging"),i.dataTransfer?.setData("text/plain",t)}),e.addEventListener("dragend",()=>{e.classList.remove("dragging"),J=null,Re()}),e.addEventListener("dragover",i=>{if(!J||J===t)return;i.preventDefault();const d=M.querySelector(`[slot="tab"][data-file="${CSS.escape(J)}"]`);if(!d||d===e)return;const a=e.getBoundingClientRect(),l=i.clientX>a.left+a.width/2;M.insertBefore(d,l?e.nextSibling:e),d.__panel&&M.insertBefore(d.__panel,d.nextSibling)}),e.addEventListener("drop",i=>{i.preventDefault(),Re()}),M.appendChild(e),e.getAttribute("role")||e.setAttribute("role","tab"),e.setAttribute("aria-selected",String(t===v)),e.tabIndex=t===v?0:-1,e.hasAttribute("aria-controls")||e.setAttribute("aria-controls","editor");const m=document.createElement("div");m.slot="panel",m.hidden=!0,m.setAttribute("aria-hidden","true"),e.__panel=m,M.appendChild(m)}),M.selectedIndex=Math.max(0,w.indexOf(v)),requestAnimationFrame(we),L.readonly=D.has(v);for(const t of P.querySelectorAll('[role="treeitem"][data-file]'))t.dataset.file===v?t.setAttribute("aria-current","true"):t.removeAttribute("aria-current")},Ke=new Set("area base br col embed hr img input link meta param source track wbr".split(" ")),Qe=t=>{const e=t.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g)??[],s=[];let o=0;for(const n of e){if(/^<!--/.test(n)){s.push({depth:o,text:n.trim()});continue}if(n.match(/^<\/([a-zA-Z][\w-]*)/)){o=Math.max(0,o-1),s.push({depth:o,text:n.trim()});continue}const m=n.match(/^<([a-zA-Z][\w-]*)/);if(m){s.push({depth:o,text:n.trim()}),/\/>\s*$/.test(n)||Ke.has(m[1].toLowerCase())||(o+=1);continue}const i=n.trim();i&&s.push({depth:o,text:i})}return s.map(({depth:n,text:r})=>"  ".repeat(n)+r).join(`
`)},F=t=>t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Xe=t=>(t.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g)??[]).map(e=>{if(/^<!--/.test(e))return`<span class="html-comment">${F(e)}</span>`;const s=e.match(/^(<\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?>)$/);if(!s)return F(e);const[,o,n,r,m]=s,i=r.replace(/([\w-:]+)(\s*=\s*)("[^"]*"|'[^']*')/g,(d,a,l,h)=>`<span class="html-attr">${F(a)}</span>${F(l)}<span class="html-string">${F(h)}</span>`);return`<span class="html-tag">${F(o)}${F(n)}</span>${i}<span class="html-tag">${F(m)}</span>`}).join(""),Ae=(t,e)=>{t.endsWith(".html")?W.innerHTML=Xe(Qe(e)):W.textContent=e},W=document.querySelector("#generated-view"),ee=t=>{if(w.includes(t)||(w=[...w,t]),v=t,z.has(t))Ae(t,z.get(t)),W.hidden=!1,L.hidden=!0;else{const e=lt(t);e?(W.textContent=`Loading ${e} …`,W.hidden=!1,L.hidden=!0,fetch(e).then(s=>s.ok?s.text():Promise.reject(new Error(`${s.status} ${s.statusText}`))).then(s=>{z.set(t,s),v===t&&Ae(t,s)}).catch(s=>{v===t&&(W.textContent=`Could not load ${e}: ${s.message}`)})):(L.filename=t,W.hidden=!0,L.hidden=!1)}V()},et=t=>{const e=w.indexOf(t);w=w.filter(s=>s!==t),v===t&&(v=w[Math.min(e,w.length-1)]??null,v&&(L.filename=v)),V()},Re=()=>{const t=[...M.querySelectorAll('[slot="tab"]')].map(e=>e.dataset.file);t.length===w.length&&(w=t),J=null,V()},tt=(t,e)=>{const s=w.indexOf(t),o=s+e;o<0||o>=w.length||(w=w.map((n,r)=>r===s?w[o]:r===o?w[s]:n),V())};M.addEventListener("click",t=>{const e=t.target.closest('[slot="tab"]');e?.dataset.file&&ee(e.dataset.file)});document.addEventListener("keydown",t=>{!t.altKey||t.key!=="ArrowLeft"&&t.key!=="ArrowRight"||t.target instanceof Element&&t.target.closest("#editor")||v&&(t.preventDefault(),tt(v,t.key==="ArrowLeft"?-1:1))});function ve(t,e){const s=new Set("assert async_hooks buffer child_process cluster console crypto dgram diagnostics_channel dns events fs http http2 https inspector module net os path perf_hooks process querystring readline repl stream string_decoder timers tls tty url util v8 vm worker_threads zlib".split(" ")),o=[];for(const[n,r]of Object.entries(t))!n.startsWith("client/")||typeof r!="string"||r.split(`
`).forEach((m,i)=>{for(const d of m.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"\n]+)\1/g)){let a=d[2];e&&a.startsWith(e)&&(a=a.slice(e.length).replace(/^\/+/,"").replace(/\.js$/,"").replace("fs-promises","fs/promises").replace(/-/g,"_"));const l=`${n}:${i+1}`;a.startsWith("node:")||s.has(a.split("/")[0])?o.push({file:n,line:i+1,specifier:a,message:`${l} imports "${a}", a Node builtin — client/ runs in the browser, where there is no "${a}". Move this code to server/, or have the server send its result to the client.`}):/^\.\.?\//.test(a)&&new URL(a,`file:///${n}`).pathname.startsWith("/server/")&&o.push({file:n,line:i+1,specifier:a,message:`${l} imports "${a}", which is server code — client/ runs in the browser, and server/ is never sent to it. Have the server send its result to the client instead.`})}});return o}function Oe(t,e){const s=new Set,o=l=>{const h=l.lastIndexOf("/");return h===-1?"":l.slice(0,h)},n=(l,h)=>{const f=o(l).split("/").filter(Boolean);for(const p of h.split("/"))p==="."||p===""||(p===".."?f.pop():f.push(p));return f.join("/")},r=new Map,m=/^import\s+(?:([\w*{}\s,]+)\s+from\s+)?(['"])((?:\.\.?\/)?[^'"]+)\2;?\s*$/gm,i=l=>{if(s.has(l))return"";s.add(l);const h=e[l];if(h==null)throw new Error(`inlineRelativeImports: ${t} needs missing file ${l}`);return h.replace(m,(f,p,C,u)=>{if(u.startsWith("./")||u.startsWith("../"))return i(n(l,u));if(r.has(u)||r.set(u,new Set),p)for(const k of p.trim().replace(/^\{|\}$/g,"").split(",").map(b=>b.trim()).filter(Boolean))r.get(u).add(k);return""})},d=i(t),a=[...r.entries()].map(([l,h])=>h.size?`import { ${[...h].join(", ")} } from '${l}';`:"").filter(Boolean).join(`
`);return a?`${a}
${d}`:d}const st=({names:t,entry:e,hydrate:s,polyfill:o})=>`const checkBoundary = ${ve.toString()};
const names = ${JSON.stringify(t)};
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
  ${JSON.stringify(new URL("./shims/",se).href)},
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
  const { runDemo } = await import(${JSON.stringify(se)});
  const entryUrl = new URL(${JSON.stringify(e)}, location.href).href;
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
    const response = server.files['/response.html'] || '';
    if (document.body.setHTMLUnsafe) document.body.setHTMLUnsafe(response);
    else document.body.innerHTML = response;
    const browserConsole = (...args) => log.push({ stream: 'browser', text: args.map(String).join(' ') + '\\n' });
    globalThis.console = { log: browserConsole, info: browserConsole, debug: browserConsole, warn: browserConsole, error: browserConsole };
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
`,xe=({files:t,run:e,importMap:s,visibleNames:o})=>{const n=`<script type="importmap">${JSON.stringify(s).replace(/</g,"\\u003c")}<\/script>`,r={...t},m=new Set;return e&&(e.entry&&(r[e.entry]=Oe(e.entry,t)),e.hydrate&&(r[e.hydrate]=Oe(e.hydrate,t)),r["index.html"]=`<script type="module" src="./boot.js"><\/script>
`,r["boot.js"]=st({names:o,entry:e.entry,hydrate:e.hydrate,polyfill:e.polyfill,useBlobEntry:e.useBlobEntry}),m.add("index.html"),m.add("boot.js")),Object.fromEntries(Object.entries(r).map(([i,d])=>[i,{filename:i,contentType:Fe(i),content:i.endsWith(".html")?`${n}
${d}`:d,...m.has(i)?{hidden:!0}:{}}]))},q=`:root {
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
`,g={client:{label:"client",hint:"browser",note:"client/ is what a browser runs: index.html is the document and main.js its module. There is no filesystem and no Node builtins on this side — a client file that imports fs, path or process fails the build check, the way a bundler fails it, and the document has no import for them either.",open:["client/index.html","client/main.js"],active:"client/index.html",files:{"client/index.html":['<link rel="stylesheet" href="./styles.css">',"<h1>A Lion component, running in the browser</h1>",'<lion-input label="Your name"></lion-input>',"<lion-button>Save</lion-button>",'<script type="module" src="./main.js"><\/script>',""].join(`
`),"client/main.js":`import '@lion/ui/define/lion-input.js';
import '@lion/ui/define/lion-button.js';

const button = document.querySelector('lion-button');
button.addEventListener('click', () => {
  button.textContent = 'Saved';
});
`,"client/styles.css":q}},server:{label:"server",hint:"node",note:"server/ is what a server runs: main.js reads server/data.json, writes out.txt, prints to stdout and starts a worker thread that answers with a message. There is no real server — this runs in your browser, against an in-memory filesystem and a dependency-free layer that answers Node’s API (fs, path, process, os, util, events, url, worker_threads); the worker is a real Web Worker. A server has no page, so its result is the console.",open:["server/main.js","server/worker.js"],active:"server/main.js",run:{entry:"server/main.js",status:"Running server/main.js…"},files:{"server/main.js":`import { readFileSync, writeFileSync, readdirSync } from 'fs';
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
  'response.html',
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
`,"client/styles.css":q}}},_e=JSON.parse(document.querySelector("#scoped-polyfill-v0").textContent),ot=JSON.parse(document.querySelector("#scoped-polyfill-v1").textContent),rt=JSON.parse(document.querySelector("#scoped-polyfill-hybrid").textContent),Te=`window.CustomElementRegistryPolyfill = { force: true };
${ot}`,Ne=`window.CustomElementRegistryPolyfill = { force: true };
${rt}`,G=`import { adoptStyles, isServer } from 'lit';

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
        const rootRegistry = declarativeRoot.customElementRegistry;
        if (rootRegistry) this.registry = rootRegistry;
        else if (!this.registry) this.registry = supportsScopedRegistry() ? new CustomElementRegistry() : customElements;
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
`,Z=`import { LitElement, html } from 'lit';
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
`,K=`import { render } from '@lit-labs/ssr';
import { collectResult } from '@lit-labs/ssr/lib/render-result.js';
import { html } from 'lit';
import { writeFileSync } from 'fs';
import '../client/app.js';

const markup = await collectResult(render(html\`<demo-ssr-current-host></demo-ssr-current-host>\`));
console.log('rendered', markup.length, 'characters of declarative-shadow-DOM markup:');
console.log(markup);
writeFileSync('response.html', markup);
`,Be=`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the platform upgraded it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
);
`;g.scopedA={label:"scoped a",hint:"old polyfill + @open-wc/scoped-elements",note:"Baseline - what every @lion/ui page running today does. @open-wc/scoped-elements ScopedElementsMixin (what the published @lion/ui also implements) speaks only the 0.x contract: the registry is created with attachShadow({ customElements }) and read back off the shadow root. server/render.js server-renders the declarative shadow DOM with @lit-labs/ssr; client/hydrate.js reports what the browser, running the 0.x polyfill, did with it.",open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v0.js"],status:"Rendering with the 0.x polyfill…"},files:{"client/polyfill-v0.js":_e,"client/core-scoped-elements.js":G,"client/app.js":Z,"server/render.js":K,"client/hydrate.js":Be,"client/styles.css":q}};g.scopedB={label:"scoped b",hint:"new polyfill + @open-wc/scoped-elements — avoid",note:"The scenario to avoid: the redesigned (spec 1.x) scoped-custom-element-registry polyfill, forced, under the SAME unmodified @open-wc/scoped-elements mixin as scoped a. That mixin always builds a 0.x-shaped attachShadow({ customElements, registry }) call; under the 1.x polyfill the resulting root has no importNode, and lit-html throws the moment it has to clone the child into it. Open the preview console (output below) to see the real error.",open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v1-forced.js"],status:"Rendering with the 1.x polyfill, forced…"},files:{"client/polyfill-v1-forced.js":Te,"client/core-scoped-elements.js":G,"client/app.js":Z,"server/render.js":K,"client/hydrate.js":`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the platform tried to upgrade it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
  '— check the console for a TypeError on importNode.',
);
`,"client/styles.css":q}};g.scopedC={label:"recommended",hint:"patched polyfill + NextScopedElementsMixin — the ideal state",note:`The complete picture, as a component that actually looks like one: a card (slotted heading/content, an accessible faux-nested link + button) built with NextScopedElementsMixin under the hybrid-PATCHED 1.x polyfill. card-a and card-b both scope the SAME tag name, action-button, to a DIFFERENT class each - the two-packages-same-tag-name case: nothing in the markup says which is which, only each card's own scopedElements static does. A current-card, built with the SAME markup but @open-wc/scoped-elements, is on the same page for contrast - it still breaks. The scoping itself is now patched end to end: @lit-labs/ssr had no concept of a scoped registry at all - it resolved (and cached, forever, per template) every custom element tag against the one GLOBAL customElements.get(), never against whichever host's own scoped registry it was nested under, so card-a and card-b's action-button always came out as whichever class defined that tag name FIRST, server-side. patches/@lit-labs+ssr+4.1.0.patch (patch-package, applied automatically on install) fixes three spots in render-value.js/element-renderer.js/lit-element-renderer.js so each host's own registry wins server-side. Open the server stdout: card-a and card-b now render DIFFERENT shadow content (1392 vs 1394 chars) - the split is real on the server, not just claimed after hydration. This page now also shows a second pair, card-a-ssg/card-b-ssg (client/app-ssg.js), that is never hydrated at all: client/hydrate.js never imports that file, so the browser never learns those two tag names and never upgrades them - the server's declarative shadow DOM is the final output, forever, zero client JS. That pair sidesteps the one gap the hydrated pair still has: a real browser (or the polyfill loaded here) has no way to attach a per-shadow-root CustomElementRegistry at PARSE time, so the native upgrade process for demo-card-a/demo-card-b resolves their action-button against the single global registry before any of this page's own JS runs, and card-b still shows "(impl A)" once hydrated - a v1-spec/polyfill gap, not something another @lit-labs/ssr patch can fix. The SSG pair never hits that gap, because it is never upgraded at all.`,open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v0.js"],status:"Rendering with the 0.x polyfill…"},files:{"client/polyfill-v0.js":_e,"client/core-scoped-elements.js":G,"client/app.js":Z,"server/render.js":K,"client/hydrate.js":Be,"client/styles.css":q}};g.scopedB={label:"scoped b",hint:"new polyfill + @open-wc/scoped-elements — avoid",note:"The scenario to avoid: the redesigned (spec 1.x) scoped-custom-element-registry polyfill, forced, under the SAME unmodified @open-wc/scoped-elements mixin as scoped a. That mixin always builds a 0.x-shaped attachShadow({ customElements, registry }) call; under the 1.x polyfill the resulting root has no importNode, and lit-html throws the moment it has to clone the child into it. Open the preview console (output below) to see the real error.",open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-v1-forced.js"],status:"Rendering with the 1.x polyfill, forced…"},files:{"client/polyfill-v1-forced.js":Te,"client/core-scoped-elements.js":G,"client/app.js":Z,"server/render.js":K,"client/hydrate.js":`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the platform tried to upgrade it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
  '— check the console for a TypeError on importNode.',
);
`,"client/styles.css":q}};g.scopedC={label:"recommended",hint:"patched polyfill + NextScopedElementsMixin — the ideal state",note:`The complete picture, as a component that actually looks like one: a card (slotted heading/content, an accessible faux-nested link + button) built with NextScopedElementsMixin under the hybrid-PATCHED 1.x polyfill. card-a and card-b both scope the SAME tag name, action-button, to a DIFFERENT class each - the two-packages-same-tag-name case: nothing in the markup says which is which, only each card's own scopedElements static does. A current-card, built with the SAME markup but @open-wc/scoped-elements, is on the same page for contrast - it still breaks. This is patched now: @lit-labs/ssr had no concept of a scoped registry at all - it resolved (and cached, forever, per template) every custom element tag against the one GLOBAL customElements.get(), never against whichever host's own scoped registry it was nested under, so card-a and card-b's action-button always came out as whichever class defined that tag name FIRST, server-side. patches/@lit-labs+ssr+4.1.0.patch (patch-package, applied automatically on install) fixes three spots: render-value.js now re-resolves the constructor per render against the current host's own registry when it has one; element-renderer.js now passes that resolved class through instead of letting the renderer silently re-derive it from the global registry; lit-element-renderer.js actually instantiates it. Open the server stdout for this run: card-a and card-b now render DIFFERENT shadow content (1392 vs 1394 chars) - the split is real on the server now, not just claimed after hydration. One honest gap left, found while patching: the BROWSER hydration still shows both as "(impl A)" - no real browser (or the polyfill loaded here) supports a true per-shadow-root CustomElementRegistry at parse time, so the native upgrade process resolves the already-parsed action-button tags against the one global registry before any of this page's own JS runs; fixing that needs the v1 spec and a real polyfill for it, not another @lit-labs/ssr patch.`,open:["client/app.js","client/app-ssg.js","client/core-scoped-elements.js","server/render.js","client/hydrate.js"],active:"client/app.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-hybrid-forced.js"],status:"Rendering current/card-a/card-b/card-a-ssg/card-b-ssg with the patched 1.x polyfill, forced…"},files:{"client/polyfill-hybrid-forced.js":Ne,"client/core-scoped-elements.js":G,"client/app.js":`import { LitElement, html, css } from 'lit';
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
const cardStyles = css\`
  .card { position: relative; max-width: 24rem; padding: 1rem; border: 1px solid #d1d5db; border-radius: 8px; }
  .card-heading { margin: 0 0 0.5rem; font-size: 1.1rem; }
  .card-heading ::slotted(a) { color: inherit; text-decoration: none; }
  .card-heading ::slotted(a)::after { content: ''; position: absolute; inset: 0; z-index: 1; }
  .card-content { margin: 0 0 0.75rem; color: #4b5563; }
  .card-action { position: relative; z-index: 2; }
\`;
const cardTemplate = () => html\`
  <article class="card">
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
    <a slot="heading" href="#">current card (@open-wc/scoped-elements)</a>
    <p slot="content">Rendered on the server, hydrated in the browser.</p>
  </demo-current-card>
\`));
const cardAMarkup = await collectResult(render(html\`
  <demo-card-a>
    <a slot="heading" href="#">card a - hydrated (action-button = ActionButtonA)</a>
    <p slot="content">Rendered on the server, hydrated in the browser.</p>
  </demo-card-a>
\`));
const cardBMarkup = await collectResult(render(html\`
  <demo-card-b>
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
    <a slot="heading" href="#">card a - SSG, no hydration (action-button = ActionButtonA)</a>
    <p slot="content">Rendered on the server. Never hydrated - this is the final HTML.</p>
  </demo-card-a-ssg>
\`));
const cardBSsgMarkup = await collectResult(render(html\`
  <demo-card-b-ssg>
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
  'response.html',
  currentMarkup + '\\n' + cardAMarkup + '\\n' + cardBMarkup + '\\n' + cardASsgMarkup + '\\n' + cardBSsgMarkup,
);
`,"client/hydrate.js":`import './app.js';

// No registry to register, no hash to match: NextScopedElementsMixin's own attachShadow claims the
// already-rendered declarative shadow root the moment a card upgrades - that upgrade is what the import
// above (for its side effect: customElements.define) triggers. This file only reports what happened;
// it has nothing left to wire up itself.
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
`,"client/styles.css":q}};g.scopedD={label:"scoped d",hint:"patched polyfill + @open-wc/scoped-elements — narrower fix",note:'A fourth angle on scoped b: the SAME unmodified @open-wc/scoped-elements mixin, but under the patched 1.x polyfill (packages-node/scoped-registry-hybrid-polyfill) rather than a patched mixin. Reading the 1.x polyfill source turned up an asymmetry: `attachShadow` already aliases the 0.x `registry`/`customElements` option keys to `customElementRegistry` - `importNode`, `createElement` and `createElementNS` did not get the same aliasing, so the unmodified mixin building `importNode(node, { registry })` silently used the document global registry instead of the scoped one. Adding that alias to those three methods alone (not rewriting the mixin) is enough for this specific failure to go away - see that package README for the measured limits of this narrower fix, and compare with "recommended" for why the mixin still has to change too.',open:["client/app.js","client/core-scoped-elements.js","server/render.js"],active:"server/render.js",run:{entry:"server/render.js",hydrate:"client/hydrate.js",polyfill:["client/polyfill-hybrid-forced.js"],status:"Rendering with the hybrid-patched 1.x polyfill, forced…"},files:{"client/polyfill-hybrid-forced.js":Ne,"client/core-scoped-elements.js":G,"client/app.js":Z,"server/render.js":K,"client/hydrate.js":`await customElements.whenDefined('demo-ssr-current-host');
const host = document.querySelector('demo-ssr-current-host');
console.log(
  'current (@open-wc/scoped-elements) host, after the hybrid-patched polyfill tried to upgrade it: shadow content is',
  host.shadowRoot ? JSON.stringify(host.shadowRoot.innerHTML.slice(0, 120)) : '(no shadow root)',
  '— compare with scoped b: the same mixin, the unpatched polyfill.',
);
`,"client/styles.css":q}};const Fe=t=>t.endsWith(".html")?"text/html":t.endsWith(".css")?"text/css":t.endsWith(".json")?"application/json":"sample/js";let S="client",H=null;const Y=t=>import(t),qe=async()=>{if(!H){const[t,e,s,o]=await Promise.all([Y(`${I}importMapPerPackage.js`).then(r=>r.default),Y(`${I}packageMains.js`).then(r=>r.default),Y(`${I}importMapScopes.js`).then(r=>r.default).catch(()=>({})),Y(`${I}host.js`),Y(`${I}checkDemoContent.js`).then(r=>H={...H,...r}).catch(()=>{})]);H={...H,importMapPerPackage:(r=>r&&r.imports?{...r,imports:Object.fromEntries(Object.entries(r.imports).map(([m,i])=>[m,typeof i=="string"&&i[0]==="/"&&i[1]!=="/"?`${ae}${i}`:i]))}:r)(t),packageMains:e,importMapScopes:s,host:o}}return H},j={log:[],exitCode:null,files:{}},nt=()=>{let e=j.log.some(o=>o.stream==="browser")?`── server · stdout
`:"",s=!1;for(const o of j.log)o.stream==="browser"&&!s&&(s=!0,e+=`
── client · browser console
`),e+=o.stream==="stderr"?`! ${o.text}`:o.text;ge.textContent=e,me.textContent="";for(const[o,n]of Object.entries(j.files||{})){const r=document.createElement("li");r.textContent=`${o} (${n.length} chars)`,me.appendChild(r)}};window.addEventListener("message",t=>{const e=t.data;if(!e)return;if((e.source==="lion-node-demo-runner"||e.source==="lion-node-demo-runner-governance")&&(re.hidden=!0),e.source==="lion-node-demo-runner-governance"){const o=!!e.policy,n=!0;Ce.textContent=[`served by the worker: ${e.controlled?"yes":"no"}`,`policy: ${o?"set by the worker":"none"}`,`eval: ${e.eval}`,`cross-origin fetch: ${e.crossOrigin}`,"own-origin posture: no policy expected, the browser is the boundary"].join(" · "),Ce.dataset.consistent=String(n);return}if(e.source!=="lion-node-demo-runner")return;j.log=e.log||[],j.exitCode=e.exitCode,j.files=e.files||{},nt();for(const[o,n]of Object.entries(j.files)){const r=`client${o}`;D.add(r),z.set(r,n),E.includes(r)||(E=[...E,r])}Object.keys(j.files).length&&(P=be(P,{...Object.fromEntries(Object.entries(R.config.files).filter(([o])=>!R.config.files[o].hidden)),...Object.fromEntries(Array.from(z.keys()).map(o=>[o,""])),...De}));const s=j.log.find(o=>o.text.startsWith("build failed: "));y.textContent=s?`Build failed (exit code ${j.exitCode}): ${s.text.slice(14).trim()}`:`Finished with exit code ${j.exitCode}.`,y.dataset.state=j.exitCode===0?"ok":"error"});const Me=document.querySelector("#boundary");let E=[];const D=new Set,z=new Map;let De={};const it=t=>!(t in U)&&/(^|\/)node_modules\//.test(t),at=t=>it(t)||t in U||D.has(t),lt=t=>{const e=t.match(/^(?:client|server)\/node_modules\/(.+)$/);return e?`/deps/${e[1]}`:null},We=t=>{const e=E.filter(s=>s.startsWith("client/")).length;Me.dataset.consistent=String(t.length===0),Me.textContent=t.length?`client/server boundary: ${t.length} violation(s) — ${t.map(s=>s.message).join(" · ")}`:e?`client/server boundary: ${e} client file(s) checked the way a bundler checks them — no Node builtins, no imports from server/`:"client/server boundary: no client/ files here — server/ may import anything, Node builtins included",g[S].run?t.length&&(y.textContent=`Build failed: ${t[0].message}`,y.dataset.state="error"):(ye.hidden=t.length===0,ge.textContent=t.map(s=>`! build failed: ${s.message}
`).join(""),t.length?(y.textContent=`Build failed: ${t[0].message}`,y.dataset.state="error"):y.dataset.state==="error"&&(y.textContent=g[S].status,y.dataset.state="ok"))},ct=t=>{const e=new Set(Object.keys(t.imports).filter(s=>s.startsWith("node:")).flatMap(s=>[s,s.slice(5)]));return{imports:Object.fromEntries(Object.entries(t.imports).filter(([s])=>!e.has(s)))}};g.client.status="Served by the worker; the preview renders client/index.html.";const ne=async t=>{S=t,D.clear(),z.clear();for(const c of Object.keys(U))D.add(c);const e=g[t];document.body.dataset.mode=t;for(const c of oe.querySelectorAll('[role="tab"]'))c.setAttribute("aria-selected",String(c.dataset.mode===t));Ye.textContent=e.note,ye.hidden=!e.run,y.textContent="Not run yet.",y.dataset.state="running",re.hidden=!1,j.log=[],j.files={},j.exitCode=null,ge.textContent="",me.textContent="";const{importMapPerPackage:s,packageMains:o,importMapScopes:n,host:r,checkDemoContent:m,describeContentReport:i,decideRun:d}=await qe();if(!ke.childElementCount)for(const c of Object.keys(s)){const x=document.createElement("li");x.textContent=c,ke.appendChild(x)}const a=m(e.files),l=d({report:a,sameOriginSandbox:Ve});Ge.textContent=`${i(a)} — ${l.reason}`,Ee.textContent="";for(const c of a.findings){const x=document.createElement("li");x.textContent=`${c.file}:${c.line} ${c.rule} (${c.severity})`,Ee.appendChild(x)}if(!l.allow){R.config={importMap:{imports:{}},files:{}},y.textContent=l.reason,y.dataset.state="error";return}const h=r.buildFenceImportMap({importMapPerPackage:s,packageMains:o,importMapScopes:n},new URL(ae,location.href).href.replace(/\/$/,""),new URL("./shims",se).href),f=e.run?h:ct(h);E=Object.keys(e.files),le.htmlFile=e.run?"index.html":"client/index.html";const p=new Set("assert async_hooks buffer child_process cluster console crypto dgram diagnostics_channel dns events fs http http2 https inspector module net os path perf_hooks process querystring readline repl stream string_decoder timers tls tty url util v8 vm worker_threads zlib".split(" ")),C=c=>{if(c.startsWith(".")||c.startsWith("/")||c.startsWith("node:"))return null;const x=c.split("/"),A=c.startsWith("@")?x.slice(0,2).join("/"):x[0];return p.has(A)?null:A},u=c=>{const x=o[c],A=`node_modules/${c}/`,N=x?.indexOf(A)??-1;return N===-1?null:x.slice(N+A.length)},k=new Map;for(const[c,x]of Object.entries(e.files)){if(typeof x!="string")continue;const A=c.startsWith("server/")?"server":c.startsWith("client/")?"client":null;if(A)for(const N of x.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"\n]+)\1/g)){const B=N[2],X=C(B);if(!X)continue;const ce=`${A}\0${X}`;k.has(ce)||k.set(ce,new Set),B.length>X.length&&k.get(ce).add(B.slice(X.length+1))}}const b={};for(const[c,x]of k){const[A,N]=c.split("\0");if(x.size)for(const B of x)b[`${A}/node_modules/${N}/${B}`]="";else{const B=u(N);b[`${A}/node_modules/${N}${B?`/${B}`:""}`]=""}}De=b,P=be(P,{...e.files,...b}),R.config={importMap:f,files:xe({files:e.files,run:e.run,importMap:f,visibleNames:E})},w=[...e.open],v=e.active,L.filename=v,V(),y.textContent=e.run?e.run.status:e.status,y.dataset.state=e.run?"running":"ok",re.hidden=!0,We(ve(e.files))};R.addEventListener("compileDone",()=>{const t=Object.fromEntries((R.files||[]).filter(s=>E.includes(s.name)).map(s=>[s.name,s.content])),e=ve(t);g[S]?.run&&j.exitCode===null&&!e.length&&y.dataset.state!=="running"&&(y.textContent=g[S].run.status,y.dataset.state="running"),We(e)});for(const t of Object.keys(g)){const e=document.createElement("button");e.type="button",e.setAttribute("role","tab"),e.dataset.mode=t;const{label:s,hint:o}=g[t],n=document.createElement("span");n.className="mode-name",n.textContent=s;const r=document.createElement("span");r.className="mode-hint",r.textContent=o,e.append(n," ",r),e.addEventListener("click",()=>ne(t)),oe.appendChild(e)}const dt=[...document.querySelectorAll(".view-rail button")],Pe=t=>{document.body.dataset.view=t;for(const e of dt)e.classList.toggle("is-active",e.dataset.view===t)};document.querySelector(".view-rail").addEventListener("click",t=>{const e=t.target.closest("button[data-view]");e&&Pe(e.dataset.view)});Pe("files");const _=document.querySelector("#parts"),T=[..._.querySelectorAll(":scope > .part-head[data-part]")],ht=[...document.querySelectorAll(".mobile-tabs button")],Q=window.matchMedia("(max-width: 48rem)"),pt=window.matchMedia("(prefers-reduced-motion: reduce)"),mt=()=>pt.matches?"instant":"smooth";let te=null;const fe=()=>{for(const t of ht){const e=t.dataset.view===te;t.classList.toggle("is-active",e),e?t.setAttribute("aria-current","true"):t.removeAttribute("aria-current")}},He=t=>{requestAnimationFrame(()=>t.scrollIntoView({behavior:mt(),block:"start"}))},ut=t=>{const e=T.findIndex(s=>s.dataset.part===t);e!==-1&&(_.expanded.includes(e)||(_.expanded=[..._.expanded,e]),fe(),He(T[e]))};let ie=[];_.addEventListener("expanded-changed",()=>{const t=_.expanded.filter(e=>!ie.includes(e));if(ie=[..._.expanded],!!Q.matches)for(const e of t){const s=T[e].getBoundingClientRect().top;(s<48||s>window.innerHeight-57)&&He(T[e])}});let Ie=0;const Se=()=>{if(!Q.matches){te=null,fe();return}let t=null;for(const e of T)e.getBoundingClientRect().top<=Ie+1&&(t=e.dataset.part??null);t===null&&(t=T[0]?.dataset.part??null),t!==te&&(te=t,fe())};let he=!1;window.addEventListener("scroll",()=>{he||(he=!0,requestAnimationFrame(()=>{he=!1,Se()}))},{passive:!0});document.querySelector(".mobile-tabs").addEventListener("click",t=>{const e=t.target.closest("button[data-view]");e&&Q.matches&&ut(e.dataset.view)});const Je=()=>{Q.matches&&(ie=[T.findIndex(t=>t.dataset.part==="code")],_.expanded=[...ie]),Ie=T.length&&parseFloat(getComputedStyle(T[0]).scrollMarginTop)||0,Se()};Q.addEventListener("change",Je);Je();new ResizeObserver(()=>Se()).observe(_);const pe=location.hash.match(/^#mode=([a-zA-Z0-9_-]+)$/);pe&&g[pe[1]]?ne(pe[1]):location.hash.match(/^#project=/)||ne("client");const ft=t=>{const e=new TextEncoder().encode(t);let s="";for(const o of e)s+=String.fromCharCode(o);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},gt=t=>{const e=t.replace(/-/g,"+").replace(/_/g,"/"),s=atob(e+"=".repeat((4-e.length%4)%4)),o=Uint8Array.from(s,n=>n.charCodeAt(0));return new TextDecoder().decode(o)},yt=(t,e)=>ft(JSON.stringify({files:Object.entries(t).map(([s,o])=>({name:s,content:typeof o=="string"?o:o.content,...typeof o=="object"&&o.hidden?{hidden:!0}:{}})),...e?{run:e}:{}})),bt=t=>{const e=JSON.parse(gt(t)),s=Array.isArray(e)?e:e.files;return{files:Object.fromEntries(s.map(({name:n,content:r,hidden:m})=>[n,{filename:n,contentType:Fe(n),content:r,...m?{hidden:!0}:{}}])),run:Array.isArray(e)?void 0:e.run}},O=document.querySelector("#share-link"),wt=()=>{const t=Object.fromEntries(Object.entries(R.config.files).filter(([,n])=>!(typeof n=="object"&&n.hidden))),e=g[S]?xe({files:g[S].files,run:g[S].run,importMap:R.config.importMap,visibleNames:Object.keys(g[S].files)}):null,o=S!=="shared"&&g[S]&&Object.keys(t).length===Object.keys(g[S].files).length&&Object.keys(g[S].files).every(n=>t[n]?.content===e[n]?.content)?`#mode=${S}`:`#project=${yt(t,g[S]?.run)}`;return history.replaceState(null,"",o),o.length},vt=8e3;O.addEventListener("click",async()=>{const t=wt();delete O.dataset.warn,delete O.dataset.copied,t>vt&&(O.dataset.warn="true");try{await Promise.race([navigator.clipboard.writeText(location.href),new Promise((e,s)=>setTimeout(()=>s(new Error("timed out")),2e3))]),O.dataset.warn?setTimeout(()=>delete O.dataset.warn,4e3):(O.dataset.copied="true",setTimeout(()=>delete O.dataset.copied,1600))}catch{O.dataset.warn&&setTimeout(()=>delete O.dataset.warn,4e3)}});const $e=location.hash.match(/^#project=(.+)$/);if($e){for(const o of oe.querySelectorAll('[role="tab"]'))o.setAttribute("aria-selected","false");const t=document.createElement("button");t.type="button",t.setAttribute("role","tab"),t.setAttribute("aria-selected","true"),t.dataset.mode="shared",t.textContent="shared (from URL)",oe.prepend(t),S="shared";let e,s;try{({files:e,run:s}=bt($e[1]))}catch(o){y.textContent=`Could not read #project= from the URL: ${o.message}`,y.dataset.state="error",e=null}e&&ne("client").then(()=>qe()).then(({importMapPerPackage:o,packageMains:n,host:r})=>{const m=r.buildFenceImportMap({importMapPerPackage:o,packageMains:n},new URL(ae,location.href).href.replace(/\/$/,""),new URL("./shims",se).href),i=Object.fromEntries(Object.entries(e).filter(([l])=>!e[l].hidden).map(([l,h])=>[l,typeof h=="string"?h:h.content]));E=Object.keys(i);const d=xe({files:i,run:s,importMap:m,visibleNames:E});R.config={importMap:m,files:d};const a=!!s;le.htmlFile=d["index.html"]?"index.html":E.find(l=>l.endsWith(".html"))||E[0],ye.hidden=!a,P=be(P,i),w=E,v=E[0]??null,v&&(L.filename=v),V(),y.textContent=a?s?.status??"Running the shared project…":"Shared project loaded from the URL.",y.dataset.state=a?"running":"ok",re.hidden=!a})}
