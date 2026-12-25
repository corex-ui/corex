import {
  cached
} from "./chunk-WE5UQLGX.mjs";

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/i18n/format-number.mjs
var getNumberFormat = /* @__PURE__ */ cached(Intl.NumberFormat);
function formatNumber(v, locale, options = {}) {
  return getNumberFormat(locale, options).format(v);
}

export {
  getNumberFormat,
  formatNumber
};
