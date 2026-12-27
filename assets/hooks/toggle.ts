import { Toggle } from "../components/toggle";

import { getString, canPushEvent } from "../lib/util";
import { zagHook } from "../lib/zag-hook";
import { notifyChange } from "../lib/respond-to";

type ToggleHookState = {
  toggle?: Toggle;
};

export function pressedChangePayload(el: HTMLElement, pressed: boolean): Record<string, unknown> {
  return {
    id: el.id,
    pressed,
  };
}

const ToggleHook = zagHook<ToggleHookState, Toggle>({
  scope: "toggle",
  key: "toggle",
  component: Toggle,
  props(el, hook) {
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    return {
      onPressedChange: (details: { pressed: boolean }) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: pressedChangePayload(el, details.pressed),
          serverEventName: getString(el, "onPressedChange"),
          clientEventName: getString(el, "onPressedChangeClient"),
        });
      },
    };
  },
});

export { ToggleHook as Toggle };
