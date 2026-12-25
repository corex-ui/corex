import { corexPart, partSelector } from "../lib/core";
import { NumberInput } from "../components/number-input";
import type { Api, Props, ValueChangeDetails } from "@zag-js/number-input";
import {
  getString,
  getBoolean,
  getNumber,
  canPushEvent,
  getDir,
  syncInputFormAssociation,
} from "../lib/util";
import {
  formatDisplayValue,
  mergeFormatOptions,
  resolveNumberInputSubmitValue,
} from "../lib/number-input-format";
import { bindProps, readUpdatedProps, numberFormat, type SpecBindings } from "../lib/prop-bindings";
import {
  notifyChange,
  emitResponse,
  idMatches,
  readPayloadId,
  parseRespondTo,
  type RespondTo,
} from "../lib/respond-to";
import { markUsed, syncFormInput, dispatchFormInputEvents } from "../lib/phoenix-form-bridge";
import { createZagLiveHook } from "../lib/zag-live-hook";

type NumberInputMachineState = {
  focused: boolean;
  invalid: boolean;
  empty: boolean;
  value: string;
  valueAsNumber: number;
};

export function machineState(api: Api): NumberInputMachineState {
  return {
    focused: api.focused,
    invalid: api.invalid,
    empty: api.empty,
    value: api.formattedValue,
    valueAsNumber: api.value ?? Number.NaN,
  };
}

type NumberInputHookState = {
  numberInput?: NumberInput;
  fieldTouched?: boolean;
  initialValue?: string;
  unbindFormSubmit?: () => void;
};

function submitValueForHost(el: HTMLElement, valueAsNumber: number, displayValue = ""): string {
  const step = getNumber(el, "step") ?? 1;
  return resolveNumberInputSubmitValue(valueAsNumber, displayValue, step);
}

export function syncNumberInputValueInput(
  el: HTMLElement,
  value: string,
  notifyForm = false,
  valueAsNumber?: number
): void {
  const valueInput = el.querySelector<HTMLInputElement>(
    partSelector(corexPart("number-input", "value-input"))
  );
  if (!valueInput) return;
  const step = getNumber(el, "step") ?? 1;
  const v = resolveNumberInputSubmitValue(valueAsNumber, value, step);
  const changed = valueInput.value !== v;
  if (changed) valueInput.value = v;
  syncInputFormAssociation(valueInput, el);
  if (notifyForm && (changed || v !== "")) {
    markUsed(valueInput);
    dispatchFormInputEvents(valueInput);
  }
}

function setZagValue(zag: NumberInput, value: number | string): void {
  const step = getNumber(zag.el, "step") ?? 1;

  if (typeof value === "number") {
    if (Number.isNaN(value)) {
      zag.api.clearValue();
      return;
    }
    zag.machine.service.send({
      type: "VALUE.SET",
      value: formatDisplayValue(value, step),
    });
    return;
  }

  const trimmed = value.trim();
  if (trimmed === "") {
    zag.api.clearValue();
    return;
  }

  zag.machine.service.send({ type: "VALUE.SET", value: trimmed });
}

/**
 * `value` is a formatted string. Number inputs also sync from the server when
 * bound to a form field.
 */
function numberBindings(): SpecBindings {
  return {
    bindings: [
      {
        prop: "value",
        attr: "value",
        defaultAttr: "defaultValue",
        kind: "string",
        formFieldSync: true,
      },
    ],
  };
}

function numberFormatters(el: HTMLElement): Record<string, (raw: string) => string> {
  return { value: numberFormat(getNumber(el, "step") ?? 1) };
}

function initialDisplayValue(el: HTMLElement): string {
  const step = getNumber(el, "step") ?? 1;
  const raw =
    (getBoolean(el, "controlled") || getBoolean(el, "formField")
      ? getString(el, "value")
      : getString(el, "defaultValue")) ?? "";
  return raw === "" ? "" : numberFormat(step)(raw);
}

function bindFormSubmitFlush(el: HTMLElement, zag: NumberInput): () => void {
  const form = el.closest("form");
  if (!form) return () => {};

  const onSubmit = () => {
    syncNumberInputValueInput(el, zag.api.formattedValue, false, zag.api.value ?? undefined);
  };

  form.addEventListener("submit", onSubmit, true);
  return () => form.removeEventListener("submit", onSubmit, true);
}

export function buildMachineProps(
  el: HTMLElement,
  pushEvent: (name: string, payload: Record<string, unknown>) => void,
  canPush: () => boolean,
  hook: NumberInputHookState
): Props {
  const step = getNumber(el, "step") ?? 1;

  return {
    id: el.id,
    ...bindProps(el, numberBindings(), { format: numberFormatters(el) }),
    min: getNumber(el, "min"),
    max: getNumber(el, "max"),
    step,
    formatOptions: mergeFormatOptions(step),
    disabled: getBoolean(el, "disabled"),
    readOnly: getBoolean(el, "readonly"),
    invalid: getBoolean(el, "invalid"),
    required: getBoolean(el, "required"),
    allowMouseWheel: getBoolean(el, "allowMouseWheel"),
    dir: getDir(el),
    onValueChange: (details: ValueChangeDetails) => {
      const next = details.formattedValue;
      const isMountEcho = hook.fieldTouched !== true && next === (hook.initialValue ?? "");
      if (!isMountEcho) {
        hook.fieldTouched = true;
      }

      syncNumberInputValueInput(el, next, !isMountEcho, details.value ?? undefined);
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: {
          id: el.id,
          value: details.formattedValue,
          valueAsNumber: details.value,
        },
        serverEventName: getString(el, "onValueChange"),
        clientEventName: getString(el, "onValueChangeClient"),
      });
    },
  } as Props;
}

