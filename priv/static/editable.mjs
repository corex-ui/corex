import {
  recordCursor,
  restoreCursor
} from "./chunks/chunk-744JC3ZM.mjs";
import {
  trackInteractOutside
} from "./chunks/chunk-QW53NIRO.mjs";
import "./chunks/chunk-IAMLXHUD.mjs";
import {
  setScalarValue
} from "./chunks/chunk-Z7OL3SC3.mjs";
import "./chunks/chunk-WRY7JOVA.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId,
  readPayloadValue
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  addGlobalEvent,
  canPushEvent,
  corexPart,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  escapeSelectorValue,
  getBoolean,
  getDir,
  getEventTarget,
  getString,
  isAndroid,
  isApple,
  isComposingEvent,
  syncInputFormAssociation
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+editable@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/editable/dist/editable.anatomy.mjs
var anatomy = createAnatomy("editable").parts("preview", "input");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+editable@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/editable/dist/editable.dom.mjs
var getPreviewId = (ctx) => ctx.ids?.preview ?? `${ctx.id}:preview`;
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));
var getPreviewEl = (ctx, value) => ctx.query(ctx.selector(parts.preview) + itemSelector(value));
var itemSelector = (value) => value ? `[data-value="${escapeSelectorValue(value)}"]` : "";
var syncInputValue = (ctx, value, typed) => {
  const inputEl = getInputEl(ctx);
  if (!inputEl) return;
  const selection = typed ?? recordCursor(inputEl);
  inputEl.value = value;
  if (selection && selection.value !== value) restoreCursor(inputEl, selection);
};

