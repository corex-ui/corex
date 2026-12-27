import { Avatar } from "../components/avatar";
import { anatomy, type Props, type StatusChangeDetails } from "@zag-js/avatar";
import { partSelector } from "../lib/core";

const avatarParts = anatomy.build();

function setAvatarSrc(root: HTMLElement, src: string): void {
  const image = root.querySelector<HTMLImageElement>(partSelector(avatarParts.image));
  if (!image) return;
  if (src === "") image.removeAttribute("src");
  else image.src = src;
}
import { getString, canPushEvent } from "../lib/util";
import type { Direction } from "@zag-js/types";
import { zagHook } from "../lib/zag-hook";
import {
  parseRespondTo,
  idMatches,
  readPayloadId,
  notifyChange,
  createValueEmitter,
} from "../lib/respond-to";
import { specBind } from "../lib/prop-bindings";
import { SPEC_BINDINGS } from "../lib/spec-bindings.generated";

type AvatarHookState = {
  avatar?: Avatar;
  lastSrc?: string;
};

export function statusPayload(
  el: HTMLElement,
  details: StatusChangeDetails
): Record<string, unknown> {
  return { id: el.id, status: details.status };
}

const AvatarHook = zagHook<AvatarHookState, Avatar>({
  key: "avatar",
  scope: "avatar",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const initialSrc = getString(el, "src");

    const zag = new Avatar(el, {
      id: el.id,
      ...specBind("avatar", el, SPEC_BINDINGS["avatar"]),
      dir: getString<Direction>(el, "dir"),
      onStatusChange: (details: StatusChangeDetails) => {
        const flat = statusPayload(el, details);
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: flat,
          serverEventName: getString(el, "onStatusChange"),
          clientEventName: getString(el, "onStatusChangeClient"),
        });
      },
    } as Props);
    hook.lastSrc = initialSrc;

    const emitLoaded = createValueEmitter(
      { el, pushEvent, canPushServer: canPush },
      {
        getPayload: () => ({ id: el.id, loaded: zag.api.loaded }),
        serverEventName: "corex:avatar:loaded-response",
        domEventName: "corex:avatar:loaded",
      }
    );

    dom.add<CustomEvent<{ src: string }>>("corex:avatar:set-src", (event) => {
      const next = event.detail?.src;
      if (typeof next !== "string") return;
      setAvatarSrc(el, next);
      hook.lastSrc = next;
      el.dataset.src = next;
    });

    dom.add<CustomEvent>("corex:avatar:loaded", (event) => {
      emitLoaded(parseRespondTo(event.detail));
    });

    server.add("corex:avatar:set-src", (payload: { id?: string; src: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      setAvatarSrc(el, payload.src);
      hook.lastSrc = payload.src;
      el.dataset.src = payload.src;
    });

    server.add("corex:avatar:loaded", (payload: { id?: string; respond_to?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitLoaded(parseRespondTo(payload));
    });

    return zag;
  },

  update(hook, zag) {
    const src = getString(hook.el, "src");
    const dir = getString<Direction>(hook.el, "dir");
    zag.updateProps({
      ...(dir !== undefined ? { dir } : {}),
    } as Partial<Props>);

    if (src !== undefined && src !== hook.lastSrc) {
      setAvatarSrc(hook.el, src);
      hook.lastSrc = src;
    }
    if (src === undefined && hook.lastSrc !== undefined) {
      setAvatarSrc(hook.el, "");
      hook.lastSrc = undefined;
    }
  },
});

export { AvatarHook as Avatar };