function numberInputPropsForUpdate(el: HTMLElement): Partial<Props> {
  const step = getNumber(el, "step") ?? 1;

  return {
    id: el.id,
    min: getNumber(el, "min"),
    max: getNumber(el, "max"),
    step,
    formatOptions: mergeFormatOptions(step),
    disabled: getBoolean(el, "disabled"),
    readOnly: getBoolean(el, "readonly"),
    invalid: getBoolean(el, "invalid"),
    required: getBoolean(el, "required"),
    allowMouseWheel: getBoolean(el, "allowMouseWheel"),
    dir: getDir(el),
  };
}

const NumberInputHook = createZagLiveHook<NumberInputHookState, NumberInput>({
  key: "numberInput",
  controlledKeys: ["value", "defaultValue"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    hook.fieldTouched = getBoolean(el, "fieldUsed") === true;
    hook.initialValue = initialDisplayValue(el);
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);

    const zag = new NumberInput(el, buildMachineProps(el, pushEvent, canPush, hook));
    hook.unbindFormSubmit = bindFormSubmitFlush(el, zag);

    const emitState = (respondTo: RespondTo) => {
      const snapshot = machineState(zag.api);
      emitResponse({
        respondTo,
        canPushServer: canPush(),
        pushEvent,
        serverEventName: "number_input_state_response",
        serverPayload: { id: el.id, ...snapshot },
        el,
        domEventName: "number-input-state",
        domDetail: { id: el.id, ...snapshot },
      });
    };

    dom.add<CustomEvent<{ value: number | string }>>("corex:number-input:set-value", (event) => {
      const v = event.detail?.value;
      if (typeof v === "number" && !Number.isNaN(v)) setZagValue(zag, v);
      else if (typeof v === "string") setZagValue(zag, v);
    });

    dom.add<CustomEvent>("corex:number-input:clear-value", () => {
      zag.api.clearValue();
    });

    dom.add<CustomEvent>("corex:number-input:increment", () => {
      zag.api.increment();
    });

    dom.add<CustomEvent>("corex:number-input:decrement", () => {
      zag.api.decrement();
    });

    dom.add<CustomEvent>("corex:number-input:set-to-min", () => {
      zag.api.setToMin();
    });

    dom.add<CustomEvent>("corex:number-input:set-to-max", () => {
      zag.api.setToMax();
    });

    dom.add<CustomEvent>("corex:number-input:focus", () => {
      zag.api.focus();
    });

    dom.add<CustomEvent>("corex:number-input:state", (event) => {
      emitState(parseRespondTo(event.detail));
    });

    server.add("number_input_set_value", (payload: { id?: string; value: number }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof payload.value === "number" && !Number.isNaN(payload.value)) {
        setZagValue(zag, payload.value);
      }
    });

    server.add("number_input_clear_value", (payload: { id?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.clearValue();
    });

    server.add("number_input_increment", (payload: { id?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.increment();
    });

    server.add("number_input_decrement", (payload: { id?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.decrement();
    });

    server.add("number_input_set_to_min", (payload: { id?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.setToMin();
    });

    server.add("number_input_set_to_max", (payload: { id?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.setToMax();
    });

    server.add("number_input_focus", (payload: { id?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.focus();
    });

    server.add("number_input_state", (payload: { id?: string; respond_to?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitState(parseRespondTo(payload));
    });

    return zag;
  },

  afterInit(hook, zag) {
    const el = hook.el;
    const initialSubmit = submitValueForHost(
      el,
      zag.api.value ?? Number.NaN,
      zag.api.formattedValue
    );
    syncNumberInputValueInput(el, zag.api.formattedValue, false, zag.api.value ?? undefined);

    const valueInput = el.querySelector<HTMLInputElement>(
      partSelector(corexPart("number-input", "value-input"))
    );
    if (valueInput) {
      syncFormInput(valueInput, () => initialSubmit);
    }
  },

  update(hook, zag) {
    const el = hook.el;

    if (getBoolean(el, "fieldUsed")) {
      hook.fieldTouched = true;
    }

    const valuePatch = readUpdatedProps(el, numberBindings(), hook.beforeAttrs, {
      format: numberFormatters(el),
    });

    if (valuePatch.value === "") {
      zag.api.clearValue();
      zag.updateProps({
        ...numberInputPropsForUpdate(el),
        ...(valuePatch.step !== undefined ? { step: valuePatch.step } : {}),
      } as Partial<Props>);
    } else {
      zag.updateProps({
        ...numberInputPropsForUpdate(el),
        ...(valuePatch.value !== undefined ? { value: valuePatch.value } : {}),
        ...(valuePatch.step !== undefined ? { step: valuePatch.step } : {}),
      } as Partial<Props>);
    }

    syncNumberInputValueInput(el, zag.api.formattedValue, false, zag.api.value ?? undefined);

    zag.render();
  },

  destroy(hook) {
    hook.unbindFormSubmit?.();
  },
});

export { NumberInputHook as NumberInput };
