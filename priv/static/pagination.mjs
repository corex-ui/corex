import {
  isAllowedRedirectDestination
} from "./chunks/chunk-UBLSDSA4.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  Component,
  VanillaMachine,
  canPushEvent,
  cloneTemplateChildren,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  getBoolean,
  getDir,
  getNumber,
  getString,
  isNumber,
  isOpeningInNewTab,
  memo,
  mergeWithDefault
} from "./chunks/chunk-BTA5ZNMK.mjs";

// ../node_modules/.pnpm/@zag-js+pagination@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pagination/dist/pagination.anatomy.mjs
var anatomy = createAnatomy("pagination").parts("root", "item", "ellipsis", "firstTrigger", "previousTrigger", "nextTrigger", "lastTrigger");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+pagination@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pagination/dist/pagination.dom.mjs
var getItemId = (ctx, page) => ctx.ids?.item?.(page) ?? `${ctx.id}:item:${page}`;

// ../node_modules/.pnpm/@zag-js+pagination@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pagination/dist/pagination.translations.mjs
var defaultTranslations = {
  rootLabel: "pagination",
  firstTriggerLabel: "first page",
  previousTriggerLabel: "previous page",
  nextTriggerLabel: "next page",
  lastTriggerLabel: "last page",
  itemLabel({ page, totalPages }) {
    return `${totalPages > 1 && page === totalPages ? "last page, " : ""}page ${page}`;
  }
};

// ../node_modules/.pnpm/@zag-js+pagination@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pagination/dist/pagination.utils.mjs
var range = (start, end) => {
  let length = end - start + 1;
  return Array.from({ length }, (_, idx) => idx + start);
};
var transform = (items) => {
  return items.map((value) => {
    if (isNumber(value)) return {
      type: "page",
      value
    };
    return { type: "ellipsis" };
  });
};
var ELLIPSIS = "ellipsis";
var getRange = (ctx) => {
  const { page, totalPages, siblingCount, boundaryCount = 1 } = ctx;
  if (totalPages <= 0) return [];
  if (totalPages === 1) return [1];
  const firstPageIndex = 1;
  const lastPageIndex = totalPages;
  const leftSiblingIndex = Math.max(page - siblingCount, firstPageIndex);
  const rightSiblingIndex = Math.min(page + siblingCount, lastPageIndex);
  const totalPageNumbers = Math.min(siblingCount * 2 + 3 + boundaryCount * 2, totalPages);
  if (totalPages <= totalPageNumbers) return range(firstPageIndex, lastPageIndex);
  const itemCount = totalPageNumbers - 1 - boundaryCount;
  const showLeftEllipsis = leftSiblingIndex > firstPageIndex + boundaryCount + 1 && Math.abs(leftSiblingIndex - firstPageIndex) > boundaryCount + 1;
  const showRightEllipsis = rightSiblingIndex < lastPageIndex - boundaryCount - 1 && Math.abs(lastPageIndex - rightSiblingIndex) > boundaryCount + 1;
  let pages = [];
  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRange = range(1, itemCount);
    pages.push(...leftRange, ELLIPSIS);
    pages.push(...range(lastPageIndex - boundaryCount + 1, lastPageIndex));
  } else if (showLeftEllipsis && !showRightEllipsis) {
    pages.push(...range(firstPageIndex, firstPageIndex + boundaryCount - 1));
    pages.push(ELLIPSIS);
    const rightRange = range(lastPageIndex - itemCount + 1, lastPageIndex);
    pages.push(...rightRange);
  } else if (showLeftEllipsis && showRightEllipsis) {
    pages.push(...range(firstPageIndex, firstPageIndex + boundaryCount - 1));
    pages.push(ELLIPSIS);
    const middleRange = range(leftSiblingIndex, rightSiblingIndex);
    pages.push(...middleRange);
    pages.push(ELLIPSIS);
    pages.push(...range(lastPageIndex - boundaryCount + 1, lastPageIndex));
  } else pages.push(...range(firstPageIndex, lastPageIndex));
  for (let i = 0; i < pages.length; i++) if (pages[i] === ELLIPSIS) {
    const prevPage = isNumber(pages[i - 1]) ? pages[i - 1] : 0;
    if ((isNumber(pages[i + 1]) ? pages[i + 1] : totalPages + 1) - prevPage === 2) pages[i] = prevPage + 1;
  }
  return pages;
};
var getTransformedRange = (ctx) => transform(getRange(ctx));

