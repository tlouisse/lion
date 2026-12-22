export default {
  "/server/": {
    "rollup": {
      ".": "node_modules/rollup/dist/es/rollup.js"
    },
    "@lit-labs/ssr-client": {
      ".": "node_modules/@lit-labs/ssr-client/node/index.js",
      "./lit-element-hydrate-support.js": "node_modules/@lit-labs/ssr-client/node/lit-element-hydrate-support.js"
    },
    "@lit/reactive-element": {
      ".": "node_modules/@lit/reactive-element/node/reactive-element.js",
      "./css-tag.js": "node_modules/@lit/reactive-element/node/css-tag.js",
      "./decorators.js": "node_modules/@lit/reactive-element/node/decorators.js",
      "./decorators/base.js": "node_modules/@lit/reactive-element/node/decorators/base.js",
      "./decorators/custom-element.js": "node_modules/@lit/reactive-element/node/decorators/custom-element.js",
      "./decorators/event-options.js": "node_modules/@lit/reactive-element/node/decorators/event-options.js",
      "./decorators/property.js": "node_modules/@lit/reactive-element/node/decorators/property.js",
      "./decorators/query-all.js": "node_modules/@lit/reactive-element/node/decorators/query-all.js",
      "./decorators/query-assigned-elements.js": "node_modules/@lit/reactive-element/node/decorators/query-assigned-elements.js",
      "./decorators/query-assigned-nodes.js": "node_modules/@lit/reactive-element/node/decorators/query-assigned-nodes.js",
      "./decorators/query-async.js": "node_modules/@lit/reactive-element/node/decorators/query-async.js",
      "./decorators/query.js": "node_modules/@lit/reactive-element/node/decorators/query.js",
      "./decorators/state.js": "node_modules/@lit/reactive-element/node/decorators/state.js",
      "./polyfill-support.js": "node_modules/@lit/reactive-element/node/polyfill-support.js",
      "./reactive-controller.js": "node_modules/@lit/reactive-element/node/reactive-controller.js"
    },
    "lit-html": {
      ".": "node_modules/lit-html/node/lit-html.js",
      "./async-directive.js": "node_modules/lit-html/node/async-directive.js",
      "./directive-helpers.js": "node_modules/lit-html/node/directive-helpers.js",
      "./directive.js": "node_modules/lit-html/node/directive.js",
      "./directives/async-append.js": "node_modules/lit-html/node/directives/async-append.js",
      "./directives/async-replace.js": "node_modules/lit-html/node/directives/async-replace.js",
      "./directives/cache.js": "node_modules/lit-html/node/directives/cache.js",
      "./directives/choose.js": "node_modules/lit-html/node/directives/choose.js",
      "./directives/class-map.js": "node_modules/lit-html/node/directives/class-map.js",
      "./directives/guard.js": "node_modules/lit-html/node/directives/guard.js",
      "./directives/if-defined.js": "node_modules/lit-html/node/directives/if-defined.js",
      "./directives/join.js": "node_modules/lit-html/node/directives/join.js",
      "./directives/keyed.js": "node_modules/lit-html/node/directives/keyed.js",
      "./directives/live.js": "node_modules/lit-html/node/directives/live.js",
      "./directives/map.js": "node_modules/lit-html/node/directives/map.js",
      "./directives/range.js": "node_modules/lit-html/node/directives/range.js",
      "./directives/ref.js": "node_modules/lit-html/node/directives/ref.js",
      "./directives/repeat.js": "node_modules/lit-html/node/directives/repeat.js",
      "./directives/style-map.js": "node_modules/lit-html/node/directives/style-map.js",
      "./directives/template-content.js": "node_modules/lit-html/node/directives/template-content.js",
      "./directives/unsafe-html.js": "node_modules/lit-html/node/directives/unsafe-html.js",
      "./directives/unsafe-mathml.js": "node_modules/lit-html/node/directives/unsafe-mathml.js",
      "./directives/unsafe-svg.js": "node_modules/lit-html/node/directives/unsafe-svg.js",
      "./directives/until.js": "node_modules/lit-html/node/directives/until.js",
      "./directives/when.js": "node_modules/lit-html/node/directives/when.js",
      "./polyfill-support.js": "node_modules/lit-html/node/polyfill-support.js",
      "./private-ssr-support.js": "node_modules/lit-html/node/private-ssr-support.js",
      "./static.js": "node_modules/lit-html/node/static.js",
      "./is-server.js": "node_modules/lit-html/node/is-server.js"
    }
  }
};
