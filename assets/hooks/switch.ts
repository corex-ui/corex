import { corexPart, partSelector } from "../lib/core";
import { Switch } from "../components/switch";
import type { CheckedChangeDetails } from "@zag-js/switch";

import { getString, canPushEvent } from "../lib/util";
import { zagHook } from "../lib/zag-hook";
import { syncCheckedHiddenInput } from "../lib/form/scalar";
import { checkedChangePayload, notifyChange } from "../lib/respond-to";

type SwitchHookState = {
  switchComponent?: Switch;
};

export { checkedChangePayload };

const SwitchHook = zagHook<SwitchHookState, Switch>({
  scope: "switch",
  key: "switchComponent",
  component: Switch,
  props(el, hook) {
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    return {
      onCheckedChange: (details: CheckedChangeDetails) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: checkedChangePayload(el, details),
          serverEventName: getString(el, "onCheckedChange"),
          clientEventName: getString(el, "onCheckedChangeClient"),
        });

        const input = el.querySelector<HTMLInputElement>(
          partSelector(corexPart("switch", "hidden-input"))
        );
        if (input) {
          syncCheckedHiddenInput(input, details.checked === true, { markUsed: false });
        }
      },
    };
  },
});

export { SwitchHook as Switch };
