import {
  anatomy,
  applyItems,
  buildCollection,
  collection,
  connect,
  firstSelectedValue,
  initCollectionItems,
  itemValue,
  machine,
  redirectCollectionItem,
  refreshItemsIfChanged,
  zagListCollectionConfig
} from "./chunks/chunk-M3AV7ZSA.mjs";
import "./chunks/chunk-A2K7H5C6.mjs";
import "./chunks/chunk-C6S26R7F.mjs";
import "./chunks/chunk-4YBCP5B3.mjs";
import "./chunks/chunk-WE5UQLGX.mjs";
import {
  readStringListControlledZagProps,
  readStringListControlledZagUpdate
} from "./chunks/chunk-PDUCMOD3.mjs";
import "./chunks/chunk-HPKGPDNM.mjs";
import "./chunks/chunk-LGQNYI4H.mjs";
import "./chunks/chunk-IAMLXHUD.mjs";
import "./chunks/chunk-TQP7BMWF.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import "./chunks/chunk-PQOQYG4U.mjs";
import {
  createValueEmitter,
  idMatches,
  notifyChange,
  parseRespondTo,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  Component,
  VanillaMachine,
  canPushEvent,
  createZagLiveHook,
  getBoolean,
  getDir,
  getString
} from "./chunks/chunk-5XOOQWGS.mjs";

// components/listbox.ts
var parts = anatomy.build();
var Listbox = class extends Component {
  _options = [];
  hasGroups = false;
  constructor(el, props) {
    super(el, props);
    const collectionFromProps = props.collection;
    this._options = collectionFromProps?.items ?? [];
  }
  get options() {
    return Array.isArray(this._options) ? this._options : [];
  }
  setOptions(options) {
    this._options = Array.isArray(options) ? options : [];
  }
  getCollection() {
    return collection(zagListCollectionConfig(this.options, this.hasGroups));
  }
  initMachine(props) {
    const getCollection = this.getCollection.bind(this);
    return new VanillaMachine(machine, {
      ...props,
      get collection() {
        return getCollection();
      }
    });
  }
  initApi() {
    return this.zagConnect(connect);
  }
  applyItemProps() {
    const contentEl = this.queryPart(parts.content);
    if (!contentEl) return;
    const isOwnedByContent = (el) => el.closest("[data-listbox-content]") === contentEl;
    contentEl.querySelectorAll("[data-listbox-item-group]").forEach((groupEl) => {
      if (!isOwnedByContent(groupEl)) return;
      const groupId = groupEl.dataset.id ?? "";
      this.spreadProps(groupEl, this.api.getItemGroupProps({ id: groupId }));
      const labelEl = this.queryPart(parts.itemGroupLabel, { root: groupEl });
      if (labelEl) {
        this.spreadProps(labelEl, this.api.getItemGroupLabelProps({ htmlFor: groupId }));
      }
    });
    contentEl.querySelectorAll("[data-listbox-item]").forEach((itemEl) => {
      if (!isOwnedByContent(itemEl)) return;
      const value = itemEl.dataset.value ?? "";
      const item = this.options.find((i) => String(itemValue(i)) === String(value));
      if (!item) return;
      this.spreadProps(itemEl, this.api.getItemProps({ item }));
      const textEl = this.queryPart(parts.itemText, { root: itemEl });
      if (textEl) {
        this.spreadProps(textEl, this.api.getItemTextProps({ item }));
      }
      const indicatorEl = this.queryPart(parts.itemIndicator, { root: itemEl });
      if (indicatorEl) {
        this.spreadProps(indicatorEl, this.api.getItemIndicatorProps({ item }));
      }
    });
  }
  render() {
    const rootEl = this.queryPart(parts.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const labelEl = this.queryPart(parts.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());
    const inputEl = this.queryPart(parts.input);
    if (inputEl) this.spreadProps(inputEl, this.api.getInputProps());
    const contentEl = this.queryPart(parts.content);
    if (contentEl) {
      this.spreadProps(contentEl, this.api.getContentProps());
      const listEl = this.queryPart(parts.list, { root: contentEl });
      if (listEl) this.spreadProps(listEl, this.api.getListProps());
      this.applyItemProps();
    }
  }
};

// hooks/listbox.ts
function listboxZagPropsBase(el, liveSocket, pushEvent) {
  const redirectOn = getBoolean(el, "redirect");
  return {
    id: el.id,
    disabled: getBoolean(el, "disabled"),
    dir: getDir(el),
    orientation: getString(el, "orientation"),
    loopFocus: getBoolean(el, "loopFocus"),
    selectionMode: redirectOn ? "single" : getString(el, "selectionMode"),
    selectOnHighlight: getBoolean(el, "selectOnHighlight"),
    deselectable: getBoolean(el, "deselectable"),
    typeahead: getBoolean(el, "typeahead"),
    onValueChange: (details) => {
      if (redirectOn) {
        redirectCollectionItem(el, "listbox", firstSelectedValue(details.value), liveSocket);
      }
      notifyChange({
        el,
        canPushServer: canPushEvent(liveSocket),
        pushEvent,
        payload: {
          id: el.id,
          value: details.value,
          items: details.items
        },
        serverEventName: getString(el, "onValueChange"),
        clientEventName: getString(el, "onValueChangeClient")
      });
    }
  };
}
var ListboxHook = createZagLiveHook({
  key: "listbox",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const { items: allItems, hasGroups } = initCollectionItems(el, hook);
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const zag = new Listbox(el, {
      ...listboxZagPropsBase(el, hook.liveSocket, pushEvent),
      collection: buildCollection(allItems, hasGroups),
      ...readStringListControlledZagProps(el, "value", "defaultValue")
    });
    applyItems(zag, allItems, hasGroups);
    const emitValue = createValueEmitter(
      { el, pushEvent, canPushServer: canPush },
      {
        getValue: () => zag.api.value,
        serverEventName: "listbox_value_response",
        domEventName: "listbox-value"
      }
    );
    dom.add("corex:listbox:set-value", (event) => {
      zag.api.setValue(event.detail.value);
    });
    dom.add("corex:listbox:value", (event) => {
      emitValue(parseRespondTo(event.detail));
    });
    server.add("listbox_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.setValue(payload.value);
    });
    server.add("listbox_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitValue(parseRespondTo(payload));
    });
    return zag;
  },
  update(hook, zag) {
    const itemsChanged = refreshItemsIfChanged(hook.el, hook, zag);
    const propsApplied = zag.updateProps(
      {
        ...listboxZagPropsBase(hook.el, hook.liveSocket, hook.pushEvent.bind(hook)),
        collection: zag.getCollection(),
        ...readStringListControlledZagUpdate(hook.el, "value", "defaultValue", hook.beforeAttrs)
      },
      { force: itemsChanged }
    );
    if (!propsApplied || itemsChanged) {
      zag.render();
    }
  }
});
export {
  ListboxHook as Listbox,
  buildCollection
};
