import {
  Pagination,
  buildGetPageUrl,
  parsePaginationTranslations,
  uniquePaginationTranslations,
} from "../components/pagination";
import type { PageChangeDetails, PageSizeChangeDetails, Props } from "@zag-js/pagination";
import { getString, getNumber, canPushEvent } from "../lib/util";
import { idMatches, notifyChange, readPayloadId } from "../lib/respond-to";
import { zagHook } from "../lib/zag-hook";
import { specBind } from "../lib/prop-bindings";
import { SPEC_BINDINGS } from "../lib/spec-bindings.generated";

type PaginationHookState = {
  pagination?: Pagination;
};

export function readPayloadPage(payload: unknown): number | undefined {
  if (!payload || typeof payload !== "object") return undefined;
  const o = payload as Record<string, unknown>;
  const page = o.page ?? o["page"];
  return typeof page === "number" ? page : undefined;
}

export function readPayloadPageSize(payload: unknown): number | undefined {
  if (!payload || typeof payload !== "object") return undefined;
  const o = payload as Record<string, unknown>;
  const pageSize = o.page_size ?? o.pageSize ?? o["page_size"];
  return typeof pageSize === "number" ? pageSize : undefined;
}

function paginationPropsBase(
  el: HTMLElement,
  pushEvent: (event: string, payload: unknown) => void,
  canPush: () => boolean
) {
  const triggerType = getString<"button" | "link">(el, "type", ["button", "link"]) ?? "button";
  const count = getNumber(el, "count") ?? 0;

  return {
    id: el.id,
    ...specBind("pagination", el, SPEC_BINDINGS["pagination"]),
    count,
    type: triggerType,
    translations: uniquePaginationTranslations(el, parsePaginationTranslations(el)),
    getPageUrl: buildGetPageUrl(el),
    onPageChange: (details: PageChangeDetails) => {
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: { id: el.id, page: details.page, page_size: details.pageSize },
        serverEventName: getString(el, "onPageChange"),
        clientEventName: getString(el, "onPageChangeClient"),
      });
    },
    onPageSizeChange: (details: PageSizeChangeDetails) => {
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: { id: el.id, page_size: details.pageSize },
        serverEventName: getString(el, "onPageSizeChange"),
        clientEventName: getString(el, "onPageSizeChangeClient"),
      });
    },
  };
}

function buildPaginationProps(
  el: HTMLElement,
  pushEvent: (event: string, payload: unknown) => void,
  canPush: () => boolean
): Props {
  return paginationPropsBase(el, pushEvent, canPush) as Props;
}

function buildPaginationPropsForUpdate(
  el: HTMLElement,
  pushEvent: (event: string, payload: unknown) => void,
  canPush: () => boolean
): Partial<Props> {
  const base = paginationPropsBase(el, pushEvent, canPush) as Partial<Props>;
  delete base.onPageChange;
  delete base.onPageSizeChange;
  return base;
}

const PaginationHook = zagHook<PaginationHookState, Pagination>({
  key: "pagination",
  scope: "pagination",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);

    const pagination = new Pagination(el, buildPaginationProps(el, pushEvent, canPush));

    dom.add<CustomEvent<{ page: number }>>("corex:pagination:set-page", (event) => {
      const page = event.detail?.page;
      if (typeof page === "number") pagination.api.setPage(page);
    });

    dom.add<CustomEvent<{ page_size: number }>>("corex:pagination:set-page-size", (event) => {
      const pageSize = event.detail?.page_size;
      if (typeof pageSize === "number") pagination.api.setPageSize(pageSize);
    });

    dom.add("corex:pagination:go-to-next-page", () => {
      pagination.api.goToNextPage();
    });

    dom.add("corex:pagination:go-to-prev-page", () => {
      pagination.api.goToPreviousPage();
    });

    dom.add("corex:pagination:go-to-first-page", () => {
      pagination.api.goToFirstPage();
    });

    dom.add("corex:pagination:go-to-last-page", () => {
      pagination.api.goToLastPage();
    });

    server.add("corex:pagination:set-page", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const page = readPayloadPage(payload);
      if (page != null) pagination.api.setPage(page);
    });

    server.add("corex:pagination:set-page-size", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const pageSize = readPayloadPageSize(payload);
      if (pageSize != null) pagination.api.setPageSize(pageSize);
    });

    server.add("corex:pagination:go-to-next-page", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      pagination.api.goToNextPage();
    });

    server.add("corex:pagination:go-to-prev-page", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      pagination.api.goToPreviousPage();
    });

    server.add("corex:pagination:go-to-first-page", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      pagination.api.goToFirstPage();
    });

    server.add("corex:pagination:go-to-last-page", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      pagination.api.goToLastPage();
    });

    return pagination;
  },

  update(hook, pagination) {
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    pagination.updateProps(buildPaginationPropsForUpdate(hook.el, pushEvent, canPush));
  },
});

export { PaginationHook as Pagination };
