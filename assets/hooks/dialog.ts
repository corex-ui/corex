import type { HookInterface } from "phoenix_live_view/assets/js/types/view_hook";
import { Dialog, dialogInitialAriaLabel } from "../components/dialog";
import type { OpenChangeDetails } from "@zag-js/dialog";

import { getString, getBoolean, getDir, canPushEvent } from "../lib/util";
import { bindProps, isAttrPresent, requireBindings } from "../lib/prop-bindings";
import { SPEC_BINDINGS } from "../lib/spec-bindings.generated";

const OPEN_BINDINGS = requireBindings(SPEC_BINDINGS.dialog, "dialog");
import { idMatches, notifyChange, readPayloadId } from "../lib/respond-to";
import { resolveFocusElement } from "../lib/focus";
import { type DialogOpenChangedDetail } from "../lib/event-details";
import { zagHook } from "../lib/zag-hook";

type DialogHookState = {
  dialog?: Dialog;
  lastOpen?: boolean;
  previousOpen?: boolean;
};

export function readDialogLayoutProps(el: HTMLElement) {
  const role = getString(el, "role", ["dialog", "alertdialog"] as const) ?? "dialog";
  const initialFocusId = getString(el, "initialFocus");
  const finalFocusId = getString(el, "finalFocus");

  return {
    id: el.id,
    role,
    modal: getBoolean(el, "modal"),
    closeOnInteractOutside: getBoolean(el, "closeOnInteractOutside"),
    closeOnEscape: getBoolean(el, "closeOnEscapeKeyDown"),
    preventScroll: getBoolean(el, "preventScroll"),
    restoreFocus: getBoolean(el, "restoreFocus"),
    dir: getDir(el),
    initialFocusEl: initialFocusId ? () => resolveFocusElement(el, initialFocusId) : undefined,
    finalFocusEl: finalFocusId ? () => resolveFocusElement(el, finalFocusId) : undefined,
  };
}

const DialogHook = zagHook<DialogHookState, Dialog>({
  key: "dialog",
  scope: "dialog",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const self = hook as object & HookInterface<HTMLElement> & DialogHookState;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);

    self.lastOpen = isAttrPresent(el, "open")
      ? getBoolean(el, "open")
      : getBoolean(el, "defaultOpen");

    const dialog = new Dialog(el, {
      ...readDialogLayoutProps(el),
      ...bindProps(el, OPEN_BINDINGS),
      "aria-label": dialogInitialAriaLabel(el),

      onOpenChange: (details: OpenChangeDetails) => {
        const controlled = isAttrPresent(el, "open");
        const previousOpen = controlled ? getBoolean(el, "open") : (self.lastOpen ?? false);

        if (!controlled) {
          self.lastOpen = details.open;
        }

        const payload: DialogOpenChangedDetail = {
          id: el.id,
          open: details.open,
          previousOpen,
        };

        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: payload as unknown as Record<string, unknown>,
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient"),
        });
      },
    });

    dom.add<CustomEvent<{ open: boolean }>>("corex:dialog:set-open", (event) => {
      const { open } = event.detail;
      dialog.api.setOpen(open);
    });

    server.add("corex:dialog:set-open", (payload: unknown) => {
      if (!payload || typeof payload !== "object") return;
      const o = payload as { open?: boolean };
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (typeof o.open === "boolean") dialog.api.setOpen(o.open);
    });

    return dialog;
  },

  update(hook, dialog) {
    const { el } = hook;
    const layout = readDialogLayoutProps(el);

    if (!isAttrPresent(el, "open")) {
      dialog.updateProps(layout);
      return;
    }

    dialog.updateProps({ ...layout, open: getBoolean(el, "open") ?? false });
  },
});

export { DialogHook as Dialog };
