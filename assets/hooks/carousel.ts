import { Carousel } from "../components/carousel";
import type { Props, PageChangeDetails } from "@zag-js/carousel";
import { getString, getBoolean, getNumber, canPushEvent } from "../lib/util";
import { idMatches, notifyChange, readPayloadId } from "../lib/respond-to";
import { zagHook } from "../lib/zag-hook";
import { specBind } from "../lib/prop-bindings";
import { SPEC_BINDINGS } from "../lib/spec-bindings.generated";

type CarouselHookState = {
  carousel?: Carousel;
};

export function toZagPage(page: number | undefined): number | undefined {
  if (page == null) return undefined;
  return Math.max(0, page - 1);
}

export function fromZagPage(page: number): number {
  return page + 1;
}

export function readCorexPage(el: HTMLElement, attr: "page" | "defaultPage"): number | undefined {
  const dataKey = attr === "page" ? "page" : "defaultPage";
  return toZagPage(getNumber(el, dataKey));
}

export function readInstant(detail: unknown): boolean {
  if (detail && typeof detail === "object" && "instant" in detail) {
    const v = (detail as { instant?: unknown }).instant;
    return v === true || v === "true";
  }
  return false;
}

const CarouselHook = zagHook<CarouselHookState, Carousel>({
  key: "carousel",
  scope: "carousel",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const slideCount = getNumber(el, "slideCount");
    if (slideCount == null || slideCount < 1) {
      return;
    }
    const zag = new Carousel(el, {
      id: el.id,
      ...specBind("carousel", el, SPEC_BINDINGS["carousel"]),
      count: slideCount,
      ...(el.dataset.page !== undefined ? { page: readCorexPage(el, "page") } : {}),
      ...(el.dataset.defaultPage !== undefined
        ? { defaultPage: readCorexPage(el, "defaultPage") }
        : {}),
      slidesPerMove:
        getString(el, "slidesPerMove") === "auto" ? "auto" : getNumber(el, "slidesPerMove"),
      autoPlay: getBoolean(el, "autoplay") ? { delay: getNumber(el, "autoplayDelay") } : false,
      itemSpacing: getString(el, "padding"),
      inViewThreshold: getNumber(el, "inViewThreshold"),
      onPageChange: (details: PageChangeDetails) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: {
            id: el.id,
            page: fromZagPage(details.page),
            pageSnapPoint: details.pageSnapPoint,
          },
          serverEventName: getString(el, "onPageChange"),
          clientEventName: getString(el, "onPageChangeClient"),
        });
      },
    } as Props);
    dom.add("corex:carousel:play", () => {
      zag.api.play();
    });
    dom.add("corex:carousel:pause", () => {
      zag.api.pause();
    });
    dom.add<CustomEvent>("corex:carousel:scroll-next", (event) => {
      zag.api.scrollNext(readInstant(event.detail));
    });
    dom.add<CustomEvent>("corex:carousel:scroll-prev", (event) => {
      zag.api.scrollPrevious(readInstant(event.detail));
    });
    server.add("corex:carousel:play", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.play();
    });
    server.add("corex:carousel:pause", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.pause();
    });
    server.add("corex:carousel:scroll-next", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.scrollNext(readInstant(payload));
    });
    server.add("corex:carousel:scroll-prev", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.scrollPrevious(readInstant(payload));
    });

    return zag;
  },

  update(hook, zag) {
    const slideCount = getNumber(hook.el, "slideCount");
    if (slideCount == null || slideCount < 1) return;
    zag.updateProps({
      id: hook.el.id,
      ...specBind("carousel", hook.el, SPEC_BINDINGS["carousel"]),
      count: slideCount,
      ...(hook.el.dataset.page !== undefined ? { page: readCorexPage(hook.el, "page") } : {}),
      slidesPerMove:
        getString(hook.el, "slidesPerMove") === "auto"
          ? "auto"
          : getNumber(hook.el, "slidesPerMove"),
      autoPlay: getBoolean(hook.el, "autoplay")
        ? { delay: getNumber(hook.el, "autoplayDelay") }
        : false,
      itemSpacing: getString(hook.el, "padding"),
      inViewThreshold: getNumber(hook.el, "inViewThreshold"),
    } as Partial<Props>);
  },
});

export { CarouselHook as Carousel };
