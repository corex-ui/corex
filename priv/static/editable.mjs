import {
  trackInteractOutside
} from "./chunks/chunk-JUMSO4NH.mjs";
import {
  setScalarValue
} from "./chunks/chunk-RUAALIUB.mjs";
import {
  mountStringBinding,
  readUpdatedServerString
} from "./chunks/chunk-ZGXHBDA3.mjs";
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
  ariaAttr,
  canPushEvent,
  contains,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  getBoolean,
  getDir,
  getString,
  isApple,
  isComposingEvent,
  mergeWithDefault,
  recordCursor,
  restoreCursor,
  setElementValue,
  syncInputFormAssociation
} from "./chunks/chunk-ZEER4TUN.mjs";

// ../node_modules/.pnpm/@zag-js+editable@2.0.0-next.4/node_modules/@zag-js/editable/dist/editable.anatomy.mjs
var anatomy = createAnatomy("editable").parts("root", "area", "label", "preview", "input", "editTrigger", "submitTrigger", "cancelTrigger", "control");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+editable@2.0.0-next.4/node_modules/@zag-js/editable/dist/editable.dom.mjs
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getPreviewId = (ctx) => ctx.ids?.preview ?? `${ctx.id}:preview`;
var getInputId = (ctx) => ctx.ids?.input ?? `${ctx.id}:input`;
var getSubmitTriggerId = (ctx) => ctx.ids?.submitTrigger ?? `${ctx.id}:submit`;
var getCancelTriggerId = (ctx) => ctx.ids?.cancelTrigger ?? `${ctx.id}:cancel`;
var getEditTriggerId = (ctx) => ctx.ids?.editTrigger ?? `${ctx.id}:edit`;
var getInputEl = (ctx) => ctx.query(ctx.selector(parts.input));
var getPreviewEl = (ctx) => ctx.query(ctx.selector(parts.preview));
var getSubmitTriggerEl = (ctx) => ctx.query(ctx.selector(parts.submitTrigger));
var getCancelTriggerEl = (ctx) => ctx.query(ctx.selector(parts.cancelTrigger));
var getEditTriggerEl = (ctx) => ctx.query(ctx.selector(parts.editTrigger));
var syncInputValue = (ctx, value, typed) => {
  const inputEl = getInputEl(ctx);
  if (!inputEl) return;
  const selection = typed ?? recordCursor(inputEl);
  if (inputEl.value !== value) setElementValue(inputEl, value);
  if (selection && selection.value !== value) restoreCursor(inputEl, selection);
};