// ../node_modules/.pnpm/@zag-js+pagination@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pagination/dist/pagination.connect.mjs
function connect(service, normalize) {
  const { send, scope, prop, computed, context } = service;
  const totalPages = computed("totalPages");
  const page = context.get("page");
  const pageSize = context.get("pageSize");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const count = prop("count");
  const getPageUrl = prop("getPageUrl");
  const type = prop("type");
  const previousPage = computed("previousPage");
  const nextPage = computed("nextPage");
  const pageRange = computed("pageRange");
  const disabled = !!prop("disabled");
  const isFirstPage = page === 1;
  const isLastPage = page >= totalPages;
  const getTriggerTypeProps = (targetPage, inactive) => {
    if (type === "button") return { type: "button" };
    if (inactive || targetPage == null) return {
      role: "link",
      tabIndex: 0
    };
    if (getPageUrl) return { href: getPageUrl({
      page: targetPage,
      pageSize
    }) };
  };
  const getTriggerProps = (targetPage, atEnd) => {
    const inactive = disabled || atEnd;
    return {
      "aria-disabled": inactive || void 0,
      "data-disabled": dataAttr(inactive),
      ...getTriggerTypeProps(targetPage, inactive)
    };
  };
  const ignorePress = (event, inactive) => {
    if (inactive) {
      event.preventDefault();
      return true;
    }
    return type === "link" && isOpeningInNewTab(event);
  };
  function getItemState(props) {
    return {
      value: props.value,
      current: props.value === page
    };
  }
  return {
    count,
    page,
    pageSize,
    totalPages,
    pages: getTransformedRange({
      page,
      totalPages,
      siblingCount: prop("siblingCount"),
      boundaryCount: prop("boundaryCount")
    }),
    previousPage,
    nextPage,
    pageRange,
    type,
    getPageUrl(page2) {
      return getPageUrl?.({
        page: page2,
        pageSize
      });
    },
    slice(data) {
      return data.slice(pageRange.start, pageRange.end);
    },
    setPageSize(size) {
      send({
        type: "PAGE_SIZE.SET",
        size,
        src: "script"
      });
    },
    setPage(page2) {
      send({
        type: "PAGE.SET",
        page: page2,
        src: "script"
      });
    },
    goToNextPage() {
      send({
        type: "PAGE.NEXT",
        src: "script"
      });
    },
    goToPreviousPage() {
      send({
        type: "PAGE.PREV",
        src: "script"
      });
    },
    goToFirstPage() {
      send({
        type: "PAGE.FIRST",
        src: "script"
      });
    },
    goToLastPage() {
      send({
        type: "PAGE.LAST",
        src: "script"
      });
    },
    getRootProps() {
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "aria-label": translations.rootLabel,
        "data-disabled": dataAttr(disabled)
      });
    },
    getEllipsisProps(props) {
      return normalize.element({
        ...parts.ellipsis.attrs(scope.id),
        dir: prop("dir"),
        "data-index": props.index,
        "aria-hidden": true
      });
    },
    getItemState,
    getItemProps(props) {
      const index = props.value;
      const itemState = getItemState(props);
      return normalize.element({
        id: getItemId(scope, index),
        ...parts.item.attrs(scope.id),
        dir: prop("dir"),
        "data-index": index,
        "data-selected": dataAttr(itemState.current),
        "aria-current": itemState.current ? "page" : void 0,
        "aria-label": translations.itemLabel?.({
          page: index,
          totalPages
        }),
        "aria-disabled": disabled || void 0,
        "data-disabled": dataAttr(disabled),
        onClick(event) {
          if (ignorePress(event, disabled)) return;
          send({
            type: "PAGE.SET",
            page: index,
            src: "item-click"
          });
        },
        ...type === "button" && { type: "button" },
        ...type === "link" && getPageUrl && { href: getPageUrl({
          page: index,
          pageSize
        }) }
      });
    },
    getPreviousTriggerProps() {
      return normalize.element({
        ...parts.previousTrigger.attrs(scope.id),
        dir: prop("dir"),
        "aria-label": translations.previousTriggerLabel,
        ...getTriggerProps(previousPage, isFirstPage),
        onClick(event) {
          if (ignorePress(event, disabled || isFirstPage)) return;
          send({
            type: "PAGE.PREV",
            src: "previous-trigger"
          });
        }
      });
    },
    getFirstTriggerProps() {
      return normalize.element({
        ...parts.firstTrigger.attrs(scope.id),
        dir: prop("dir"),
        "aria-label": translations.firstTriggerLabel,
        ...getTriggerProps(1, isFirstPage),
        onClick(event) {
          if (ignorePress(event, disabled || isFirstPage)) return;
          send({
            type: "PAGE.FIRST",
            src: "first-trigger"
          });
        }
      });
    },
    getNextTriggerProps() {
      return normalize.element({
        ...parts.nextTrigger.attrs(scope.id),
        dir: prop("dir"),
        "aria-label": translations.nextTriggerLabel,
        ...getTriggerProps(nextPage, isLastPage),
        onClick(event) {
          if (ignorePress(event, disabled || isLastPage)) return;
          send({
            type: "PAGE.NEXT",
            src: "next-trigger"
          });
        }
      });
    },
    getLastTriggerProps() {
      return normalize.element({
        ...parts.lastTrigger.attrs(scope.id),
        dir: prop("dir"),
        "aria-label": translations.lastTriggerLabel,
        ...getTriggerProps(totalPages, isLastPage),
        onClick(event) {
          if (ignorePress(event, disabled || isLastPage)) return;
          send({
            type: "PAGE.LAST",
            src: "last-trigger"
          });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+pagination@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/pagination/dist/pagination.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      defaultPageSize: 10,
      siblingCount: 1,
      boundaryCount: 1,
      defaultPage: 1,
      type: "button",
      count: 1,
      ...props
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable, getContext, getEvent }) {
    return {
      page: bindable(() => ({
        value: prop("page"),
        defaultValue: prop("defaultPage"),
        onChange(value) {
          const context = getContext();
          const reason = getEvent().src;
          prop("onPageChange")?.({
            page: value,
            pageSize: context.get("pageSize"),
            reason
          });
        }
      })),
      pageSize: bindable(() => ({
        value: prop("pageSize"),
        defaultValue: prop("defaultPageSize"),
        onChange(value) {
          prop("onPageSizeChange")?.({ pageSize: value });
        }
      }))
    };
  },
  entry: ["clampPageIfNeeded"],
  watch({ track, context, prop, send }) {
    track([() => context.get("pageSize")], () => {
      send({
        type: "PAGE_SIZE.CHANGE",
        src: "page-size-change"
      });
    });
    track([() => prop("count")], () => {
      send({ type: "COUNT.CHANGE" });
    });
  },
  computed: {
    totalPages: memo(({ prop, context }) => [context.get("pageSize"), prop("count")], ([pageSize, count]) => Math.max(1, Math.ceil(count / pageSize))),
    pageRange: memo(({ context, prop }) => [
      context.get("page"),
      context.get("pageSize"),
      prop("count")
    ], ([page, pageSize, count]) => {
      const start = (page - 1) * pageSize;
      return {
        start,
        end: Math.min(start + pageSize, count)
      };
    }),
    previousPage: ({ context }) => context.get("page") === 1 ? null : context.get("page") - 1,
    nextPage: ({ context, computed }) => context.get("page") === computed("totalPages") ? null : context.get("page") + 1,
    isValidPage: ({ context, computed }) => context.get("page") >= 1 && context.get("page") <= computed("totalPages")
  },
  on: {
    "PAGE.SET": { actions: ["setPage"] },
    "PAGE_SIZE.SET": { actions: ["setPageSize"] },
    "PAGE_SIZE.CHANGE": { actions: ["resetPageIfNeeded"] },
    "COUNT.CHANGE": { actions: ["clampPageIfNeeded"] },
    "PAGE.FIRST": { actions: ["goToFirstPage"] },
    "PAGE.LAST": { actions: ["goToLastPage"] },
    "PAGE.PREV": {
      guard: "canGoToPreviousPage",
      actions: ["goToPreviousPage"]
    },
    "PAGE.NEXT": {
      guard: "canGoToNextPage",
      actions: ["goToNextPage"]
    }
  },
  states: { idle: {} },
  implementations: {
    guards: {
      canGoToNextPage: ({ context, computed }) => context.get("page") < computed("totalPages"),
      canGoToPreviousPage: ({ context }) => context.get("page") > 1
    },
    actions: {
      setPage({ context, event, computed }) {
        if (!Number.isFinite(event.page)) return;
        context.set("page", clampPage(Math.trunc(event.page), computed("totalPages")));
      },
      setPageSize({ context, event }) {
        context.set("pageSize", event.size);
      },
      goToFirstPage({ context }) {
        context.set("page", 1);
      },
      goToLastPage({ context, computed }) {
        context.set("page", computed("totalPages"));
      },
      goToPreviousPage({ context, computed }) {
        context.set("page", (prev) => clampPage(prev - 1, computed("totalPages")));
      },
      goToNextPage({ context, computed }) {
        context.set("page", (prev) => clampPage(prev + 1, computed("totalPages")));
      },
      resetPageIfNeeded({ context, computed }) {
        if (computed("isValidPage")) return;
        context.set("page", 1);
      },
      clampPageIfNeeded({ context, computed }) {
        if (computed("isValidPage")) return;
        context.set("page", clampPage(context.get("page"), computed("totalPages")));
      }
    }
  }
});
var clampPage = (page, totalPages) => Math.min(Math.max(page, 1), totalPages);

