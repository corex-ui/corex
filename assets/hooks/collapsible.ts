import { Collapsible } from "../components/collapsible";
import type { OpenChangeDetails } from "@zag-js/collapsible";

import { getString, canPushEvent } from "../lib/util";
import { zagHook } from "../lib/zag-hook";
import { notifyChange } from "../lib/respond-to";

type CollapsibleHookState = {
  collapsible?: Collapsible;
};

export function openChangePayload(
  el: HTMLElement,
  details: OpenChangeDetails
): Record<string, unknown> {
  return {
    id: el.id,
    open: details.open,
  };
}

const CollapsibleHook = zagHook<CollapsibleHookState, Collapsible>({
  scope: "collapsible",
  key: "collapsible",
  component: Collapsible,
  props(el, hook) {
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    return {
      onOpenChange: (details: OpenChangeDetails) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: openChangePayload(el, details),
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient"),
        });
      },
    };
  },
});

export { CollapsibleHook as Collapsible };
