import type { HookInterface } from "phoenix_live_view/assets/js/types/view_hook";
import { Accordion } from "../components/accordion";
import type { ValueChangeDetails, FocusChangeDetails, Props, ItemProps } from "@zag-js/accordion";
import type { Orientation } from "@zag-js/types";

import { getString, getBoolean, getDir, canPushEvent } from "../lib/util";
import {
  bindProps,
  parseDatasetValueList,
  readUpdatedProps,
  requireBindings,
} from "../lib/prop-bindings";
import { SPEC_BINDINGS } from "../lib/spec-bindings.generated";

const BINDINGS = requireBindings(SPEC_BINDINGS["accordion"], "accordion");
import {
  parseRespondTo,
  createValueEmitter,
  emitResponse,
  idMatches,
  readPayloadId,
  notifyChange,
  type RespondTo,
} from "../lib/respond-to";
import { type AccordionChangedDetail, diffStringValues } from "../lib/event-details";
import { zagHook } from "../lib/zag-hook";

type AccordionHookState = {
  accordion?: Accordion;
  lastValue?: string[];
};

export function readAccordionLayoutProps(el: HTMLElement) {
  return {
    id: el.id,
    collapsible: getBoolean(el, "collapsible"),
    multiple: getBoolean(el, "multiple"),
    orientation: getString<Orientation>(el, "orientation"),
    dir: getDir(el),
  };
}

const AccordionHook = zagHook<AccordionHookState, Accordion>({
  key: "accordion",
  scope: "accordion",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const self = hook as object & HookInterface<HTMLElement> & AccordionHookState;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);

    self.lastValue = parseDatasetValueList(el.dataset.value ?? el.dataset.defaultValue);

    const accordion = new Accordion(el, {
      id: el.id,
      ...bindProps(el, BINDINGS),
      collapsible: getBoolean(el, "collapsible"),
      multiple: getBoolean(el, "multiple"),
      orientation: getString<Orientation>(el, "orientation"),
      dir: getDir(el),
      onValueChange: (details: ValueChangeDetails) => {
        const next = details.value ?? [];
        const previousValue = self.lastValue ?? [];
        const { added, removed } = diffStringValues(next, previousValue);
        self.lastValue = next;

        const payload: AccordionChangedDetail = {
          id: el.id,
          value: next,
          previousValue,
          added,
          removed,
        };

        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: payload as unknown as Record<string, unknown>,
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient"),
        });
      },

      onFocusChange: (details: FocusChangeDetails) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: { id: el.id, value: details.value ?? null } as Record<string, unknown>,
          serverEventName: getString(el, "onFocusChange"),
          clientEventName: getString(el, "onFocusChangeClient"),
        });
      },
    } as Props);

    const hookApi = { el, pushEvent, canPushServer: canPush };

    const emitValue = createValueEmitter(hookApi, {
      getValue: () => accordion.api.value,
      serverEventName: "corex:accordion:value-response",
      domEventName: "corex:accordion:value",
    });

    const emitFocusedValue = createValueEmitter(hookApi, {
      getValue: () => accordion.api.focusedValue,
      serverEventName: "corex:accordion:focused-response",
      domEventName: "corex:accordion:focused",
    });

    const emitItemState = (itemValue: string, disabled: boolean, respondTo: RespondTo) => {
      const props: ItemProps = { value: itemValue, disabled };
      const state = accordion.api.getItemState(props);
      emitResponse({
        respondTo,
        canPushServer: canPush(),
        pushEvent,
        serverEventName: "corex:accordion:item-state-response",
        serverPayload: {
          id: el.id,
          value: itemValue,
          state: {
            expanded: state.expanded,
            focused: state.focused,
            disabled: state.disabled,
          },
        } as Record<string, unknown>,
        el,
        domEventName: "corex:accordion:item-state",
        domDetail: { id: el.id, value: itemValue, state } as Record<string, unknown>,
      });
    };

    dom.add<CustomEvent<{ value: string[] }>>("corex:accordion:set-value", (event) => {
      accordion.api.setValue(event.detail.value);
    });

    dom.add<CustomEvent>("corex:accordion:value", (event) => {
      emitValue(parseRespondTo(event.detail));
    });

    dom.add<CustomEvent>("corex:accordion:focused", (event) => {
      emitFocusedValue(parseRespondTo(event.detail));
    });

    dom.add<CustomEvent<{ value?: string; disabled?: boolean }>>(
      "corex:accordion:item-state",
      (event) => {
        const d = event.detail;
        const v = d?.value;
        if (typeof v !== "string" || v === "") return;
        emitItemState(v, d?.disabled === true, parseRespondTo(d));
      }
    );

    server.add("corex:accordion:set-value", (payload: { id?: string; value: string[] }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      accordion.api.setValue(payload.value);
    });

    server.add("corex:accordion:value", (payload: { id?: string; respond_to?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitValue(parseRespondTo(payload));
    });

    server.add("corex:accordion:focused", (payload: { id?: string; respond_to?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitFocusedValue(parseRespondTo(payload));
    });

    server.add(
      "corex:accordion:item-state",
      (payload: { id?: string; value?: string; disabled?: boolean; respond_to?: string }) => {
        if (!idMatches(el.id, readPayloadId(payload))) return;
        if (typeof payload?.value !== "string" || payload.value === "") return;
        emitItemState(payload.value, payload.disabled === true, parseRespondTo(payload));
      }
    );

    return accordion;
  },

  afterInit(_hook, accordion) {
    accordion.updateProps(readAccordionLayoutProps(accordion.el) as Props);
  },

  update(hook, accordion) {
    const { el } = hook;
    const layout = readAccordionLayoutProps(el);
    const valuePatch = readUpdatedProps(el, BINDINGS, hook.beforeAttrs);

    if ("value" in valuePatch) {
      hook.lastValue =
        Array.isArray(valuePatch.value) && valuePatch.value.every((v) => typeof v === "string")
          ? valuePatch.value
          : [];
    }

    const propsApplied = accordion.updateProps({
      ...layout,
      ...valuePatch,
    } as Props);

    if (!propsApplied) {
      accordion.render();
    }
  },
});

export { AccordionHook as Accordion };