// components/pagination-connect.ts
function adjustDeadLinkTriggerProps(props) {
  if (props.href != null && props.href !== "") return props;
  if (props.type === "button") return props;
  return { ...props, "aria-label": void 0 };
}
function corexPaginationConnect(service, normalize) {
  const api = connect(service, normalize);
  return {
    ...api,
    getPreviousTriggerProps() {
      return adjustDeadLinkTriggerProps(api.getPreviousTriggerProps());
    },
    getNextTriggerProps() {
      return adjustDeadLinkTriggerProps(api.getNextTriggerProps());
    }
  };
}

// components/pagination.ts
var parts2 = anatomy.build();
var Pagination = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(corexPaginationConnect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root);
    if (rootEl) this.spreadProps(rootEl, this.api.getRootProps());
    const prevEl = this.queryPart(parts2.previousTrigger);
    if (prevEl) this.spreadProps(prevEl, this.api.getPreviousTriggerProps());
    const nextEl = this.queryPart(parts2.nextTrigger);
    if (nextEl) this.spreadProps(nextEl, this.api.getNextTriggerProps());
    this.syncPages();
    applyPhoenixLinkAttrsToNavigableParts(this.el);
  }
  directPageElements(list) {
    return Array.from(list.querySelectorAll(':scope > [data-pagination-part="page"]'));
  }
  syncPages() {
    const nextLi = this.el.querySelector('[data-pagination-part="next"]');
    const list = nextLi?.parentElement;
    if (!list || !nextLi) return;
    const ellipsisTemplate = this.el.querySelector(
      "[data-pagination-ellipsis-template]"
    );
    const triggerType = getString(this.el, "type") ?? "button";
    const pages = this.api.pages;
    let items = this.directPageElements(list);
    while (items.length > pages.length) {
      items[items.length - 1].remove();
      items = this.directPageElements(list);
    }
    for (let index = 0; index < pages.length; index++) {
      const page = pages[index];
      items = this.directPageElements(list);
      let li = items[index];
      if (!li) {
        li = document.createElement("li");
        li.setAttribute("data-pagination-part", "page");
        list.insertBefore(li, nextLi);
        items = this.directPageElements(list);
        li = items[index];
      }
      const itemEl = this.queryPart(parts2.item, { root: li });
      const ellipsisEl = this.queryPart(parts2.ellipsis, { root: li });
      if (page.type === "page") {
        if (ellipsisEl) ellipsisEl.remove();
        let control = itemEl;
        if (!control) {
          control = triggerType === "link" ? document.createElement("a") : document.createElement("button");
          if (control instanceof HTMLButtonElement) control.type = "button";
          li.appendChild(control);
        }
        const label = String(page.value);
        if (control.textContent !== label) control.textContent = label;
        this.spreadProps(control, this.api.getItemProps(page));
        applyPhoenixLinkAttrs(this.el, control);
      } else {
        if (itemEl) itemEl.remove();
        let span = ellipsisEl;
        if (!span) {
          span = document.createElement("span");
          if (!cloneTemplateChildren(ellipsisTemplate, span)) {
            span.textContent = "\u2026";
          }
          li.appendChild(span);
        }
        this.spreadProps(span, this.api.getEllipsisProps({ index }));
      }
    }
  }
};
function uniquePaginationTranslations(el, translations) {
  const label = translations?.rootLabel?.trim() || "Pagination";
  return {
    ...translations,
    rootLabel: `${label} (${el.id})`
  };
}
function parsePaginationTranslations(el) {
  const raw = el.dataset.translation;
  if (!raw) return void 0;
  try {
    const o = JSON.parse(raw);
    const translations = {};
    if (typeof o.rootLabel === "string" && o.rootLabel.length > 0) {
      translations.rootLabel = o.rootLabel;
    }
    const previousLabel = o.previousTriggerLabel ?? o.previousTriggerLabel;
    if (typeof previousLabel === "string" && previousLabel.length > 0) {
      translations.previousTriggerLabel = previousLabel;
    }
    if (typeof o.nextTriggerLabel === "string" && o.nextTriggerLabel.length > 0) {
      translations.nextTriggerLabel = o.nextTriggerLabel;
    }
    if (typeof o.itemLabel === "string" && o.itemLabel.length > 0) {
      const tpl = o.itemLabel;
      translations.itemLabel = (details) => tpl.replace("%{page}", String(details.page)).replace("%{total_pages}", String(details.totalPages));
    }
    return Object.keys(translations).length > 0 ? translations : void 0;
  } catch {
    return void 0;
  }
}
function applyPhoenixLinkAttrs(rootEl, anchorEl) {
  if (getString(rootEl, "type") !== "link") return;
  if (anchorEl.tagName !== "A") return;
  const redirect = getString(rootEl, "redirect", ["href", "patch", "navigate"]);
  if (redirect === "patch") {
    anchorEl.setAttribute("data-phx-link", "patch");
    anchorEl.setAttribute("data-phx-link-state", "push");
  } else if (redirect === "navigate") {
    anchorEl.setAttribute("data-phx-link", "redirect");
    anchorEl.setAttribute("data-phx-link-state", "push");
  } else {
    anchorEl.removeAttribute("data-phx-link");
    anchorEl.removeAttribute("data-phx-link-state");
  }
}
function applyPhoenixLinkAttrsToNavigableParts(rootEl) {
  const selectors = [
    "[data-pagination-item]",
    "[data-pagination-previous-trigger]",
    "[data-pagination-next-trigger]"
  ];
  for (const selector of selectors) {
    rootEl.querySelectorAll(selector).forEach((el) => {
      applyPhoenixLinkAttrs(rootEl, el);
    });
  }
}
function buildGetPageUrl(el) {
  const triggerType = getString(el, "type");
  const base = el.dataset.to;
  if (triggerType !== "link" || !base || !isAllowedRedirectDestination(base)) return void 0;
  const pageParam = el.dataset.pageParam ?? "page";
  const pageSizeParam = el.dataset.pageSizeParam ?? "page_size";
  return ({ page, pageSize }) => {
    const sep = base.includes("?") ? "&" : "?";
    return `${base}${sep}${encodeURIComponent(pageParam)}=${page}&${encodeURIComponent(pageSizeParam)}=${pageSize}`;
  };
}

