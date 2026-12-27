import { corexPart, partSelector } from "../lib/core";
import { Checkbox } from "../components/checkbox";
import type { CheckedChangeDetails } from "@zag-js/checkbox";
import { getString, canPushEvent } from "../lib/util";
import { syncCheckedHiddenInput } from "../lib/form/scalar";
import { zagHook } from "../lib/zag-hook";
import { checkedChangePayload, notifyChange } from "../lib/respond-to";

type CheckboxHookState = {
  checkbox?: Checkbox;
};

export { checkedChangePayload };

const CheckboxHook = zagHook<CheckboxHookState, Checkbox>({
  scope: "checkbox",
  key: "checkbox",
  component: Checkbox,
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
          partSelector(corexPart("checkbox", "hidden-input"))
        );
        if (input) {
          syncCheckedHiddenInput(input, details.checked === true, { markUsed: false });
        }
      },
    };
  },
});

export { CheckboxHook as Checkbox };
