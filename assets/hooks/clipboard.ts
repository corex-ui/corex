import { Clipboard } from "../components/clipboard";

import { getString, canPushEvent } from "../lib/util";
import { notifyChange } from "../lib/respond-to";
import { zagHook } from "../lib/zag-hook";

export function copyPayload(el: HTMLElement, value: string | undefined): Record<string, unknown> {
  return { id: el.id, value };
}

type ClipboardHookState = {
  clipboard?: Clipboard;
};

const ClipboardHook = zagHook<ClipboardHookState, Clipboard>({
  scope: "clipboard",
  key: "clipboard",
  component: Clipboard,
  props(el, hook) {
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    return {
      onStatusChange: (details: { copied?: boolean }) => {
        if (details?.copied !== true) return;
        const value = hook.clipboard?.api.value ?? getString(el, "defaultValue");

        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: copyPayload(el, value as string | undefined),
          serverEventName: getString(el, "onCopy"),
          clientEventName: getString(el, "onCopyClient"),
        });
      },
    };
  },
});

export { ClipboardHook as Clipboard };
