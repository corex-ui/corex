// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/i18n/cache.mjs
function cached(Ctor) {
  const cache = /* @__PURE__ */ new Map();
  return (locale, options) => {
    const key = locale + (options ? JSON.stringify(Object.entries(options).sort()) : "");
    let formatter = cache.get(key);
    if (!formatter) {
      formatter = new Ctor(locale, options);
      cache.set(key, formatter);
    }
    return formatter;
  };
}

export {
  cached
};