// ../node_modules/.pnpm/@zag-js+editable@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/editable/dist/editable.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      activationMode: "click",
      getValueText: () => "",
      ...props
    };
  },
  initialState({ prop }) {
    return (prop("editingValue") ?? prop("defaultEditingValue")) != null ? "edit" : "preview";
  },
  exit: ["cancelFrames"],
  refs() {
    return {
      focusFrame: AnimationFrame.create(),
      syncFrame: AnimationFrame.create(),
      lastEditingValue: "",
      originEl: null,
      isTabKey: false
    };
  },
  context: ({ bindable, prop, getEvent }) => {
    return {
      editingValue: bindable(() => ({
        defaultValue: prop("defaultEditingValue") ?? null,
        value: prop("editingValue"),
        onChange(editingValue) {
          prop("onEditingValueChange")?.({
            editingValue,
            reason: getReason(getEvent())
          });
        }
      })),
      inputValue: bindable(() => ({ defaultValue: "" }))
    };
  },
  watch({ track, action, context, prop }) {
    track([() => context.get("inputValue")], () => {
      action(["syncInputValue"]);
    });
    track([() => prop("editingValue")], () => {
      action(["toggleEditing"]);
    });
  },
  on: { "INPUT.CHANGE": { actions: ["setInputValue", "reconcileInputValue"] } },
  states: {
    preview: {
      entry: ["blurInput"],
      on: {
        "CONTROLLED.EDIT": { target: "edit" },
        EDIT: [{
          guard: "isEditControlled",
          actions: ["setEditingValue"]
        }, {
          target: "edit",
          actions: ["setEditingValue"]
        }]
      }
    },
    edit: {
      entry: [
        "recordOrigin",
        "fillInput",
        "focusInput"
      ],
      effects: ["trackInteractOutside", "trackInputKeys"],
      on: {
        "CONTROLLED.EDIT": { actions: ["fillInput", "focusInput"] },
        "CONTROLLED.PREVIEW": [{
          guard: "isCommitEvent",
          target: "preview",
          actions: ["restoreFocus", "invokeOnCommit"]
        }, {
          target: "preview",
          actions: ["restoreFocus", "invokeOnCancel"]
        }],
        CANCEL: [{
          guard: "isEditControlled",
          actions: ["clearEditingValue"]
        }, {
          target: "preview",
          actions: [
            "restoreFocus",
            "invokeOnCancel",
            "clearEditingValue"
          ]
        }],
        COMMIT: [
          {
            guard: "isTextRejected",
            actions: ["refocusInput"]
          },
          {
            guard: "isEditControlled",
            actions: ["clearEditingValue"]
          },
          {
            target: "preview",
            actions: [
              "restoreFocus",
              "invokeOnCommit",
              "clearEditingValue"
            ]
          }
        ]
      }
    }
  },
  implementations: {
    guards: {
      isEditControlled: ({ prop }) => prop("editingValue") !== void 0,
      isCommitEvent: ({ event }) => event.previousEvent?.type === "COMMIT",
      isTextRejected: ({ prop, context, refs, event }) => {
        const validate = prop("validate");
        if (!validate) return false;
        const value = refs.get("lastEditingValue");
        const text = context.get("inputValue");
        if (text === textOf(prop, value)) return false;
        return !validate({
          value,
          text,
          reason: getReason(event)
        });
      }
    },
    effects: {
      trackInteractOutside({ send, scope, prop, refs }) {
        return trackInteractOutside(() => getInputEl(scope), {
          defer: true,
          onInteractOutside(details) {
            prop("onInteractOutside")?.(details);
            if (details.defaultPrevented) return;
            send({
              type: "COMMIT",
              src: details.type === "focus" && refs.get("isTabKey") ? "tab-key" : "interact-outside",
              focusable: details.focusable
            });
          }
        });
      },
      trackInputKeys({ send, scope, refs }) {
        return addGlobalEvent(scope.getWin(), "keydown", (event) => {
          if (getEventTarget(event) !== getInputEl(scope)) return;
          refs.set("isTabKey", event.key === "Tab");
          if (event.key !== "Escape" || event.defaultPrevented || event.isComposing) return;
          event.preventDefault();
          send({
            type: "CANCEL",
            src: "escape-key"
          });
        }, { capture: true });
      }
    },
    actions: {
      setEditingValue({ context, event }) {
        context.set("editingValue", event.value ?? "");
      },
      clearEditingValue({ context }) {
        context.set("editingValue", null);
      },
      recordOrigin({ scope, refs }) {
        refs.set("originEl", scope.getActiveElement());
        refs.set("isTabKey", false);
      },
      fillInput({ context, prop, refs, event }) {
        const value = context.get("editingValue") ?? "";
        refs.set("lastEditingValue", value);
        const text = event.text ?? event.previousEvent?.text;
        context.set("inputValue", text ?? textOf(prop, value));
      },
      setInputValue({ context, event }) {
        if (event.composing) return;
        context.set("inputValue", event.text);
      },
      syncInputValue({ context, scope }) {
        syncInputValue(scope, context.get("inputValue"));
      },
      reconcileInputValue({ context, scope, refs, event }) {
        if (event.composing) return;
        refs.get("syncFrame").request(() => syncInputValue(scope, context.get("inputValue"), event.selection));
      },
      focusInput({ scope, refs, event }) {
        const typed = (event.text ?? event.previousEvent?.text) != null;
        refs.get("focusFrame").request(() => {
          const inputEl = getInputEl(scope);
          if (!inputEl) return;
          if (typed) {
            inputEl.focus({ preventScroll: true });
            inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length);
          } else inputEl.select();
        });
      },
      refocusInput({ event, scope }) {
        if (event.src === "interact-outside" || event.src === "tab-key") return;
        getInputEl(scope)?.focus({ preventScroll: true });
      },
      blurInput({ scope }) {
        getInputEl(scope)?.blur();
      },
      restoreFocus({ event, scope, prop, refs }) {
        if (event.focusable) return;
        const value = refs.get("lastEditingValue");
        const originEl = refs.get("originEl");
        refs.set("originEl", null);
        const previewTakesFocus = prop("activationMode") !== "manual";
        refs.get("focusFrame").request(() => {
          (prop("finalFocusEl")?.() ?? (isFocusTarget(originEl, scope) ? originEl : null) ?? (previewTakesFocus ? getPreviewEl(scope, value) : null))?.focus({ preventScroll: true });
        });
      },
      cancelFrames({ refs }) {
        refs.get("focusFrame").cancel();
        refs.get("syncFrame").cancel();
      },
      invokeOnCommit({ prop, context, refs, event }) {
        const value = refs.get("lastEditingValue");
        const text = context.get("inputValue");
        if (text === textOf(prop, value)) return;
        prop("onCommit")?.({
          value,
          text,
          reason: getReason(event)
        });
      },
      invokeOnCancel({ prop, refs, event }) {
        prop("onCancel")?.({
          value: refs.get("lastEditingValue"),
          reason: getReason(event)
        });
      },
      toggleEditing({ prop, send, event }) {
        send({
          type: prop("editingValue") != null ? "CONTROLLED.EDIT" : "CONTROLLED.PREVIEW",
          previousEvent: event
        });
      }
    }
  }
});
function getReason(event) {
  return (event.previousEvent ?? event).src;
}
function textOf(prop, value) {
  return prop("getValueText")(value) ?? "";
}
function isFocusTarget(el, scope) {
  if (!el || !el.isConnected) return false;
  return el !== scope.getDoc().body && el !== getInputEl(scope);
}

