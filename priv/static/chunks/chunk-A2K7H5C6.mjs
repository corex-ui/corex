import {
  createCollator,
  createSegmenter
} from "./chunk-4YBCP5B3.mjs";
import {
  isEqual
} from "./chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/search/filter.mjs
var PUNCTUATION = /\p{P}/gu;
var MAX = "\uFFFF";
function createFilter(options) {
  const { locale = "en-US", ...rest } = options || {};
  const collator = createCollator(locale, {
    usage: "search",
    ...rest
  });
  const ignorePunctuation = collator.resolvedOptions().ignorePunctuation;
  function normalize(string) {
    string = string.normalize("NFC");
    if (ignorePunctuation) string = string.replace(PUNCTUATION, "");
    return string;
  }
  function prefixLength(string, substring) {
    if (substring.length === 0) return 0;
    const { compare } = collator;
    let end = substring.length;
    const head = string.slice(0, end);
    const order = compare(head, substring);
    if (order !== 0) {
      if (order < 0 ? compare(string, substring) < 0 : compare(head, substring + MAX) >= 0) return -1;
      let low = order < 0 ? end : -1;
      let high = order < 0 ? string.length : end;
      while (low + 1 < high) {
        const mid = low + high >> 1;
        if (compare(string.slice(0, mid), substring) < 0) low = mid;
        else high = mid;
      }
      end = high;
      if (compare(string.slice(0, end), substring) !== 0) return -1;
    }
    const next = characterEnd(string, end);
    return next === end || compare(string.slice(0, next), substring) === 0 ? next : -1;
  }
  function startsWith(string, substring) {
    return prefixLength(string, substring) !== -1;
  }
  function characterEnd(string, index) {
    if (index === 0 || !(string.charCodeAt(index) >= 128)) return index;
    const { index: start, segment } = createSegmenter(locale).segment(string).containing(index);
    return start === index ? index : start + segment.length;
  }
  function endsWith(string, substring) {
    if (substring.length === 0) return true;
    string = normalize(string);
    substring = normalize(substring);
    return collator.compare(string.slice(-substring.length), substring) === 0;
  }
  function contains(string, substring) {
    if (substring.length === 0) return true;
    string = normalize(string);
    substring = normalize(substring);
    if (string.includes(substring)) return true;
    for (let scan = 0; scan + substring.length <= string.length; scan++) if (collator.compare(substring, string.slice(scan, scan + substring.length)) === 0) return true;
    return false;
  }
  return {
    startsWith,
    endsWith,
    contains,
    prefixLength
  };
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/search/typeahead.mjs
var filter;
function createTypeahead(options = {}) {
  const { timeout = 350 } = options;
  let query = "";
  let timer;
  function reset() {
    query = "";
    clearTimeout(timer);
    timer = void 0;
  }
  return {
    type(key) {
      if (key.length !== 1 || key === " " && !query) return "";
      clearTimeout(timer);
      timer = setTimeout(reset, timeout);
      query += key;
      return query;
    },
    typing: () => query !== "",
    reset
  };
}
var isTypeaheadKey = (event) => event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;
function findByText(items, query, options) {
  const { activeIndex, itemToString, isItemDisabled } = options;
  if (!query || !items.length) return void 0;
  filter ?? (filter = createFilter({ sensitivity: "base" }));
  const scan = (text, start, skipActive) => {
    for (let i = 0; i < items.length; i++) {
      const index = (start + i) % items.length;
      if (skipActive && index === activeIndex) continue;
      const item = items[index];
      if (isItemDisabled?.(item)) continue;
      if (filter.startsWith(itemToString(item).trim(), text)) return item;
    }
  };
  const chars = Array.from(query);
  const stay = Math.max(activeIndex, 0);
  const next = activeIndex < 0 ? 0 : activeIndex + 1;
  if (chars.length === 1) return scan(query, next, true);
  if (chars.every((char) => char === chars[0])) return scan(query, stay, false) ?? scan(chars[0], next, true);
  return scan(query, stay, false);
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/typeof.mjs
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPrimitive.mjs
function toPrimitive(t, e) {
  if ("object" != _typeof(t) || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i = r.call(t, e || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPropertyKey.mjs
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/defineProperty.mjs
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/list/collection.mjs
var _Symbol$iterator;
var own = Object.prototype.hasOwnProperty;
var has = (item, key) => item != null && typeof item === "object" && !Array.isArray(item) && own.call(item, key);
var valueOf = (item) => typeof item === "string" ? item : has(item, "value") ? item.value : "";
var labelOf = (item) => typeof item === "string" ? item : has(item, "label") ? item.label : valueOf(item);
var disabledOf = (item) => has(item, "disabled") && !!item.disabled;
var MAP_SCAN_PASSES = 2;
_Symbol$iterator = Symbol.iterator;
var ListCollection = class ListCollection2 {
  constructor(options) {
    this.options = options;
    _defineProperty(
      this,
      /** The items in the collection. Treat as immutable. */
      "items",
      void 0
    );
    _defineProperty(this, "cache", null);
    this.items = [...options.items];
  }
  getCache() {
    if (this.cache?.source !== this.items) this.cache = {
      source: this.items,
      scanned: 0
    };
    return this.cache;
  }
  /** Copy the collection, as the same subclass */
  copy(items) {
    return this.createCollection(items ?? this.items);
  }
  /** Creates the collection returned by `copy` and the mutation methods. */
  createCollection(items) {
    return new ListCollection2({
      ...this.options,
      items
    });
  }
  /** Check if the collection is equal to another collection */
  isEqual(other) {
    return isEqual(this.items, other.items);
  }
  /** Function to update the collection items */
  setItems(items) {
    return this.copy(items);
  }
  /** Returns all the values in the collection */
  getValues(items = this.items) {
    const values = [];
    for (const item of items) {
      const value = this.getItemValue(item);
      if (value != null) values.push(value);
    }
    return values;
  }
  /** Get the item based on its value */
  find(value) {
    if (value == null) return null;
    const index = this.indexOf(value);
    return index !== -1 ? this.at(index) : null;
  }
  /** Get the items based on its values */
  findMany(values) {
    const result = [];
    for (const value of values) {
      const item = this.find(value);
      if (item != null) result.push(item);
    }
    return result;
  }
  /** Get the item based on its index */
  at(index) {
    return this.getOrderedItems()[index] ?? null;
  }
  isGrouped() {
    return !!(this.options.groupBy || this.options.groupSort);
  }
  getOrderedItems() {
    if (!this.isGrouped()) return this.items;
    const cache = this.getCache();
    return cache.ordered ?? (cache.ordered = this.getGroupedItems().flat());
  }
  /** The items of each group, in display order. One group when there's no `groupBy`. Treat as immutable. */
  getGroupedItems() {
    if (!this.isGrouped()) return [this.items];
    const cache = this.getCache();
    return cache.groups ?? (cache.groups = this.group().map(([, items]) => items));
  }
  /** Sort the values based on their index */
  sort(values) {
    return [...values].sort((a, b) => this.indexOf(a) - this.indexOf(b));
  }
  /** Convert an item to a value */
  getItemValue(item) {
    if (item == null) return null;
    return this.options.itemToValue?.(item) ?? valueOf(item);
  }
  /** Whether an item is disabled */
  getItemDisabled(item) {
    if (item == null) return false;
    return this.options.isItemDisabled?.(item) ?? disabledOf(item);
  }
  /** Convert an item to a string */
  stringifyItem(item) {
    if (item == null) return null;
    return this.options.itemToString?.(item) ?? labelOf(item);
  }
  /** Convert a value to a string */
  stringify(value) {
    if (value == null) return null;
    return this.stringifyItem(this.find(value));
  }
  /** Convert an array of items to a string */
  stringifyItems(items, separator = ", ") {
    const strs = [];
    for (const item of items) {
      const str = this.stringifyItem(item);
      if (str != null) strs.push(str);
    }
    return strs.join(separator);
  }
  /** Convert an array of items to a string */
  stringifyMany(value, separator) {
    return this.stringifyItems(this.findMany(value), separator);
  }
  /** Whether the collection has a value */
  has(value) {
    return this.indexOf(value) !== -1;
  }
  /** Whether the collection has an item */
  hasItem(item) {
    if (item == null) return false;
    return this.has(this.getItemValue(item));
  }
  /** Returns the number of items in the collection */
  get size() {
    return this.items.length;
  }
  /**
  * Group items by the groupBy function provided in options
  * Returns an array of [groupKey, items] tuples
  */
  group() {
    const { groupBy, groupSort } = this.options;
    if (!groupBy) return [["", [...this.items]]];
    const groups = /* @__PURE__ */ new Map();
    this.items.forEach((item, index) => {
      const key = groupBy(item, index);
      const group = groups.get(key);
      if (group) group.push(item);
      else groups.set(key, [item]);
    });
    const entries = Array.from(groups);
    if (groupSort) entries.sort(([a], [b]) => compareGroups(groupSort, a, b));
    return entries;
  }
  /** Returns the first value in the collection */
  get firstValue() {
    let index = 0;
    while (this.getItemDisabled(this.at(index))) index++;
    return this.getItemValue(this.at(index));
  }
  /** Returns the last value in the collection */
  get lastValue() {
    let index = this.size - 1;
    while (this.getItemDisabled(this.at(index))) index--;
    return this.getItemValue(this.at(index));
  }
  /** Returns the next value in the collection. Passing `null` returns `null`. */
  getNextValue(value, step = 1, clamp = false) {
    let index = this.indexOf(value);
    if (index === -1) return null;
    index = clamp ? Math.min(index + step, this.size - 1) : index + step;
    while (index <= this.size && this.getItemDisabled(this.at(index))) index++;
    return this.getItemValue(this.at(index));
  }
  /** Returns the previous value in the collection. Passing `null` returns `null`. */
  getPreviousValue(value, step = 1, clamp = false) {
    let index = this.indexOf(value);
    if (index === -1) return null;
    index = clamp ? Math.max(index - step, 0) : index - step;
    while (index >= 0 && this.getItemDisabled(this.at(index))) index--;
    return this.getItemValue(this.at(index));
  }
  /** Returns the values of the enabled items, in display order */
  getEnabledValues() {
    return this.getValues(this.getOrderedItems().filter((item) => !this.getItemDisabled(item)));
  }
  /** Get the index of an item based on its key. */
  indexOf(value) {
    if (value == null) return -1;
    const cache = this.getCache();
    if (!cache.indexes && !this.isGrouped() && cache.scanned < this.items.length * MAP_SCAN_PASSES) {
      const index = this.getItemIndex(value);
      cache.scanned += index === -1 ? this.items.length : index + 1;
      return index;
    }
    if (!cache.indexes) {
      const indexes = /* @__PURE__ */ new Map();
      this.getOrderedItems().forEach((item, index) => {
        const itemValue = this.getItemValue(item);
        if (itemValue != null && !indexes.has(itemValue)) indexes.set(itemValue, index);
      });
      cache.indexes = indexes;
    }
    return cache.indexes.get(value) ?? -1;
  }
  getItemIndex(value) {
    return this.items.findIndex((item) => this.getItemValue(item) === value);
  }
  /** The value of the next item whose text starts with `query`, relative to the active value */
  findByText(query, options = {}) {
    const { activeValue } = options;
    const item = findByText(this.getOrderedItems(), query, {
      activeIndex: activeValue != null ? this.indexOf(activeValue) : -1,
      itemToString: (item2) => this.stringifyItem(item2) ?? "",
      isItemDisabled: (item2) => this.getItemDisabled(item2)
    });
    return item ? this.getItemValue(item) : null;
  }
  /** The value of the first enabled item whose text starts with `query`, as decided by `startsWith` */
  findByPrefix(query, startsWith) {
    if (!query) return null;
    const item = this.getOrderedItems().find((item2) => !this.getItemDisabled(item2) && startsWith(this.stringifyItem(item2) ?? "", query));
    return item ? this.getItemValue(item) : null;
  }
  [_Symbol$iterator]() {
    return this.items[Symbol.iterator]();
  }
  /** Update an item in the collection */
  update(value, item) {
    const index = this.getItemIndex(value);
    if (index === -1) return this.unchanged();
    return this.copy(splice(this.items, index, 1, item));
  }
  /** Update an item in the collection if it exists, otherwise append it */
  upsert(value, item, mode = "append") {
    const index = this.getItemIndex(value);
    if (index !== -1) return this.copy(splice(this.items, index, 1, item));
    return mode === "append" ? this.append(item) : this.prepend(item);
  }
  /** Insert items at a specific index */
  insert(index, ...items) {
    return this.copy(splice(this.items, index, 0, ...items));
  }
  /** Insert items before a specific value */
  insertBefore(value, ...items) {
    return this.insertAt(value, 0, items);
  }
  /** Insert items after a specific value */
  insertAfter(value, ...items) {
    return this.insertAt(value, 1, items);
  }
  insertAt(value, offset, items) {
    const index = this.getItemIndex(value);
    if (index !== -1) return this.insert(index + offset, ...items);
    return this.items.length === 0 ? this.insert(0, ...items) : this.unchanged();
  }
  /** Prepend items to the collection */
  prepend(...items) {
    return this.insert(0, ...items);
  }
  /** Append items to the collection */
  append(...items) {
    return this.insert(this.items.length, ...items);
  }
  /** Filter the collection */
  filter(fn) {
    return this.copy(this.items.filter((item, index) => fn(this.stringifyItem(item), index, item)));
  }
  /** Remove items from the collection */
  remove(...itemsOrValues) {
    const values = new Set(itemsOrValues.map((v) => typeof v === "string" ? v : this.getItemValue(v)));
    return this.copy(this.items.filter((item) => {
      const value = this.getItemValue(item);
      return value != null && !values.has(value);
    }));
  }
  /** Move an item to a specific index in `items` (source order) */
  move(value, toIndex) {
    const fromIndex = this.getItemIndex(value);
    if (fromIndex === -1) return this.unchanged();
    return this.copy(move(this.items, [fromIndex], toIndex));
  }
  /** Move items before a specific value */
  moveBefore(value, ...values) {
    return this.moveTo(value, 0, values);
  }
  /** Move items after a specific value */
  moveAfter(value, ...values) {
    return this.moveTo(value, 1, values);
  }
  moveTo(value, offset, values) {
    const wanted = /* @__PURE__ */ new Set([value, ...values]);
    const found = /* @__PURE__ */ new Map();
    for (let index = 0; index < this.items.length && found.size < wanted.size; index++) {
      const itemValue = this.getItemValue(this.items[index]);
      if (itemValue != null && wanted.has(itemValue) && !found.has(itemValue)) found.set(itemValue, index);
    }
    const toIndex = found.get(value);
    if (toIndex == null) return this.unchanged();
    const indexes = values.flatMap((v) => found.get(v) ?? []);
    return this.copy(move(this.items, indexes, toIndex + offset));
  }
  /** Reorder items */
  reorder(fromIndex, toIndex) {
    return this.copy(move(this.items, [fromIndex], toIndex));
  }
  unchanged() {
    return this;
  }
  /** Compare two values */
  compareValue(a, b) {
    return Math.sign(this.indexOf(a) - this.indexOf(b));
  }
  /** Get the range of values between two values */
  getValueRange(from, to) {
    if (!from || !to) return [];
    let start = this.indexOf(from);
    let end = this.indexOf(to);
    if (start > end) [start, end] = [end, start];
    if (start === -1) return [];
    const values = [this.getItemValue(this.at(start))];
    for (let index = start + 1; index <= end; index++) {
      const item = this.at(index);
      if (this.getItemDisabled(item)) {
        if (index === end) return [];
        continue;
      }
      values.push(this.getItemValue(item));
    }
    return values;
  }
  /** Convert the collection to a string */
  toString() {
    const cache = this.getCache();
    if (cache.text == null) {
      let text = "";
      for (const item of this.items) {
        text += [
          this.getItemValue(item),
          this.stringifyItem(item),
          this.getItemDisabled(item)
        ].filter(Boolean).join(":");
        text += ",";
      }
      cache.text = text;
    }
    return cache.text;
  }
  /** Convert the collection to a JSON object */
  toJSON() {
    return {
      size: this.size,
      first: this.firstValue,
      last: this.lastValue
    };
  }
};
function compareGroups(groupSort, a, b) {
  if (typeof groupSort === "function") return groupSort(a, b);
  if (Array.isArray(groupSort)) {
    const indexA = groupSort.indexOf(a);
    const indexB = groupSort.indexOf(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  }
  if (groupSort === "asc") return a.localeCompare(b);
  if (groupSort === "desc") return b.localeCompare(a);
  return 0;
}
function createListCollection(options) {
  return new ListCollection(options);
}
function splice(items, index, deleteCount, ...values) {
  const result = items.slice();
  result.splice(index, deleteCount, ...values);
  return result;
}
function move(items, indexes, toIndex) {
  const moving = new Set(indexes);
  const picked = [];
  const rest = [];
  items.forEach((item, index) => (moving.has(index) ? picked : rest).push(item));
  let target = toIndex;
  for (const index of moving) if (index < toIndex) target--;
  return splice(rest, Math.max(0, target), 0, ...picked);
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/list/grid.mjs
var GridCollection = class GridCollection2 extends ListCollection {
  constructor(options) {
    super(options);
    _defineProperty(this, "columnCount", void 0);
    _defineProperty(this, "layout", null);
    this.columnCount = Math.max(1, Math.floor(options.columnCount) || 1);
  }
  createCollection(items) {
    return new GridCollection2({
      ...this.options,
      items,
      columnCount: this.columnCount
    });
  }
  getLayout() {
    if (this.layout?.source === this.items) return this.layout;
    const columnCount = this.columnCount;
    const size = this.items.length;
    const groups = this.getGroupedItems();
    const rows = [];
    const rowOf = new Uint32Array(size);
    const columnOf = new Uint32Array(size);
    let index = 0;
    for (const items of groups) for (let start = 0; start < items.length; start += columnCount) {
      const row = items.slice(start, start + columnCount);
      for (let column = 0; column < row.length; column++) {
        rowOf[index] = rows.length;
        columnOf[index] = column;
        index++;
      }
      rows.push(row);
    }
    this.layout = {
      source: this.items,
      rows,
      rowOf,
      columnOf
    };
    return this.layout;
  }
  /** Returns the rows of the grid. Treat as immutable. */
  getRows() {
    return this.getLayout().rows;
  }
  /** Returns the number of rows in the grid */
  getRowCount() {
    return this.getLayout().rows.length;
  }
  /** Returns the item at a row and column, or `null` when the cell is empty */
  getCell(row, column) {
    return this.getLayout().rows[row]?.[column] ?? null;
  }
  /** Returns the display-order index of the item at a row and column, or `-1` */
  getCellIndex(row, column) {
    const item = this.getCell(row, column);
    return item == null ? -1 : this.indexOf(this.getItemValue(item));
  }
  /** Returns the row and column of a value, or `null` when it isn't in the grid */
  getValueCell(value) {
    const index = this.indexOf(value);
    if (index === -1) return null;
    const { rowOf, columnOf } = this.getLayout();
    return {
      row: rowOf[index],
      column: columnOf[index]
    };
  }
  /** Returns the index of the first enabled column in a row, or `null` */
  getFirstEnabledColumnIndex(row) {
    const cells = this.getLayout().rows[row];
    if (!cells) return null;
    for (let column = 0; column < cells.length; column++) if (!this.getItemDisabled(cells[column])) return column;
    return null;
  }
  /** Returns the index of the last enabled column in a row, or `null` */
  getLastEnabledColumnIndex(row) {
    const cells = this.getLayout().rows[row];
    if (!cells) return null;
    for (let column = cells.length - 1; column >= 0; column--) if (!this.getItemDisabled(cells[column])) return column;
    return null;
  }
  /** Returns the value one row up, skipping disabled cells. `null` at the top unless `loop` is set. */
  getPreviousRowValue(value, loop = false) {
    return this.getRowValue(value, -1, loop);
  }
  /** Returns the value one row down, skipping disabled cells. `null` at the bottom unless `loop` is set. */
  getNextRowValue(value, loop = false) {
    return this.getRowValue(value, 1, loop);
  }
  getRowValue(value, step, loop) {
    const index = this.indexOf(value);
    if (index === -1) return null;
    const { rows, rowOf, columnOf } = this.getLayout();
    const count = rows.length;
    const column = columnOf[index];
    let row = rowOf[index];
    for (let i = 1; i < count; i++) {
      row += step;
      if (row < 0 || row >= count) {
        if (!loop) return null;
        row = step === 1 ? 0 : count - 1;
      }
      const cells = rows[row];
      let item = cells[column];
      if (item === void 0) {
        const last = this.getLastEnabledColumnIndex(row);
        item = last == null ? void 0 : cells[last];
      }
      if (item !== void 0 && !this.getItemDisabled(item)) return this.getItemValue(item);
    }
    return null;
  }
};
function createGridCollection(options) {
  return new GridCollection(options);
}
function isGridCollection(v) {
  return v instanceof GridCollection;
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/list/select-all.mjs
function getSelectAllCoverage(collection, value) {
  const enabled = collection.getEnabledValues();
  const selected = new Set(value);
  let count = 0;
  for (const v of enabled) if (selected.has(v)) count++;
  const checked = enabled.length > 0 && count === enabled.length;
  return {
    enabled,
    checked,
    indeterminate: count > 0 && !checked
  };
}
function selectAllValues(collection, value) {
  const selected = new Set(value);
  return [...value, ...collection.getEnabledValues().filter((v) => !selected.has(v))];
}
function toggleSelectAll(collection, value) {
  const { enabled, checked } = getSelectAllCoverage(collection, value);
  if (!checked) return selectAllValues(collection, value);
  const enabledSet = new Set(enabled);
  return value.filter((v) => !enabledSet.has(v));
}
function exceedsMaxSelected(prev, next, max) {
  return max != null && next.length > prev.length && next.length > max;
}
function createListNavigation(collection, options = {}) {
  const { before = [], after = [] } = options;
  const values = [
    ...before,
    ...collection.getEnabledValues(),
    ...after
  ];
  const first = values[0] ?? null;
  const last = values[values.length - 1] ?? null;
  function next(value, loop = false) {
    const index = value == null ? -1 : values.indexOf(value);
    if (index === -1) return first;
    if (index === values.length - 1) return loop ? first : null;
    return values[index + 1];
  }
  function prev(value, loop = false) {
    const index = value == null ? -1 : values.indexOf(value);
    if (index === -1) return last;
    if (index === 0) return loop ? last : null;
    return values[index - 1];
  }
  function has2(value) {
    return value != null && (values.includes(value) || collection.has(value));
  }
  return {
    first,
    last,
    has: has2,
    next,
    prev
  };
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/selection-map.mjs
function resolveSelectedItems({ values, collection, selectedItemMap }) {
  const result = [];
  for (const value of values) {
    const item = collection.find(value) ?? selectedItemMap.get(value);
    if (item != null) result.push(item);
  }
  return result;
}
function updateSelectedItemMap({ selectedItemMap, values, selectedItems, collection }) {
  const nextMap = new Map(selectedItemMap);
  for (const item of selectedItems) {
    const value = collection.getItemValue(item);
    if (value != null) nextMap.set(value, item);
  }
  const allowedValues = new Set(values);
  for (const value of nextMap.keys()) if (!allowedValues.has(value)) nextMap.delete(value);
  return nextMap;
}
function deriveSelectionState({ values, collection, selectedItemMap }) {
  const selectedItems = resolveSelectedItems({
    values,
    collection,
    selectedItemMap
  });
  return {
    selectedItems,
    nextSelectedItemMap: updateSelectedItemMap({
      selectedItemMap,
      values,
      selectedItems,
      collection
    })
  };
}
function createSelectedItemMap({ selectedItems, collection }) {
  const map = /* @__PURE__ */ new Map();
  for (const item of selectedItems) {
    const value = collection.getItemValue(item);
    if (value) map.set(value, item);
  }
  return map;
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/selection.mjs
var Selection = class Selection2 extends Set {
  constructor(values = []) {
    super(values);
    _defineProperty(this, "selectionMode", "single");
    _defineProperty(this, "deselectable", true);
  }
  copy() {
    const clone = new Selection2([...this]);
    return this.sync(clone);
  }
  sync(other) {
    other.selectionMode = this.selectionMode;
    other.deselectable = this.deselectable;
    return other;
  }
  isEmpty() {
    return this.size === 0;
  }
  isSelected(value) {
    if (this.selectionMode === "none" || value == null) return false;
    return this.has(value);
  }
  canSelect(collection, value) {
    return this.selectionMode !== "none" && !collection.getItemDisabled(collection.find(value));
  }
  firstSelectedValue(collection) {
    let firstValue = null;
    for (let value of this) if (!firstValue || collection.compareValue(value, firstValue) < 0) firstValue = value;
    return firstValue;
  }
  lastSelectedValue(collection) {
    let lastValue = null;
    for (let value of this) if (!lastValue || collection.compareValue(value, lastValue) > 0) lastValue = value;
    return lastValue;
  }
  extendSelection(collection, anchorValue, targetValue, currentValue) {
    if (this.selectionMode === "none") return this;
    if (this.selectionMode === "single") return this.replaceSelection(collection, targetValue);
    const selection = this.copy();
    const rangeEnd = currentValue ?? Array.from(this).pop();
    for (let key of collection.getValueRange(anchorValue, rangeEnd ?? targetValue)) selection.delete(key);
    for (let key of collection.getValueRange(targetValue, anchorValue)) if (this.canSelect(collection, key)) selection.add(key);
    return selection;
  }
  toggleSelection(collection, value) {
    if (this.selectionMode === "none") return this;
    if (this.selectionMode === "single" && !this.isSelected(value)) return this.replaceSelection(collection, value);
    const selection = this.copy();
    if (selection.has(value)) selection.delete(value);
    else if (selection.canSelect(collection, value)) selection.add(value);
    return selection;
  }
  replaceSelection(collection, value) {
    if (this.selectionMode === "none") return this;
    if (value == null) return this;
    if (!this.canSelect(collection, value)) return this;
    const selection = new Selection2([value]);
    return this.sync(selection);
  }
  setSelection(values) {
    if (this.selectionMode === "none") return this;
    let selection = new Selection2();
    for (let value of values) if (value != null) {
      selection.add(value);
      if (this.selectionMode === "single") break;
    }
    return this.sync(selection);
  }
  clearSelection() {
    const selection = this.copy();
    if (selection.deselectable && selection.size > 0) selection.clear();
    return selection;
  }
  select(collection, value, forceToggle) {
    if (this.selectionMode === "none") return this;
    if (this.selectionMode === "single") {
      if (this.isSelected(value) && this.deselectable) return this.toggleSelection(collection, value);
      else return this.replaceSelection(collection, value);
    } else if (this.selectionMode === "multiple" || forceToggle) return this.toggleSelection(collection, value);
    else return this.replaceSelection(collection, value);
  }
  deselect(value) {
    const selection = this.copy();
    selection.delete(value);
    return selection;
  }
  isEqual(other) {
    return isEqual(Array.from(this), Array.from(other));
  }
};

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/tree/query.mjs
function getTreeIndexPathAt(tree, index) {
  const data = getTreeIndex(tree);
  const path = [];
  for (let current = index; current > 0; current = data.parent[current]) path.push(data.siblingIndex[current]);
  return path.reverse();
}
function getTreeOrdinal(tree, path) {
  const data = getTreeIndex(tree);
  let parent = 0;
  for (const position of path) {
    let child = parent + 1;
    while (child < data.subtreeEnd[parent] && data.siblingIndex[child] < position) child = data.subtreeEnd[child];
    if (child >= data.subtreeEnd[parent] || data.siblingIndex[child] !== position) return void 0;
    parent = child;
  }
  return parent;
}
function getTreeNodeAt(tree, path) {
  let node = tree.rootNode;
  for (const position of path) {
    node = tree.getNodeChildren(node)[position];
    if (node === void 0) return void 0;
  }
  return node;
}
function getTreeIndexPath(tree, value) {
  const data = getTreeIndex(tree);
  if (typeof value === "string") {
    const index = data.byValue.get(value);
    return index == null ? void 0 : getTreeIndexPathAt(tree, index);
  }
  const path = [];
  let parent = 0;
  for (const key of value) {
    let child = parent + 1;
    while (child < data.subtreeEnd[parent] && data.values[child] !== key) child = data.subtreeEnd[child];
    if (child >= data.subtreeEnd[parent]) break;
    path.push(data.siblingIndex[child]);
    parent = child;
  }
  return path;
}
function findTreeNode(tree, value, root = tree.rootNode) {
  const data = getTreeIndex(tree);
  if (root === tree.rootNode) {
    const index = data.byValue.get(value);
    return index == null ? void 0 : data.nodes[index];
  }
  const start = data.nodes.indexOf(root);
  if (start < 0) return tree.copy(root).findNode(value);
  for (let index = start; index < data.subtreeEnd[start]; index++) if (data.values[index] === value) return data.nodes[index];
}
function findTreeNodes(tree, values, root = tree.rootNode) {
  const data = getTreeIndex(tree);
  const start = root === tree.rootNode ? 0 : data.nodes.indexOf(root);
  if (start < 0) return tree.copy(root).findNodes(values);
  const keys = new Set(values);
  const result = [];
  for (let index = start; index < data.subtreeEnd[start]; index++) if (keys.has(data.values[index])) result.push(data.nodes[index]);
  return result;
}
function getTreeValue(tree, path) {
  const node = getTreeNodeAt(tree, path);
  return node === void 0 ? void 0 : tree.getNodeValue(node);
}
function getTreeValuePath(tree, path) {
  const data = getTreeIndex(tree);
  if (!path) return [];
  const values = [];
  let index = getTreeOrdinal(tree, path) ?? 0;
  while (index > 0) {
    values.push(data.values[index]);
    index = data.parent[index];
  }
  return values.reverse();
}
function getTreeDepth(tree, value) {
  const data = getTreeIndex(tree);
  const index = data.byValue.get(value);
  return index == null ? 0 : data.depth[index];
}
function isSameTreeNode(tree, node, other) {
  return tree.getNodeValue(node) === tree.getNodeValue(other);
}
function isTreeRootNode(tree, node) {
  return isSameTreeNode(tree, node, tree.rootNode);
}
function containsTreePath(parent, child) {
  return child.length >= parent.length && parent.every((value, index) => child[index] === value);
}
function isTreeBranchNode(tree, node) {
  return tree.getNodeChildren(node).length > 0 || tree.getNodeChildrenCount(node) != null;
}
function resolveIndex(tree, value) {
  if (typeof value === "string") return getTreeIndex(tree).byValue.get(value);
  return getTreeOrdinal(tree, value);
}
function getTreeParentNode(tree, value) {
  const data = getTreeIndex(tree);
  const index = resolveIndex(tree, value);
  return index == null ? void 0 : index === 0 ? tree.rootNode : data.nodes[data.parent[index]];
}
function getTreeParentNodes(tree, value) {
  const data = getTreeIndex(tree);
  const start = resolveIndex(tree, value);
  if (start == null || start < 0) return [];
  const nodes = [];
  for (let index = data.parent[start]; index > 0; index = data.parent[index]) nodes.push(data.nodes[index]);
  return nodes.reverse();
}
function getTreeDescendantNodes(tree, value, options) {
  const data = getTreeIndex(tree);
  const index = resolveIndex(tree, value);
  if (index == null) return [];
  const result = [];
  for (let child = index + 1; child < data.subtreeEnd[index]; child++) if (options?.withBranch || !isTreeBranchNode(tree, data.nodes[child])) result.push(data.nodes[child]);
  return result;
}
function getTreeDescendantValues(tree, value, options) {
  return getTreeDescendantNodes(tree, value, options).map(tree.getNodeValue);
}
function getTreeValues(tree, root = tree.rootNode) {
  const data = getTreeIndex(tree);
  const index = root === tree.rootNode ? 0 : data.nodes.indexOf(root);
  return index < 0 ? tree.copy(root).getValues() : data.values.slice(index + 1, data.subtreeEnd[index]);
}
function sortTreeValues(tree, values) {
  const data = getTreeIndex(tree);
  return values.filter((value) => data.byValue.has(value)).sort((a, b) => data.byValue.get(a) - data.byValue.get(b));
}
function getTreeSiblingNodes(tree, path) {
  const parent = getTreeNodeAt(tree, path.slice(0, -1));
  return parent === void 0 ? [] : tree.getNodeChildren(parent);
}
function sibling(tree, path, step) {
  const siblings = getTreeSiblingNodes(tree, path);
  for (let index = path[path.length - 1] + step; index >= 0 && index < siblings.length; index += step) if (!tree.getNodeDisabled(siblings[index])) return siblings[index];
}
var getNextTreeSibling = (tree, path) => sibling(tree, path, 1);
var getPreviousTreeSibling = (tree, path) => sibling(tree, path, -1);
function visitTree(tree, options) {
  const data = getTreeIndex(tree);
  const pending = [0];
  let index = 1;
  while (index < data.nodes.length || pending.length > 0) {
    const leaving = pending[pending.length - 1];
    if (leaving != null && data.subtreeEnd[leaving] <= index) {
      pending.pop();
      if (options.onLeave?.(data.nodes[leaving], getTreeIndexPathAt(tree, leaving)) === "stop") return;
      continue;
    }
    if (index >= data.nodes.length) break;
    const node = data.nodes[index];
    const indexPath = getTreeIndexPathAt(tree, index);
    if (options.skip?.({
      node,
      value: data.values[index],
      indexPath
    })) {
      index = data.subtreeEnd[index];
      continue;
    }
    const result = options.onEnter?.(node, indexPath);
    if (result === "stop") return;
    if (result === "skip") index = data.subtreeEnd[index];
    else pending.push(index++);
  }
}
function getTreeBranchValues(tree, root = tree.rootNode, options = {}) {
  const data = getTreeIndex(tree);
  const start = root === tree.rootNode ? 0 : data.nodes.indexOf(root);
  if (start < 0) return tree.copy(root).getBranchValues(void 0, options);
  const values = [];
  for (let index = start + 1; index < data.subtreeEnd[start]; index++) {
    const node = data.nodes[index];
    const depth = data.depth[index] - data.depth[start];
    if (options.skip?.({
      node,
      value: data.values[index],
      indexPath: getTreeIndexPathAt(tree, index).slice(data.depth[start])
    })) {
      index = data.subtreeEnd[index] - 1;
      continue;
    }
    if (!isTreeBranchNode(tree, node)) continue;
    if (options.depth != null && !(typeof options.depth === "function" ? options.depth(depth) : depth === options.depth)) continue;
    values.push(data.values[index]);
  }
  return values;
}
function findEnabled(tree, start, end, step) {
  for (let index = start; index !== end; index += step) {
    const node = getTreeIndex(tree).nodes[index];
    if (!tree.getNodeDisabled(node)) return node;
  }
}
function edgeNode(tree, root, options, last) {
  const data = getTreeIndex(tree);
  const start = root === tree.rootNode ? 0 : data.nodes.indexOf(root);
  if (start < 0) {
    const subtree = tree.copy(root);
    return last ? subtree.getLastNode(void 0, options) : subtree.getFirstNode(void 0, options);
  }
  const end = data.subtreeEnd[start];
  const { skip } = options;
  if (!skip) return last ? findEnabled(tree, end - 1, start, -1) : findEnabled(tree, start + 1, end, 1);
  let result;
  for (let index = start + 1; index < end; index++) {
    const node = data.nodes[index];
    const indexPath = getTreeIndexPathAt(tree, index).slice(data.depth[start]);
    if (skip({
      node,
      value: data.values[index],
      indexPath
    })) index = data.subtreeEnd[index] - 1;
    else if (!tree.getNodeDisabled(node)) {
      if (!last) return node;
      result = node;
    }
  }
  return result;
}
function getFirstTreeNode(tree, root = tree.rootNode, options = {}) {
  return edgeNode(tree, root, options, false);
}
function getLastTreeNode(tree, root = tree.rootNode, options = {}) {
  return edgeNode(tree, root, options, true);
}
function adjacentNode(tree, value, options, step) {
  const data = getTreeIndex(tree);
  const start = data.byValue.get(value);
  if (start == null || start === 0) return void 0;
  const { skip } = options;
  if (!skip) return findEnabled(tree, start + step, step === 1 ? data.nodes.length : 0, step);
  let previous;
  let found = false;
  for (let index = 1; index < data.nodes.length; index++) {
    const node = data.nodes[index];
    const key = data.values[index];
    if (skip({
      node,
      value: key,
      indexPath: getTreeIndexPathAt(tree, index)
    })) {
      if (step === 1 && key === value) found = true;
      index = data.subtreeEnd[index] - 1;
      continue;
    }
    if (step === -1 && key === value) return previous;
    if (!tree.getNodeDisabled(node)) {
      if (found) return node;
      previous = node;
    }
    if (step === 1 && key === value) found = true;
  }
}
function getNextTreeNode(tree, value, options = {}) {
  return adjacentNode(tree, value, options, 1);
}
function getPreviousTreeNode(tree, value, options = {}) {
  return adjacentNode(tree, value, options, -1);
}
function stringifyTreeNode(tree, value) {
  const node = findTreeNode(tree, value);
  return node === void 0 ? null : tree.stringifyNode(node);
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/tree/edit.mjs
function withTreeRoot(tree, rootNode) {
  return rootNode === tree.rootNode ? tree : createTreeCollection({
    ...getTreeIndex(tree).options,
    rootNode
  });
}
function createTreeNode(tree, node, children) {
  const { nodeToCreate } = getTreeIndex(tree).options;
  if (nodeToCreate) return nodeToCreate(node, children);
  return tree.getNodeChildren(node).length || children.length ? {
    ...node,
    children
  } : node;
}
function editTree(tree, paths, target, items) {
  const data = getTreeIndex(tree);
  const changes = /* @__PURE__ */ new Map();
  function mark(index) {
    const existing = changes.get(index);
    if (existing) return existing;
    const change = { remove: /* @__PURE__ */ new Set() };
    for (let current = index; current >= 0 && !changes.has(current); current = data.parent[current]) changes.set(current, current === index ? change : { remove: /* @__PURE__ */ new Set() });
    return change;
  }
  for (const path of paths) {
    if (!path.length) throw new Error("[zag-js/tree] Cannot remove or move the root");
    const index = getTreeOrdinal(tree, path);
    if (index != null) mark(data.parent[index]).remove.add(data.siblingIndex[index]);
  }
  if (target && items?.length) {
    if (!target.length) throw new Error("[zag-js/tree] Cannot insert at the root");
    const parent = getTreeOrdinal(tree, target.slice(0, -1));
    if (parent == null) return tree;
    mark(parent).insert = {
      position: target[target.length - 1],
      nodes: items
    };
  }
  const updated = /* @__PURE__ */ new Map();
  for (const parent of [...changes.keys()].sort((a, b) => b - a)) {
    const { remove, insert } = changes.get(parent);
    const children = [];
    let position = 0;
    for (let index = parent + 1; index < data.subtreeEnd[parent]; index = data.subtreeEnd[index]) {
      if (insert?.position === position) children.push(...insert.nodes);
      if (!remove.has(position)) children.push(updated.get(index) ?? data.nodes[index]);
      position++;
    }
    if (insert && insert.position >= position) children.push(...insert.nodes);
    updated.set(parent, createTreeNode(tree, data.nodes[parent], children));
  }
  return updated.has(0) ? withTreeRoot(tree, updated.get(0)) : tree;
}
function replaceTreeNode(tree, path, node) {
  return path.length ? editTree(tree, [path], path, [node]) : withTreeRoot(tree, node);
}
function removeTreeNodes(tree, paths) {
  return editTree(tree, paths);
}
function insertTreeBefore(tree, path, nodes) {
  if (getTreeOrdinal(tree, path.slice(0, -1)) == null) return void 0;
  return editTree(tree, [], path, nodes);
}
function insertTreeAfter(tree, path, nodes) {
  if (!path.length) return void 0;
  return insertTreeBefore(tree, [...path.slice(0, -1), path[path.length - 1] + 1], nodes);
}
function moveTreeNodes(tree, paths, to) {
  const data = getTreeIndex(tree);
  const indices = [...new Set(paths.map((path) => getTreeOrdinal(tree, path)))].filter((index) => index != null).sort((a, b) => a - b);
  const roots = [];
  let end = 0;
  for (const index of indices) {
    if (index < end) continue;
    roots.push(index);
    end = data.subtreeEnd[index];
  }
  const parent = getTreeOrdinal(tree, to.slice(0, -1));
  if (parent != null && roots.some((index) => index <= parent && parent < data.subtreeEnd[index])) throw new Error("[zag-js/tree] Cannot move a node into its own subtree");
  return editTree(tree, paths, to, roots.map((index) => data.nodes[index]));
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/tree/filter.mjs
function filterTree(tree, predicate) {
  const data = getTreeIndex(tree);
  const kept = /* @__PURE__ */ new Map();
  for (let index = data.nodes.length - 1; index >= 0; index--) {
    const node = data.nodes[index];
    const children = [];
    for (let child = index + 1; child < data.subtreeEnd[index]; child = data.subtreeEnd[child]) if (kept.has(child)) children.push(kept.get(child));
    const matches = predicate(node, getTreeIndexPathAt(tree, index));
    if (index !== 0 && !matches && children.length === 0) continue;
    const result = createTreeNode(tree, node, children);
    kept.set(index, result);
  }
  return withTreeRoot(tree, kept.get(0));
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/tree/conversion.mjs
function flattenTree(tree, rootNode = tree.rootNode) {
  const data = getTreeIndex(tree);
  if (rootNode !== tree.rootNode) return flattenTree(createTreeCollection({
    ...data.options,
    rootNode
  }));
  const ids = [0];
  let next = 1;
  return data.nodes.map((node, index) => {
    const children = [];
    for (let child = index + 1; child < data.subtreeEnd[index]; child = data.subtreeEnd[child]) {
      ids[child] = next++;
      children.push(ids[child]);
    }
    return {
      ...node,
      _index: ids[index],
      _parent: ids[data.parent[index]],
      _children: children.length ? children : void 0
    };
  });
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/tree/visible.mjs
function getVisibleTreeNodes(tree, expandedValue) {
  const { nodes, values, subtreeEnd } = getTreeIndex(tree);
  const expanded = new Set(expandedValue);
  const rows = [];
  for (let index = 1; index < nodes.length; index = expanded.has(values[index]) ? index + 1 : subtreeEnd[index]) {
    const ordinal = index;
    let path;
    rows.push({
      node: nodes[ordinal],
      get indexPath() {
        return path ?? (path = getTreeIndexPathAt(tree, ordinal));
      }
    });
  }
  return rows;
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/tree/collection.mjs
var treeIndex = Symbol("treeIndex");
function getTreeIndex(tree) {
  return tree[treeIndex];
}
var IndexedTree = class {
  getIndexPath(value) {
    return typeof value === "string" ? getTreeIndexPath(this, value) : getTreeIndexPath(this, value);
  }
  isEqual(other) {
    return isEqual(this.rootNode, other.rootNode);
  }
  getVisibleNodes(expanded) {
    return getVisibleTreeNodes(this, expanded);
  }
  stringify(value) {
    return stringifyTreeNode(this, value);
  }
  at(path) {
    return getTreeNodeAt(this, path);
  }
  findNode(value, root) {
    return findTreeNode(this, value, root);
  }
  findNodes(values, root) {
    return findTreeNodes(this, values, root);
  }
  sort(values) {
    return sortTreeValues(this, values);
  }
  getValue(path) {
    return getTreeValue(this, path);
  }
  getValuePath(path) {
    return getTreeValuePath(this, path);
  }
  getDepth(value) {
    return getTreeDepth(this, value);
  }
  isSameNode(node, other) {
    return isSameTreeNode(this, node, other);
  }
  isRootNode(node) {
    return isTreeRootNode(this, node);
  }
  contains(parent, child) {
    return containsTreePath(parent, child);
  }
  getParentNode(value) {
    return getTreeParentNode(this, value);
  }
  getParentNodes(value) {
    return getTreeParentNodes(this, value);
  }
  getDescendantNodes(value, options) {
    return getTreeDescendantNodes(this, value, options);
  }
  getDescendantValues(value, options) {
    return getTreeDescendantValues(this, value, options);
  }
  visit(options) {
    return visitTree(this, options);
  }
  getSiblingNodes(path) {
    return getTreeSiblingNodes(this, path);
  }
  getNextSibling(path) {
    return getNextTreeSibling(this, path);
  }
  getPreviousSibling(path) {
    return getPreviousTreeSibling(this, path);
  }
  getValues(root) {
    return getTreeValues(this, root);
  }
  getBranchValues(root, options) {
    return getTreeBranchValues(this, root, options);
  }
  isBranchNode(node) {
    return isTreeBranchNode(this, node);
  }
  flatten(root) {
    return flattenTree(this, root);
  }
  copy(root) {
    return withTreeRoot(this, root);
  }
  replace(path, node) {
    return replaceTreeNode(this, path, node);
  }
  remove(paths) {
    return removeTreeNodes(this, paths);
  }
  insertBefore(path, nodes) {
    return insertTreeBefore(this, path, nodes);
  }
  insertAfter(path, nodes) {
    return insertTreeAfter(this, path, nodes);
  }
  move(paths, to) {
    return moveTreeNodes(this, paths, to);
  }
  filter(predicate) {
    return filterTree(this, predicate);
  }
  toJSON() {
    return this.getValues();
  }
  getFirstNode(root, options) {
    return getFirstTreeNode(this, root, options);
  }
  getLastNode(root, options) {
    return getLastTreeNode(this, root, options);
  }
  getNextNode(value, options) {
    return getNextTreeNode(this, value, options);
  }
  getPreviousNode(value, options) {
    return getPreviousTreeNode(this, value, options);
  }
};
var valueOf2 = (node) => typeof node === "string" ? node : node?.value ?? "";
var childrenOf = (node) => node?.children ?? [];
var countOf = (node) => node?.childrenCount;
var disabledOf2 = (node) => !!node?.disabled;
var stringOf = (node) => node?.label ?? valueOf2(node);
function createTreeCollection(options) {
  const getNodeValue = options.nodeToValue ?? valueOf2;
  const readChildren = options.nodeToChildren;
  const getNodeChildren = readChildren ? (node) => readChildren(node) ?? childrenOf(node) : childrenOf;
  const getNodeChildrenCount = options.nodeToChildrenCount ?? countOf;
  const getNodeDisabled = options.isNodeDisabled ?? disabledOf2;
  const stringifyNode = options.nodeToString ?? (options.nodeToValue ? (node) => node?.label ?? getNodeValue(node) : stringOf);
  const nodes = [];
  const values = [];
  const byValue = /* @__PURE__ */ new Map();
  const parent = [];
  const subtreeEnd = [];
  const depth = [];
  const siblingIndex = [];
  const enter = (node, parentIndex, position) => {
    const value = getNodeValue(node);
    const index2 = nodes.length;
    nodes.push(node);
    values.push(value);
    if (!byValue.has(value)) byValue.set(value, index2);
    parent.push(parentIndex);
    depth.push(parentIndex < 0 ? 0 : depth[parentIndex] + 1);
    siblingIndex.push(position);
    return index2;
  };
  const root = enter(options.rootNode, -1, 0);
  const ancestors = /* @__PURE__ */ new Set([options.rootNode]);
  const stack = [{
    index: root,
    children: getNodeChildren(options.rootNode),
    next: 0
  }];
  while (stack.length > 0) {
    const frame = stack[stack.length - 1];
    if (frame.next === frame.children.length) {
      subtreeEnd[frame.index] = nodes.length;
      ancestors.delete(nodes[frame.index]);
      stack.pop();
      continue;
    }
    const position = frame.next++;
    const node = frame.children[position];
    const index2 = enter(node, frame.index, position);
    const children = getNodeChildren(node);
    if (children.length) {
      if (ancestors.has(node)) throw new Error("[zag-js/tree] Cyclic tree data");
      ancestors.add(node);
      stack.push({
        index: index2,
        children,
        next: 0
      });
    } else subtreeEnd[index2] = nodes.length;
  }
  const data = {
    rootNode: options.rootNode,
    getNodeValue,
    getNodeChildren,
    getNodeChildrenCount,
    getNodeDisabled,
    stringifyNode
  };
  const index = {
    options: { ...options },
    nodes,
    values,
    byValue,
    parent,
    subtreeEnd,
    depth,
    siblingIndex
  };
  return Object.assign(new IndexedTree(), data, { [treeIndex]: index });
}

// ../node_modules/.pnpm/@zag-js+collection@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/collection/dist/tree/checked.mjs
function getTreeCheckedStates(tree, checkedValue) {
  const data = getTreeIndex(tree);
  const checked = new Set(checkedValue);
  const states = /* @__PURE__ */ new Map();
  const total = new Array(data.nodes.length).fill(0);
  const on = new Array(data.nodes.length).fill(0);
  for (let index = data.nodes.length - 1; index > 0; index--) {
    if (data.subtreeEnd[index] === index + 1 && tree.getNodeChildrenCount(data.nodes[index]) == null) {
      total[index] = 1;
      on[index] = checked.has(data.values[index]) ? 1 : 0;
    }
    states.set(data.values[index], on[index] === 0 ? false : on[index] === total[index] ? true : "indeterminate");
    const parent = data.parent[index];
    total[parent] += total[index];
    on[parent] += on[index];
  }
  return states;
}
function toggleTreeChecked(tree, checkedValue, value) {
  const data = getTreeIndex(tree);
  const checked = new Set(checkedValue);
  const index = data.byValue.get(value);
  if (index == null || !isTreeBranchNode(tree, data.nodes[index])) {
    if (checked.has(value)) checked.delete(value);
    else checked.add(value);
    return [...checked];
  }
  const leaves = [];
  for (let child = index + 1; child < data.subtreeEnd[index]; child++) if (data.subtreeEnd[child] === child + 1 && tree.getNodeChildrenCount(data.nodes[child]) == null) leaves.push(data.values[child]);
  const allChecked = leaves.length > 0 && leaves.every((leaf) => checked.has(leaf));
  for (const leaf of leaves) if (allChecked) checked.delete(leaf);
  else checked.add(leaf);
  return [...checked];
}

export {
  createTypeahead,
  isTypeaheadKey,
  findByText,
  createListCollection,
  createGridCollection,
  isGridCollection,
  getSelectAllCoverage,
  selectAllValues,
  toggleSelectAll,
  exceedsMaxSelected,
  createListNavigation,
  resolveSelectedItems,
  deriveSelectionState,
  createSelectedItemMap,
  Selection,
  createTreeCollection,
  getTreeCheckedStates,
  toggleTreeChecked
};
