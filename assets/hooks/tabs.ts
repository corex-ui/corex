import { Tabs } from "../components/tabs";
import type { ValueChangeDetails, FocusChangeDetails } from "@zag-js/tabs";
import type { Orientation } from "@zag-js/types";

import { getString, getDir, canPushEvent } from "../lib/util";
import { notifyChange } from "../lib/respond-to";
import { zagHook } from "../lib/zag-hook";

export function tabsValueChangePayload(
  el: HTMLElement,
  details: ValueChangeDetails
): Record<string, unknown> {
  return { id: el.id, value: details.value ?? null };
}

export function tabsFocusChangePayload(
  el: HTMLElement,
  details: FocusChangeDetails
): Record<string, unknown> {
  return { id: el.id, value: details.focusedValue ?? null };
}

export function readTabsLayoutProps(el: HTMLElement) {
  return {
    orientation: getString<Orientation>(el, "orientation"),
    dir: getDir(el),
  };
}

type TabsHookState = {
  tabs?: Tabs;
};

const TabsHook = zagHook<TabsHookState, Tabs>({
  scope: "tabs",
  key: "tabs",
  component: Tabs,
  props(el, hook) {
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    return {
      ...readTabsLayoutProps(el),
      onValueChange: (details: ValueChangeDetails) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: tabsValueChangePayload(el, details),
          serverEventName: getString(el, "onValueChange"),
          clientEventName: getString(el, "onValueChangeClient"),
        });
      },
      onFocusChange: (details: FocusChangeDetails) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: tabsFocusChangePayload(el, details),
          serverEventName: getString(el, "onFocusChange"),
          clientEventName: getString(el, "onFocusChangeClient"),
        });
      },
    };
  },
});

export { TabsHook as Tabs };