// hooks/pagination.ts
function readPayloadPage(payload) {
  if (!payload || typeof payload !== "object") return void 0;
  const o = payload;
  const page = o.page ?? o["page"];
  return typeof page === "number" ? page : void 0;
}
function readPayloadPageSize(payload) {
  if (!payload || typeof payload !== "object") return void 0;
  const o = payload;
  const pageSize = o.page_size ?? o.pageSize ?? o["page_size"];
  return typeof pageSize === "number" ? pageSize : void 0;
}
function paginationPropsBase(el, pushEvent, canPush) {
  const triggerType = getString(el, "type", ["button", "link"]) ?? "button";
  const count = getNumber(el, "count") ?? 0;
  return {
    id: el.id,
    count,
    siblingCount: getNumber(el, "siblingCount"),
    boundaryCount: getNumber(el, "boundaryCount"),
    dir: getDir(el),
    type: triggerType,
    translations: uniquePaginationTranslations(el, parsePaginationTranslations(el)),
    getPageUrl: buildGetPageUrl(el),
    onPageChange: (details) => {
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: { id: el.id, page: details.page, page_size: details.pageSize },
        serverEventName: getString(el, "onPageChange"),
        clientEventName: getString(el, "onPageChangeClient")
      });
    },
    onPageSizeChange: (details) => {
      notifyChange({
        el,
        canPushServer: canPush(),
        pushEvent,
        payload: { id: el.id, page_size: details.pageSize },
        serverEventName: getString(el, "onPageSizeChange"),
        clientEventName: getString(el, "onPageSizeChangeClient")
      });
    }
  };
}
function buildPaginationProps(el, pushEvent, canPush) {
  const controlled = getBoolean(el, "controlled");
  const controlledPageSize = getBoolean(el, "controlledPageSize");
  return {
    ...paginationPropsBase(el, pushEvent, canPush),
    ...controlled ? { page: getNumber(el, "page") } : { defaultPage: getNumber(el, "defaultPage") ?? getNumber(el, "page") },
    ...controlledPageSize ? { pageSize: getNumber(el, "pageSize") } : {
      defaultPageSize: getNumber(el, "defaultPageSize") ?? getNumber(el, "pageSize")
    }
  };
}
function buildPaginationPropsForUpdate(el, pushEvent, canPush) {
  const controlled = getBoolean(el, "controlled");
  const controlledPageSize = getBoolean(el, "controlledPageSize");
  const base = paginationPropsBase(el, pushEvent, canPush);
  delete base.onPageChange;
  delete base.onPageSizeChange;
  return {
    ...base,
    ...controlled ? { page: getNumber(el, "page") } : {},
    ...controlledPageSize ? { pageSize: getNumber(el, "pageSize") } : {}
  };
}
var PaginationHook = createZagLiveHook({
  key: "pagination",
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const pagination = new Pagination(el, buildPaginationProps(el, pushEvent, canPush));
    dom.add("corex:pagination:set-page", (event) => {
      const page = event.detail?.page;
      if (typeof page === "number") pagination.api.setPage(page);
    });
    dom.add("corex:pagination:set-page-size", (event) => {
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
    server.add("pagination_set_page", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const page = readPayloadPage(payload);
      if (page != null) pagination.api.setPage(page);
    });
    server.add("pagination_set_page_size", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const pageSize = readPayloadPageSize(payload);
      if (pageSize != null) pagination.api.setPageSize(pageSize);
    });
    server.add("pagination_go_to_next_page", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      pagination.api.goToNextPage();
    });
    server.add("pagination_go_to_prev_page", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      pagination.api.goToPreviousPage();
    });
    server.add("pagination_go_to_first_page", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      pagination.api.goToFirstPage();
    });
    server.add("pagination_go_to_last_page", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      pagination.api.goToLastPage();
    });
    return pagination;
  },
  update(hook, pagination) {
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    pagination.updateProps(buildPaginationPropsForUpdate(hook.el, pushEvent, canPush));
  }
});
export {
  PaginationHook as Pagination,
  readPayloadPage,
  readPayloadPageSize
};
