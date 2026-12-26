import { Editable } from "../components/editable";
import type { Props } from "@zag-js/editable";
import { getString, getBoolean, getDir, canPushEvent } from "../lib/util";
import { idMatches, notifyChange, readPayloadId, readPayloadValue } from "../lib/respond-to";
import { setScalarValue, type NotifyPhoenixFormChangeOptions } from "../lib/phoenix-form-bridge";
import { createZagLiveHook } from "../lib/zag-live-hook";

type EditableHookState = {
  editable?: Editable;
  fieldTouched?: boolean;
  unbindFormSubmit?: () => void;
  /** Last committed text; v2 has no `value` on the api. */
  committed?: string;
};

export function dataDefaultValue(el: HTMLElement): string {
  return getString(el, "defaultValue") ?? "";
}

function formValueInput(el: HTMLElement): HTMLInputElement | null {
  return el.querySelector<HTMLInputElement>(`#${el.id}-value`);
}

function syncEditableFormValue(
  el: HTMLElement,
  value: string,
  options: NotifyPhoenixFormChangeOptions = {}
): void {
  const hidden = formValueInput(el);
  if (hidden) {
    setScalarValue(hidden, value, options);
    return;
  }

  const inputEl = el.querySelector("[data-editable-input]") as {
    value: string;
    dispatchEvent: (e: Event) => boolean;
  } | null;
  if (inputEl) {
    setScalarValue(inputEl as HTMLInputElement, value, options);
  }
}

function notifyEditableValueChange(
  el: HTMLElement,
  pushEvent: (name: string, payload: Record<string, unknown>) => void,
  canPush: () => boolean,
  value: string,
  hook: EditableHookState,
  initialValue: string
): void {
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
    clientEventName: getString(el, "onValueChangeClient"),
  });
}

function bindFormSubmitSync(el: HTMLElement, hook: EditableHookState): () => void {
  const form = el.closest("form");
  if (!form) return () => {};

  const onSubmit = () => {
    if (!hook.editable?.api.editing) return;
    const inputEl = el.querySelector("[data-editable-input]") as HTMLInputElement | null;
    syncEditableFormValue(el, inputEl?.value ?? hook.committed ?? "", { markUsed: false });
  };

  form.addEventListener("submit", onSubmit, true);
  return () => form.removeEventListener("submit", onSubmit, true);
}

function zagName(el: HTMLElement): string | undefined {
  if (formValueInput(el)) return undefined;
  return getString(el, "name");
}

/**
 * The v1 API accepted `value` / `defaultValue` and reported every change.
 * The v2 machine tracks `editingValue` (which item is open) and `inputValue`
 * (the text being typed), and reports on commit and cancel. Corex maps the
 * committed text onto the v1 `value` contract so forms and `on_value_change`
 * keep working.
 */
const EditableHook = createZagLiveHook<EditableHookState, Editable>({
  key: "editable",
  controlledKeys: ["value"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const placeholder = getString(el, "placeholder");
    const activationMode = getString(el, "activationMode") as
      "click" | "dblclick" | "manual" | undefined;
    const controlled = getBoolean(el, "controlled");

    hook.fieldTouched = false;

    const initialValue = getString(el, "value") ?? getString(el, "defaultValue") ?? "";
    hook.committed = initialValue;

    const zag = new Editable(el, {
      id: el.id,
      ids: {
        preview: `editable:${el.id}:preview`,
        input: `editable:${el.id}:input`,
      },
      ...(controlled ? { editingValue: "" } : {}),
      disabled: getBoolean(el, "disabled"),
      name: zagName(el),
      form: formValueInput(el) ? undefined : getString(el, "form"),
      dir: getDir(el),
      ...(placeholder !== undefined ? { placeholder } : {}),
      ...(activationMode !== undefined ? { activationMode } : {}),
      getValueText: () => hook.committed ?? "",
      onCommit: (details: { value: string; text: string }) => {
        hook.committed = details.text;
        notifyEditableValueChange(el, pushEvent, canPush, details.text, hook, initialValue);
      },
      onCancel: () => {
        notifyEditableValueChange(el, pushEvent, canPush, hook.committed ?? "", hook, initialValue);
      },
    } as Props);

    hook.editable = zag;
    hook.unbindFormSubmit = bindFormSubmitSync(el, hook);

    dom.add<CustomEvent<{ value?: string }>>("corex:editable:set-value", (event) => {
      const raw = event.detail?.value;
      zag.setValue(raw === undefined || raw === null ? "" : String(raw));
    });

    server.add("editable_set_value", (payload: unknown) => {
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

    // Controlled: the server owns the committed text.
    if (
      getBoolean(el, "controlled") &&
      serverValue !== undefined &&
      serverValue !== hook.committed
    ) {
      hook.committed = serverValue;
      syncEditableFormValue(el, serverValue, { markUsed: false });
    }

    zag.updateProps({
      id: el.id,
      ids: {
        preview: `editable:${el.id}:preview`,
        input: `editable:${el.id}:input`,
      },
      disabled: getBoolean(el, "disabled"),
      name: zagName(el),
      form: formValueInput(el) ? undefined : getString(el, "form"),
      dir: getDir(el),
    } as Partial<Props>);
  },

  destroy(hook) {
    hook.unbindFormSubmit?.();
  },
});

export { EditableHook as Editable };
