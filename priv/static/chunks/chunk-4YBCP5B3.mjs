import {
  cached
} from "./chunk-WE5UQLGX.mjs";

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/i18n/collator.mjs
var getCollator = /* @__PURE__ */ cached(Intl.Collator);
function createCollator(locale = "en-US", options = {}) {
  return getCollator(locale, options);
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/i18n/segmenter.mjs
var getSegmenter = /* @__PURE__ */ cached(Intl.Segmenter);
function createSegmenter(locale = "en-US", options = {}) {
  return getSegmenter(locale, options);
}

export {
  createCollator,
  createSegmenter
};
