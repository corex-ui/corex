import type { HookInterface } from "phoenix_live_view/assets/js/types/view_hook";
import { Tooltip } from "../components/tooltip";
import type {
  OpenChangeDetails,
  Props as TooltipProps,
  TriggerValueChangeDetails,
} from "@zag-js/tooltip";

import { getString, getBoolean, getNumber, canPushEvent } from "../lib/util";
import { readPositioningOptions } from "../lib/positioning";
import { zagHook } from "../lib/zag-hook";

type TooltipHookState = {
  tooltip?: Tooltip;
};

function createTooltipCallbacks(
  el: HTMLElement,
  pushEvent: HookInterface<HTMLElement>["pushEvent"],
  liveSocket: HookInterface<HTMLElement>["liveSocket"]
): Pick<TooltipProps, "onOpenChange" | "onTriggerValueChange"> {
  const onTriggerValueChange = (details: TriggerValueChangeDetails) => {
    const eventName = getString(el, "onTriggerValueChange");
    if (eventName && canPushEvent(liveSocket)) {
      pushEvent(eventName, {
        id: el.id,
        value: details.value ?? "",
      });
    }
  };

  const onOpenChange = (details: OpenChangeDetails) => {
    const eventName = getString(el, "onOpenChange");
    if (eventName && canPushEvent(liveSocket)) {
      pushEvent(eventName, {
        id: el.id,
        open: details.open,
      });
    }

    const eventNameClient = getString(el, "onOpenChangeClient");
    if (eventNameClient) {
      el.dispatchEvent(
        new CustomEvent(eventNameClient, {
          bubbles: true,
          detail: {
            id: el.id,
            open: details.open,
          },
        })
      );
    }
  };

  return { onOpenChange, onTriggerValueChange };
}

export function getCloseDelay(el: HTMLElement): number | undefined {
  const interactive = getBoolean(el, "interactive");
  const raw = getNumber(el, "closeDelay");
  if (interactive && (raw === undefined || raw === 0)) return 400;
  return raw;
}

const TooltipHook = zagHook<TooltipHookState, Tooltip>({
  scope: "tooltip",
  key: "tooltip",
  component: Tooltip,
  props(el, hook) {
    return {
      closeDelay: getCloseDelay(el),
      positioning: readPositioningOptions(el),
      ...createTooltipCallbacks(el, hook.pushEvent.bind(hook), hook.liveSocket),
    };
  },
});

export { TooltipHook as Tooltip };