// ../node_modules/.pnpm/@zag-js+editable@2.0.0-next.4/node_modules/@zag-js/editable/dist/editable.connect.mjs
var defaultTranslations = {
  input: "editable input",
  edit: "edit",
  submit: "submit",
  cancel: "cancel"
};
function connect(service, normalize) {
  const { state, context, send, prop, scope, computed } = service;
  const disabled = !!prop("disabled");
  const interactive = computed("isInteractive");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const invalid = !!prop("invalid");
  const autoResize = !!prop("autoResize");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const editing = state.matches("edit");
  const placeholderProp = prop("placeholder");
  const placeholder = typeof placeholderProp === "string" ? {
    edit: placeholderProp,
    preview: placeholderProp
  } : placeholderProp;
  const value = context.get("value");
  const empty = value.trim() === "";
  const valueText = empty ? placeholder?.preview ?? "" : value;
  function getRootState() {
    return {
      editing,
      disabled,
      readOnly,
      invalid,
      required,
      empty,
      autoResize
    };
  }
  return {
    editing,
    empty,
    value,
    valueText,
    setValue(value2) {
      send({
        type: "VALUE.SET",
        value: value2,
        src: "setValue"
      });
    },
    clearValue() {
      send({
        type: "VALUE.SET",
        value: "",
        src: "clearValue"
      });
    },
    edit() {
      if (!interactive) return;
      send({ type: "EDIT" });
    },
    cancel() {
      if (!interactive) return;
      send({ type: "CANCEL" });
    },
    submit() {
      if (!interactive) return;
      send({ type: "SUBMIT" });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-focus": dataAttr(rootState.editing),
        "data-disabled": dataAttr(rootState.disabled),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-invalid": dataAttr(rootState.invalid)
      });
    },
    getAreaProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.area.attrs(scope.id),
        dir: prop("dir"),
        style: autoResize ? { display: "inline-grid" } : void 0,
        "data-focus": dataAttr(rootState.editing),
        "data-disabled": dataAttr(rootState.disabled),
        "data-placeholder-shown": dataAttr(rootState.empty)
      });
    },
    getLabelProps() {
      const rootState = getRootState();
      return normalize.label({
        ...parts.label.attrs(scope.id),
        id: getLabelId(scope),
        dir: prop("dir"),
        htmlFor: getInputId(scope),
        "data-focus": dataAttr(rootState.editing),
        "data-invalid": dataAttr(rootState.invalid),
        "data-required": dataAttr(rootState.required),
        onClick() {
          if (editing) return;
          getPreviewEl(scope)?.focus({ preventScroll: true });
        }
      });
    },
    getInputProps() {
      const rootState = getRootState();
      return normalize.input({
        ...parts.input.attrs(scope.id),
        dir: prop("dir"),
        "aria-label": translations?.input,
        "aria-labelledby": getLabelId(scope),
        name: prop("name"),
        form: prop("form"),
        id: getInputId(scope),
        hidden: autoResize ? void 0 : !rootState.editing,
        placeholder: placeholder?.edit,
        maxLength: prop("maxLength"),
        required: prop("required"),
        disabled: rootState.disabled,
        "data-disabled": dataAttr(rootState.disabled),
        readOnly: rootState.readOnly,
        "data-readonly": dataAttr(rootState.readOnly),
        "aria-invalid": ariaAttr(rootState.invalid),
        "data-invalid": dataAttr(rootState.invalid),
        "data-autoresize": dataAttr(rootState.autoResize),
        defaultValue: value,
        size: autoResize ? 1 : void 0,
        onChange(event) {
          send({
            type: "VALUE.SET",
            src: "input.change",
            value: event.currentTarget.value,
            selection: recordCursor(event.currentTarget)
          });
        },
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isComposingEvent(event)) return;
          const exec = {
            Escape() {
              send({ type: "CANCEL" });
              event.preventDefault();
            },
            Enter(event2) {
              if (!computed("submitOnEnter")) return;
              const { localName } = event2.currentTarget;
              if (localName === "textarea") {
                if (!(isApple() ? event2.metaKey : event2.ctrlKey)) return;
                send({
                  type: "SUBMIT",
                  src: "keydown.enter"
                });
                return;
              }
              if (localName === "input" && !event2.shiftKey && !event2.metaKey) {
                send({
                  type: "SUBMIT",
                  src: "keydown.enter"
                });
                event2.preventDefault();
              }
            }
          }[event.key];
          if (exec) exec(event);
        },
        style: autoResize ? {
          gridArea: "1 / 1 / auto / auto",
          visibility: !rootState.editing ? "hidden" : void 0
        } : void 0
      });
    },
    getPreviewProps() {
      const rootState = getRootState();
      return normalize.element({
        id: getPreviewId(scope),
        ...parts.preview.attrs(scope.id),
        dir: prop("dir"),
        "data-placeholder-shown": dataAttr(rootState.empty),
        "aria-readonly": ariaAttr(rootState.readOnly),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-disabled": dataAttr(rootState.disabled),
        "aria-disabled": ariaAttr(rootState.disabled),
        "aria-invalid": ariaAttr(rootState.invalid),
        "data-invalid": dataAttr(rootState.invalid),
        "aria-label": translations?.edit,
        "data-autoresize": dataAttr(rootState.autoResize),
        children: valueText,
        hidden: autoResize ? void 0 : rootState.editing,
        tabIndex: interactive ? 0 : void 0,
        onClick() {
          if (!interactive) return;
          if (prop("activationMode") !== "click") return;
          send({
            type: "EDIT",
            src: "click"
          });
        },
        onFocus() {
          if (!interactive) return;
          if (prop("activationMode") !== "focus") return;
          send({
            type: "EDIT",
            src: "focus"
          });
        },
        onDoubleClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          if (prop("activationMode") !== "dblclick") return;
          send({
            type: "EDIT",
            src: "dblclick"
          });
        },
        style: autoResize ? {
          whiteSpace: "pre",
          gridArea: "1 / 1 / auto / auto",
          visibility: rootState.editing ? "hidden" : void 0,
          overflow: "hidden",
          textOverflow: "ellipsis"
        } : void 0
      });
    },
    getEditTriggerProps() {
      return normalize.button({
        ...parts.editTrigger.attrs(scope.id),
        id: getEditTriggerId(scope),
        dir: prop("dir"),
        "aria-label": translations?.edit,
        hidden: editing,
        type: "button",
        disabled,
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          send({
            type: "EDIT",
            src: "edit.click"
          });
        }
      });
    },
    getControlProps() {
      return normalize.element({
        ...parts.control.attrs(scope.id),
        dir: prop("dir")
      });
    },
    getSubmitTriggerProps() {
      return normalize.button({
        ...parts.submitTrigger.attrs(scope.id),
        dir: prop("dir"),
        id: getSubmitTriggerId(scope),
        "aria-label": translations?.submit,
        hidden: !editing,
        disabled,
        type: "button",
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          send({
            type: "SUBMIT",
            src: "submit.click"
          });
        }
      });
    },
    getCancelTriggerProps() {
      return normalize.button({
        ...parts.cancelTrigger.attrs(scope.id),
        dir: prop("dir"),
        "aria-label": translations?.cancel,
        id: getCancelTriggerId(scope),
        hidden: !editing,
        type: "button",
        disabled,
        onClick(event) {
          if (event.defaultPrevented) return;
          if (!interactive) return;
          send({
            type: "CANCEL",
            src: "cancel.click"
          });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+editable@2.0.0-next.4/node_modules/@zag-js/editable/dist/editable.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      activationMode: "focus",
      submitMode: "both",
      defaultValue: "",
      selectOnFocus: true,
      ...props
    };
  },
  initialState({ prop }) {
    return prop("edit") || prop("defaultEdit") ? "edit" : "preview";
  },
  entry: ["focusInputIfNeeded"],
  exit: ["cancelFrames"],
  refs() {
    return {
      focusFrame: AnimationFrame.create(),
      syncFrame: AnimationFrame.create()
    };
  },
  context: ({ bindable, prop }) => {
    return {
      value: bindable(() => ({
        defaultValue: prop("defaultValue"),
        value: prop("value"),
        onChange(value) {
          return prop("onValueChange")?.({ value });
        }
      })),
      previousValue: bindable(() => ({ defaultValue: prop("value") ?? prop("defaultValue") }))
    };
  },
  watch({ track, action, context, prop }) {
    track([() => context.get("value")], () => {
      action(["syncInputValue"]);
    });
    track([() => prop("edit")], () => {
      action(["toggleEditing"]);
    });
  },
  computed: {
    submitOnEnter({ prop }) {
      const submitMode = prop("submitMode");
      return submitMode === "both" || submitMode === "enter";
    },
    submitOnBlur({ prop }) {
      const submitMode = prop("submitMode");
      return submitMode === "both" || submitMode === "blur";
    },
    isInteractive({ prop }) {
      return !(prop("disabled") || prop("readOnly"));
    }
  },
  on: { "VALUE.SET": { actions: ["setValue", "reconcileInputValue"] } },
  states: {
    preview: {
      entry: ["blurInput"],
      on: {
        "CONTROLLED.EDIT": {
          target: "edit",
          actions: ["setPreviousValue", "focusInput"]
        },
        EDIT: [{
          guard: "isEditControlled",
          actions: ["invokeOnEdit"]
        }, {
          target: "edit",
          actions: [
            "setPreviousValue",
            "focusInput",
            "invokeOnEdit"
          ]
        }]
      }
    },
    edit: {
      effects: ["trackInteractOutside"],
      entry: ["syncInputValue"],
      on: {
        "CONTROLLED.PREVIEW": [{
          guard: "isSubmitEvent",
          target: "preview",
          actions: [
            "setPreviousValue",
            "restoreFocus",
            "invokeOnSubmit"
          ]
        }, {
          target: "preview",
          actions: [
            "revertValue",
            "restoreFocus",
            "invokeOnCancel"
          ]
        }],
        CANCEL: [{
          guard: "isEditControlled",
          actions: ["invokeOnPreview"]
        }, {
          target: "preview",
          actions: [
            "revertValue",
            "restoreFocus",
            "invokeOnCancel",
            "invokeOnPreview"
          ]
        }],
        SUBMIT: [{
          guard: "isEditControlled",
          actions: ["invokeOnPreview"]
        }, {
          target: "preview",
          actions: [
            "setPreviousValue",
            "restoreFocus",
            "invokeOnSubmit",
            "invokeOnPreview"
          ]
        }]
      }
    }
  },
  implementations: {
    guards: {
      isEditControlled: ({ prop }) => prop("edit") != void 0,
      isSubmitEvent: ({ event }) => event.previousEvent?.type === "SUBMIT"
    },
    effects: { trackInteractOutside({ send, scope, prop, computed }) {
      return trackInteractOutside(getInputEl(scope), {
        exclude(target) {
          return [getCancelTriggerEl(scope), getSubmitTriggerEl(scope)].some((el) => contains(el, target));
        },
        onFocusOutside: prop("onFocusOutside"),
        onPointerDownOutside: prop("onPointerDownOutside"),
        onInteractOutside(event) {
          prop("onInteractOutside")?.(event);
          if (event.defaultPrevented) return;
          const { focusable } = event.detail;
          send({
            type: computed("submitOnBlur") ? "SUBMIT" : "CANCEL",
            src: "interact-outside",
            focusable
          });
        }
      });
    } },
    actions: {
      restoreFocus({ event, scope, prop, refs }) {
        if (event.focusable) return;
        refs.get("focusFrame").request(() => {
          (prop("finalFocusEl")?.() ?? getEditTriggerEl(scope))?.focus({ preventScroll: true });
        });
      },
      cancelFrames({ refs }) {
        refs.get("focusFrame").cancel();
        refs.get("syncFrame").cancel();
      },
      clearValue({ context }) {
        context.set("value", "");
      },
      focusInputIfNeeded({ action, prop }) {
        if (!(prop("edit") || prop("defaultEdit"))) return;
        action(["focusInput"]);
      },
      focusInput({ scope, prop, refs }) {
        refs.get("focusFrame").request(() => {
          const inputEl = getInputEl(scope);
          if (!inputEl) return;
          if (prop("selectOnFocus")) inputEl.select();
          else inputEl.focus({ preventScroll: true });
        });
      },
      invokeOnCancel({ prop, context }) {
        const prev = context.get("previousValue");
        prop("onValueRevert")?.({ value: prev });
      },
      invokeOnSubmit({ prop, context }) {
        const value = context.get("value");
        prop("onValueCommit")?.({ value });
      },
      invokeOnEdit({ prop }) {
        prop("onEditChange")?.({ edit: true });
      },
      invokeOnPreview({ prop }) {
        prop("onEditChange")?.({ edit: false });
      },
      toggleEditing({ prop, send, event }) {
        send({
          type: prop("edit") ? "CONTROLLED.EDIT" : "CONTROLLED.PREVIEW",
          previousEvent: event
        });
      },
      syncInputValue({ context, scope }) {
        syncInputValue(scope, context.get("value"));
      },
      reconcileInputValue({ context, scope, refs, event }) {
        refs.get("syncFrame").request(() => syncInputValue(scope, context.get("value"), event.selection));
      },
      setValue({ context, prop, event }) {
        const max = prop("maxLength");
        const value = max != null ? event.value.slice(0, max) : event.value;
        context.set("value", value);
      },
      setPreviousValue({ context }) {
        context.set("previousValue", context.get("value"));
      },
      revertValue({ context }) {
        context.set("value", context.get("previousValue"));
      },
      blurInput({ scope }) {
        getInputEl(scope)?.blur();
      }
    }
  }
});

