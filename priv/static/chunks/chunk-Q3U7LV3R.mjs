import {
  addDomEvent,
  getActiveElement,
  getDocument,
  getEventTarget,
  getWindow,
  globalStore,
  isDocument,
  isMac,
  isVirtualClick,
  isWindow
} from "./chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+dom-query@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/dom-query/dist/focus-visible/index.mjs
function isValidKey(e) {
  return !(e.metaKey || !isMac() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
var nonTextInputTypes = /* @__PURE__ */ new Set([
  "checkbox",
  "radio",
  "range",
  "color",
  "file",
  "image",
  "button",
  "submit",
  "reset"
]);
var interactiveContentSelector = [
  "a[href]",
  "audio[controls]",
  "button",
  "details",
  "embed",
  "iframe",
  "img[controls]",
  "img[usemap]",
  "input",
  "select",
  "textarea",
  "video[controls]"
].join(",");
function isKeyboardFocusEvent(isTextInput, modality, e) {
  const eventTarget = e ? getEventTarget(e) : null;
  const doc = getDocument(eventTarget);
  const win = getWindow(eventTarget);
  const activeElement = getActiveElement(doc);
  isTextInput = isTextInput || activeElement instanceof win.HTMLInputElement && !nonTextInputTypes.has(activeElement?.type) || activeElement instanceof win.HTMLTextAreaElement || activeElement instanceof win.HTMLElement && activeElement.isContentEditable;
  return !(isTextInput && modality === "keyboard" && e instanceof win.KeyboardEvent && !Reflect.has(FOCUS_VISIBLE_INPUT_KEYS, e.key));
}
var state = globalStore("focus-visible@1", () => ({
  modality: null,
  changeHandlers: /* @__PURE__ */ new Set(),
  listenerMap: /* @__PURE__ */ new Map(),
  hasEventBeforeFocus: false,
  pendingLabelControl: null,
  hasBlurredWindowRecently: false,
  focusRestoredByWindow: false,
  lastPointerPosition: null
}));
var listenerMap = state.listenerMap;
var FOCUS_VISIBLE_INPUT_KEYS = {
  Tab: true,
  Escape: true
};
function triggerChangeHandlers(modality, e) {
  for (let handler of state.changeHandlers) handler(modality, e);
}
function handleKeyboardEvent(e) {
  state.pendingLabelControl = null;
  state.hasEventBeforeFocus = true;
  if (isValidKey(e)) {
    state.modality = "keyboard";
    triggerChangeHandlers("keyboard", e);
  }
}
function handlePointerEvent(e) {
  if ((e.type === "pointermove" || e.type === "mousemove") && e.isTrusted && state.lastPointerPosition?.x === e.clientX && state.lastPointerPosition?.y === e.clientY) return;
  state.lastPointerPosition = {
    x: e.clientX,
    y: e.clientY
  };
  state.modality = "pointer";
  if (e.type === "mousedown" || e.type === "pointerdown") {
    state.pendingLabelControl = null;
    state.hasEventBeforeFocus = true;
    triggerChangeHandlers("pointer", e);
  }
}
function handleClickEvent(e) {
  if (isVirtualClick(e)) {
    state.pendingLabelControl = null;
    state.hasEventBeforeFocus = true;
    state.modality = "virtual";
    return;
  }
  state.pendingLabelControl = null;
  const target = getEventTarget(e);
  const label = target?.closest("label");
  const control = label?.control;
  if (!label || !control || control.matches(":disabled")) return;
  const interactive = target?.closest(interactiveContentSelector);
  if (interactive && label.contains(interactive) && interactive !== control) return;
  if (control !== getActiveElement(label.ownerDocument)) state.pendingLabelControl = control;
}
function handleFocusEvent(e) {
  const target = getEventTarget(e);
  const isLabelActivationFocus = target === state.pendingLabelControl;
  if (isWindow(target)) {
    state.hasBlurredWindowRecently = true;
    return;
  }
  if (isDocument(target) || !e.isTrusted) return;
  if (!state.hasEventBeforeFocus && !isLabelActivationFocus && !state.hasBlurredWindowRecently) {
    state.modality = "virtual";
    triggerChangeHandlers("virtual", e);
  }
  state.focusRestoredByWindow = state.hasBlurredWindowRecently && !state.hasEventBeforeFocus;
  state.hasEventBeforeFocus = false;
  state.pendingLabelControl = null;
  state.hasBlurredWindowRecently = false;
}
function handleWindowBlur() {
  state.hasEventBeforeFocus = false;
  state.pendingLabelControl = null;
  state.hasBlurredWindowRecently = true;
}
function readPrototypeFocus(proto) {
  try {
    return proto.focus;
  } catch {
    return;
  }
}
function patchFocusMethod(win) {
  const proto = win.HTMLElement.prototype;
  try {
    let patchedFocus = function() {
      state.hasEventBeforeFocus = true;
      (nativeFocus ?? getFocus.call(this)).apply(this, arguments);
    };
    const nativeFocus = readPrototypeFocus(proto);
    const descriptor = nativeFocus ? void 0 : Object.getOwnPropertyDescriptor(proto, "focus");
    const getFocus = descriptor?.get;
    if (!nativeFocus && !getFocus) return { focus: void 0 };
    Object.defineProperty(win.HTMLElement.prototype, "focus", {
      configurable: true,
      writable: true,
      value: patchedFocus
    });
    return {
      focus: nativeFocus,
      descriptor
    };
  } catch {
    return { focus: void 0 };
  }
}
function setupGlobalFocusEvents(root) {
  if (typeof window === "undefined" || state.listenerMap.get(getWindow(root))) return;
  const win = getWindow(root);
  const doc = getDocument(root);
  const focusData = patchFocusMethod(win);
  const pointerEvents = typeof win.PointerEvent !== "undefined" ? [
    "pointerdown",
    "pointermove",
    "pointerup"
  ] : [
    "mousedown",
    "mousemove",
    "mouseup"
  ];
  const cleanups = [
    addDomEvent(doc, "keydown", handleKeyboardEvent, true),
    addDomEvent(doc, "keyup", handleKeyboardEvent, true),
    addDomEvent(doc, "click", handleClickEvent, true),
    addDomEvent(win, "focus", handleFocusEvent, true),
    addDomEvent(win, "blur", handleWindowBlur, false),
    ...pointerEvents.map((type) => addDomEvent(doc, type, handlePointerEvent, true)),
    addDomEvent(win, "beforeunload", () => tearDownWindowFocusTracking(root), { once: true })
  ];
  state.listenerMap.set(win, {
    ...focusData,
    cleanup: () => cleanups.forEach((fn) => fn())
  });
}
var tearDownWindowFocusTracking = (root) => {
  const win = getWindow(root);
  const listenerData = state.listenerMap.get(win);
  if (!listenerData) return;
  if (listenerData.focus || listenerData.descriptor) try {
    Object.defineProperty(win.HTMLElement.prototype, "focus", listenerData.descriptor ?? {
      configurable: true,
      writable: true,
      value: listenerData.focus
    });
  } catch {
  }
  listenerData.cleanup?.();
  state.listenerMap.delete(win);
};
function getInteractionModality() {
  return state.modality;
}
function setInteractionModality(modality) {
  state.modality = modality;
  triggerChangeHandlers(modality, null);
}
function isFocusRestoredByWindow() {
  return state.focusRestoredByWindow;
}
function isFocusVisible() {
  return state.modality === "keyboard" || state.modality === "virtual";
}
function trackFocusVisible(props = {}) {
  const { isTextInput, autoFocus, onChange, root } = props;
  setupGlobalFocusEvents(root);
  onChange?.({
    isFocusVisible: autoFocus || isFocusVisible(),
    modality: state.modality
  });
  const handler = (modality, e) => {
    if (!isKeyboardFocusEvent(!!isTextInput, modality, e)) return;
    onChange?.({
      isFocusVisible: isFocusVisible(),
      modality
    });
  };
  state.changeHandlers.add(handler);
  return () => {
    state.changeHandlers.delete(handler);
  };
}

export {
  getInteractionModality,
  setInteractionModality,
  isFocusRestoredByWindow,
  isFocusVisible,
  trackFocusVisible
};
