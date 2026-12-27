import { Marquee } from "../components/marquee";
import type { Props } from "@zag-js/marquee";
import { getBoolean, getNumber, getString, canPushEvent } from "../lib/util";
import { idMatches, readPayloadId } from "../lib/respond-to";
import { zagHook } from "../lib/zag-hook";
import { specBind } from "../lib/prop-bindings";
import { SPEC_BINDINGS } from "../lib/spec-bindings.generated";

type MarqueeHookState = {
  marquee?: Marquee;
};

export function readMarqueeProps(el: HTMLElement) {
  return {
    id: el.id,
    ...specBind("marquee", el, SPEC_BINDINGS["marquee"]),
    translations: { root: getString(el, "ariaLabel") },
    duration: getNumber(el, "duration"),
    side: getString<"start" | "end" | "top" | "bottom">(el, "side"),
    speed: getNumber(el, "speed"),
    spacing: getString(el, "spacing"),
    autoFill: getBoolean(el, "autoFill"),
    pauseOnInteraction: getBoolean(el, "pauseOnInteraction"),
    defaultPlaying: !getBoolean(el, "defaultPaused"),
    delay: getNumber(el, "delay"),
    loopCount: getNumber(el, "loopCount"),
    reverse: getBoolean(el, "reverse"),
  };
}

const MarqueeHook = zagHook<MarqueeHookState, Marquee>({
  key: "marquee",
  scope: "marquee",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);

    const zag = new Marquee(el, {
      ...readMarqueeProps(el),
      onPlayingChange: (details: { playing: boolean }) => {
        const paused = !details.playing;
        const eventName = getString(el, "onPauseChange");
        if (eventName && canPushEvent(hook.liveSocket)) {
          pushEvent(eventName, { id: el.id, paused });
        }
        const clientEventName = getString(el, "onPauseChangeClient");
        if (clientEventName) {
          el.dispatchEvent(
            new CustomEvent(clientEventName, {
              bubbles: true,
              detail: { id: el.id, paused },
            })
          );
        }
      },
      onLoopComplete: () => {
        const eventName = getString(el, "onLoopComplete");
        if (eventName && canPushEvent(hook.liveSocket)) {
          pushEvent(eventName, { id: el.id });
        }
        const clientEventName = getString(el, "onLoopCompleteClient");
        if (clientEventName) {
          el.dispatchEvent(
            new CustomEvent(clientEventName, { bubbles: true, detail: { id: el.id } })
          );
        }
      },
      onComplete: () => {
        const eventName = getString(el, "onComplete");
        if (eventName && canPushEvent(hook.liveSocket)) {
          pushEvent(eventName, { id: el.id });
        }
        const clientEventName = getString(el, "onCompleteClient");
        if (clientEventName) {
          el.dispatchEvent(
            new CustomEvent(clientEventName, { bubbles: true, detail: { id: el.id } })
          );
        }
      },
    } as Props);

    zag.buildDom();

    dom.add("corex:marquee:pause", () => zag.api.pause());
    dom.add("corex:marquee:resume", () => zag.api.play());
    dom.add("corex:marquee:toggle-pause", () => zag.api.togglePlaying());

    server.add("corex:marquee:pause", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.pause();
    });

    server.add("corex:marquee:resume", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.play();
    });

    server.add("corex:marquee:toggle-pause", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.togglePlaying();
    });

    return zag;
  },

  update(hook, zag) {
    zag.updateProps(readMarqueeProps(hook.el) as Partial<Props>);
  },
});

export { MarqueeHook as Marquee };