// components/editable.ts
var parts2 = anatomy.build();
var Editable = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const controlEl = this.queryPart(parts2.control);
    if (controlEl) {
      this.spreadProps(controlEl, this.api.getControlProps());
      if (this.el.hasAttribute("data-readonly")) {
        controlEl.setAttribute("data-readonly", "");
      } else {
        controlEl.removeAttribute("data-readonly");
      }
    }
    const areaEl = this.queryPart(parts2.area);
    if (areaEl) this.spreadProps(areaEl, this.api.getAreaProps());
    const labelEl = this.queryPart(parts2.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());
    const formValueEl = this.el.querySelector(`#${this.el.id}-value`);
    if (formValueEl) {
      formValueEl.value = this.api.value;
      syncInputFormAssociation(formValueEl, this.el);
    }
    const inputEl = this.queryPart(parts2.input);
    if (inputEl) this.spreadProps(inputEl, this.api.getInputProps());
    const previewEl = this.queryPart(parts2.preview);
    if (previewEl) this.spreadProps(previewEl, this.api.getPreviewProps());
    const editTriggerEl = this.queryPart(parts2.editTrigger);
    if (editTriggerEl) this.spreadProps(editTriggerEl, this.api.getEditTriggerProps());
    const submitTriggerEl = this.queryPart(parts2.submitTrigger);
    if (submitTriggerEl) this.spreadProps(submitTriggerEl, this.api.getSubmitTriggerProps());
    const cancelTriggerEl = this.queryPart(parts2.cancelTrigger);
    if (cancelTriggerEl) this.spreadProps(cancelTriggerEl, this.api.getCancelTriggerProps());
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
  syncEditableFormValue(el, value, {
    markUsed: !isMountEcho
  });
  notifyChange({
    el,
    canPushServer: canPush(),
    pushEvent,
    payload: {
      id: el.id,
      value
    },
    serverEventName: getString(el, "onValueChange"),
    clientEventName: getString(el, "onValueChangeClient")
  });
}
function bindFormSubmitSync(el, zag) {
  const form = el.closest("form");
  if (!form) return () => {
  };
  const onSubmit = () => {
    if (!zag.api.editing) return;
    const inputEl = el.querySelector(
      "[data-editable-input]"
    );
    syncEditableFormValue(el, inputEl?.value ?? zag.api.value, { markUsed: false });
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
    const selectOnFocus = getBoolean(el, "selectOnFocus");
    hook.fieldTouched = false;
    const valueBinding = mountStringBinding(el, "value", "defaultValue");
    const initialValue = "value" in valueBinding ? valueBinding.value ?? "" : valueBinding.defaultValue ?? "";
    const zag = new Editable(el, {
      id: el.id,
      ..."value" in valueBinding ? { value: valueBinding.value ?? "" } : { defaultValue: valueBinding.defaultValue ?? "" },
      disabled: getBoolean(el, "disabled"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      invalid: getBoolean(el, "invalid"),
      name: zagName(el),
      form: formValueInput(el) ? void 0 : getString(el, "form"),
      dir: getDir(el),
      ...placeholder !== void 0 ? { placeholder } : {},
      ...activationMode !== void 0 ? { activationMode } : {},
      ...selectOnFocus !== void 0 ? { selectOnFocus } : {},
      defaultEdit: getBoolean(el, "defaultEdit"),
      onValueChange: (details) => {
        notifyEditableValueChange(el, pushEvent, canPush, details.value, hook, initialValue);
      },
      onValueCommit: (details) => {
        notifyEditableValueChange(el, pushEvent, canPush, details.value, hook, initialValue);
      }
    });
    hook.unbindFormSubmit = bindFormSubmitSync(el, zag);
    dom.add("corex:editable:set-value", (event) => {
      const raw = event.detail?.value;
      zag.api.setValue(raw === void 0 || raw === null ? "" : String(raw));
    });
    server.add("editable_set_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.setValue(readPayloadValue(payload));
    });
    return zag;
  },
  afterInit(hook, zag) {
    syncEditableFormValue(hook.el, zag.api.value, { markUsed: false });
  },
  update(hook, zag) {
    const el = hook.el;
    const valuePatch = readUpdatedServerString(el, hook.beforeAttrs);
    zag.updateProps({
      id: el.id,
      disabled: getBoolean(el, "disabled"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      invalid: getBoolean(el, "invalid"),
      name: zagName(el),
      form: formValueInput(el) ? void 0 : getString(el, "form"),
      dir: getDir(el),
      ...valuePatch.value !== void 0 ? { value: valuePatch.value ?? "" } : {}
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