// ../node_modules/.pnpm/@zag-js+editable@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/editable/dist/editable.connect.mjs
function connect(service, normalize) {
  const { state, context, send, prop, scope } = service;
  const disabled = !!prop("disabled");
  const editing = state.matches("edit");
  const editingValue = context.get("editingValue");
  const inputValue = context.get("inputValue");
  const previewIsButton = prop("activationMode") !== "manual";
  function isEditing(value) {
    return editing && editingValue === value;
  }
  function isEditable(value) {
    return !disabled && prop("canEdit")?.(value) !== false;
  }
  return {
    editing,
    editingValue,
    inputValue,
    setInputValue(text) {
      if (!editing) return;
      send({
        type: "INPUT.CHANGE",
        text,
        src: "script"
      });
    },
    edit(options = {}) {
      if (!isEditable(options.value ?? "")) return false;
      send({
        type: "EDIT",
        src: "script",
        value: options.value,
        text: options.text
      });
      return true;
    },
    cancel() {
      if (disabled) return;
      send({
        type: "CANCEL",
        src: "script"
      });
    },
    commit() {
      if (disabled) return;
      send({
        type: "COMMIT",
        src: "script"
      });
    },
    isEditing,
    isEditable,
    getInputProps() {
      return normalize.input({
        ...parts.input.attrs(scope.id),
        dir: prop("dir"),
        id: getInputId(scope),
        hidden: !editing,
        disabled,
        "data-disabled": dataAttr(disabled),
        defaultValue: inputValue,
        onChange(event) {
          send({
            type: "INPUT.CHANGE",
            src: "input-change",
            text: event.currentTarget.value,
            selection: recordCursor(event.currentTarget),
            composing: isComposingEvent(event) && !isAndroid()
          });
        },
        onCompositionEnd(event) {
          if (isAndroid()) return;
          send({
            type: "INPUT.CHANGE",
            src: "input-change",
            text: event.currentTarget.value,
            selection: recordCursor(event.currentTarget)
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isComposingEvent(event)) return;
          const exec = { Enter(event2) {
            const { localName } = event2.currentTarget;
            if (localName === "textarea") {
              if (!(isApple() ? event2.metaKey : event2.ctrlKey)) return;
              send({
                type: "COMMIT",
                src: "enter-key"
              });
              return;
            }
            if (localName === "input" && !event2.shiftKey && !event2.metaKey) {
              send({
                type: "COMMIT",
                src: "enter-key"
              });
              event2.preventDefault();
            }
          } }[event.key];
          if (exec) exec(event);
        }
      });
    },
    getPreviewProps(props = {}) {
      const value = props.value ?? "";
      const editable = isEditable(value);
      const isButton = previewIsButton && editable;
      return normalize.element({
        id: props.value == null ? getPreviewId(scope) : void 0,
        ...parts.preview.attrs(scope.id),
        dir: prop("dir"),
        "data-value": props.value,
        "data-readonly": dataAttr(!disabled && !editable),
        "data-disabled": dataAttr(disabled),
        role: isButton ? "button" : void 0,
        hidden: isEditing(value),
        tabIndex: isButton ? 0 : void 0,
        onClick() {
          if (!editable) return;
          if (prop("activationMode") !== "click") return;
          send({
            type: "EDIT",
            src: "preview-click",
            value
          });
        },
        onDoubleClick(event) {
          if (event.defaultPrevented) return;
          if (!editable) return;
          if (prop("activationMode") !== "dblclick") return;
          send({
            type: "EDIT",
            src: "preview-dblclick",
            value
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (!isButton) return;
          if (isComposingEvent(event)) return;
          if (event.key !== "Enter" && event.key !== " " && event.key !== "F2") return;
          event.preventDefault();
          send({
            type: "EDIT",
            src: "preview-keydown",
            value
          });
        }
      });
    }
  };
}

// components/editable.ts
var parts2 = anatomy.build();
var corex = {
  root: corexPart("editable", "root"),
  control: corexPart("editable", "control"),
  area: corexPart("editable", "area"),
  label: corexPart("editable", "label"),
  editTrigger: corexPart("editable", "edit-trigger"),
  submitTrigger: corexPart("editable", "submit-trigger"),
  cancelTrigger: corexPart("editable", "cancel-trigger")
};
var Editable = class extends Component {
  /** Text for the item being edited; v2 reads it from `getValueText`. */
  getValueText = () => "";
  constructor(el, props) {
    super(el, props);
    this.getValueText = props.getValueText ?? (() => "");
  }
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  /**
   * The committed text.
   *
   * v2 keeps the committed text on the preview (via `getValueText`) and the
   * text being typed on `inputValue`, which is empty until an edit starts.
   */
  get value() {
    return this.getValueText(this.api.editingValue ?? "");
  }
  setValue(value) {
    this.api.edit({ value: "", text: value });
    this.api.commit();
  }
  render() {
    const editing = this.api.editing;
    const disabled = this.el.hasAttribute("data-disabled");
    const readOnly = this.el.hasAttribute("data-readonly");
    const invalid = this.el.hasAttribute("data-invalid");
    const required = this.el.hasAttribute("data-required");
    const dir = this.el.getAttribute("dir") ?? void 0;
    const shared = {
      "data-disabled": disabled ? "" : void 0,
      "data-readonly": readOnly ? "" : void 0,
      "data-invalid": invalid ? "" : void 0,
      "data-required": required ? "" : void 0,
      "data-editing": editing ? "" : void 0,
      dir
    };
    const rootEl = this.queryPart(corex.root) ?? this.el;
    this.spreadProps(rootEl, shared);
    const controlEl = this.queryPart(corex.control);
    if (controlEl) this.spreadProps(controlEl, shared);
    const areaEl = this.queryPart(corex.area);
    if (areaEl) this.spreadProps(areaEl, shared);
    const labelEl = this.queryPart(corex.label);
    if (labelEl) this.spreadProps(labelEl, shared);
    const inputEl = this.queryPart(parts2.input);
    if (inputEl) this.spreadProps(inputEl, this.api.getInputProps());
    const previewEl = this.queryPart(parts2.preview);
    if (previewEl) {
      this.spreadProps(previewEl, this.api.getPreviewProps({ value: this.api.editingValue ?? "" }));
      const committed = this.value;
      const placeholder = this.el.getAttribute("data-placeholder") ?? previewEl.getAttribute("data-placeholder") ?? "";
      previewEl.textContent = committed === "" ? placeholder : committed;
      if (committed === "") previewEl.setAttribute("data-placeholder-shown", "");
      else previewEl.removeAttribute("data-placeholder-shown");
    }
    const canEdit = !disabled && !readOnly;
    const editTriggerEl = this.queryPart(corex.editTrigger);
    if (editTriggerEl) {
      this.spreadProps(editTriggerEl, {
        ...shared,
        type: "button",
        "aria-label": "Edit",
        "data-state": editing ? "editing" : "idle",
        hidden: !canEdit || editing ? "" : void 0,
        onClick: () => {
          if (!canEdit) return;
          this.api.edit({ value: "" });
        }
      });
    }
    const submitTriggerEl = this.queryPart(corex.submitTrigger);
    if (submitTriggerEl) {
      this.spreadProps(submitTriggerEl, {
        ...shared,
        type: "button",
        "aria-label": "Save",
        "data-state": editing ? "editing" : "idle",
        hidden: editing ? void 0 : "",
        onClick: () => {
          this.api.commit();
        }
      });
    }
    const cancelTriggerEl = this.queryPart(corex.cancelTrigger);
    if (cancelTriggerEl) {
      this.spreadProps(cancelTriggerEl, {
        ...shared,
        type: "button",
        "aria-label": "Cancel",
        "data-state": editing ? "editing" : "idle",
        hidden: editing ? void 0 : "",
        onClick: () => {
          this.api.cancel();
        }
      });
    }
    const formValueEl = this.el.querySelector(`#${this.el.id}-value`);
    if (formValueEl) {
      formValueEl.value = this.value;
      syncInputFormAssociation(formValueEl, this.el);
    }
  }
};

// hooks/editable.ts
function dataDefaultValue(el) {
  return getString(el, "defaultValue") ?? "";
}
function formValueInput(el) {
  return el.querySelector(`#${el.id}-value`);
}
function syncEditableFormValue(el, value, options = {}) {
  const hidden = formValueInput(el);
  if (hidden) {
    setScalarValue(hidden, value, options);
    return;
  }
  const inputEl = el.querySelector("[data-editable-input]");
  if (inputEl) {
    setScalarValue(inputEl, value, options);
  }
}
function notifyEditableValueChange(el, pushEvent, canPush, value, hook, initialValue) {
  const isMountEcho = hook.fieldTouched !== true && value === initialValue;
  if (!isMountEcho) {
    hook.fieldTouched = true;
  }
  syncEditableFormValue(el, value, { markUsed: !isMountEcho });
  notifyChange({
    el,
    canPushServer: canPush(),
    pushEvent,
    payload: { id: el.id, value },
    serverEventName: getString(el, "onValueChange"),
    clientEventName: getString(el, "onValueChangeClient")
  });
}
function bindFormSubmitSync(el, hook) {
  const form = el.closest("form");
  if (!form) return () => {
  };
  const onSubmit = () => {
    if (!hook.editable?.api.editing) return;
    const inputEl = el.querySelector("[data-editable-input]");
    syncEditableFormValue(el, inputEl?.value ?? hook.committed ?? "", { markUsed: false });
  };
  form.addEventListener("submit", onSubmit, true);
  return () => form.removeEventListener("submit", onSubmit, true);
}
function zagName(el) {
  if (formValueInput(el)) return void 0;
  return getString(el, "name");
}
var EditableHook = createZagLiveHook({
  key: "editable",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const placeholder = getString(el, "placeholder");
    const activationMode = getString(el, "activationMode");
    const controlled = getBoolean(el, "controlled");
    hook.fieldTouched = false;
    const initialValue = getString(el, "value") ?? getString(el, "defaultValue") ?? "";
    hook.committed = initialValue;
    const zag = new Editable(el, {
      id: el.id,
      ids: {
        preview: `editable:${el.id}:preview`,
        input: `editable:${el.id}:input`
      },
      ...controlled ? { editingValue: "" } : {},
      disabled: getBoolean(el, "disabled"),
      name: zagName(el),
      form: formValueInput(el) ? void 0 : getString(el, "form"),
      dir: getDir(el),
      ...placeholder !== void 0 ? { placeholder } : {},
      ...activationMode !== void 0 ? { activationMode } : {},
      getValueText: () => hook.committed ?? "",
      onCommit: (details) => {
        hook.committed = details.text;
        notifyEditableValueChange(el, pushEvent, canPush, details.text, hook, initialValue);
      },
      onCancel: () => {
        notifyEditableValueChange(el, pushEvent, canPush, hook.committed ?? "", hook, initialValue);
      }
    });
    hook.editable = zag;
    hook.unbindFormSubmit = bindFormSubmitSync(el, hook);
    dom.add("corex:editable:set-value", (event) => {
      const raw = event.detail?.value;
      zag.setValue(raw === void 0 || raw === null ? "" : String(raw));
    });
    server.add("editable_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.setValue(readPayloadValue(payload));
    });
    return zag;
  },
  afterInit(hook) {
    syncEditableFormValue(hook.el, hook.committed ?? "", { markUsed: false });
  },
  update(hook, zag) {
    const el = hook.el;
    const serverValue = getString(el, "value");
    if (getBoolean(el, "controlled") && serverValue !== void 0 && serverValue !== hook.committed) {
      hook.committed = serverValue;
      syncEditableFormValue(el, serverValue, { markUsed: false });
    }
    zag.updateProps({
      id: el.id,
      ids: {
        preview: `editable:${el.id}:preview`,
        input: `editable:${el.id}:input`
      },
      disabled: getBoolean(el, "disabled"),
      name: zagName(el),
      form: formValueInput(el) ? void 0 : getString(el, "form"),
      dir: getDir(el)
    });
  },
  destroy(hook) {
    hook.unbindFormSubmit?.();
  }
});
export {
  EditableHook as Editable,
  dataDefaultValue
};
