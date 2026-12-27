import {
  resizeObserverContentBox
} from "./chunks/chunk-WHJHXKLB.mjs";
import {
  AnimationFrame,
  Component,
  SPEC_BINDINGS,
  VanillaMachine,
  canPushEvent,
  corexPart,
  createAnatomy,
  createMachine,
  dataAttr,
  getBoolean,
  getEventTarget,
  getNumber,
  getString,
  idMatches,
  mergeWithDefault,
  partSelector,
  readPayloadId,
  specBind,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+marquee@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/marquee/dist/marquee.anatomy.mjs
var anatomy = createAnatomy("marquee").parts("root", "viewport", "content", "edge", "item");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+marquee@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/marquee/dist/marquee.dom.mjs
var dom = {
  getRootId: (ctx) => ctx.ids?.root ?? `${ctx.id}`,
  getViewportId: (ctx) => ctx.ids?.viewport ?? `${ctx.id}:viewport`,
  getContentId: (ctx, index) => ctx.ids?.content?.(index) ?? `${ctx.id}:content:${index}`,
  getRootEl: (ctx) => ctx.query(ctx.selector(parts.root)),
  getViewportEl: (ctx) => ctx.query(ctx.selector(parts.viewport)),
  getContentEl: (ctx, index) => ctx.query(`${ctx.selector(parts.content)}[data-index="${index}"]`)
};

// ../node_modules/.pnpm/@zag-js+marquee@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/marquee/dist/marquee.utils.mjs
var getEdgePositionStyles = (options) => {
  const { side } = options;
  switch (side) {
    case "start":
      return {
        top: 0,
        insetInlineStart: 0,
        height: "100%"
      };
    case "end":
      return {
        top: 0,
        insetInlineEnd: 0,
        height: "100%"
      };
    case "top":
      return {
        top: 0,
        insetInline: 0,
        width: "100%"
      };
    case "bottom":
      return {
        bottom: 0,
        insetInline: 0,
        width: "100%"
      };
  }
};
var getMarqueeTranslate = (options) => {
  const { side, dir } = options;
  if (side === "top") return "-100%";
  if (side === "bottom") return "100%";
  return side === "start" && dir === "ltr" || side === "end" && dir === "rtl" ? "-100%" : "100%";
};
function calculateDuration(contentSize, speed) {
  return contentSize / Math.max(1e-3, speed);
}

// ../node_modules/.pnpm/@zag-js+marquee@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/marquee/dist/marquee.connect.mjs
var defaultTranslations = { root: "Marquee content" };
function connect(service, normalize) {
  const { scope, send, context, computed, prop } = service;
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const side = prop("side");
  const playing = context.get("playing");
  const paused = !playing || context.get("hovered") || context.get("focused");
  const duration = context.get("duration");
  const orientation = computed("orientation");
  const multiplier = computed("multiplier");
  const isVertical = computed("isVertical");
  function getRootState() {
    return {
      playing,
      paused,
      orientation
    };
  }
  function getContentState(props) {
    return {
      ...getRootState(),
      clone: props.index > 0
    };
  }
  return {
    playing,
    paused,
    orientation,
    side,
    multiplier,
    contentCount: multiplier + 1,
    play() {
      send({ type: "PLAYBACK.PLAY" });
    },
    pause() {
      send({ type: "PLAYBACK.PAUSE" });
    },
    togglePlaying() {
      send({ type: "PLAYBACK.TOGGLE" });
    },
    restart() {
      send({ type: "ANIMATION.RESTART" });
    },
    getRootState,
    getRootProps() {
      const dir = prop("dir");
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir,
        role: "region",
        "aria-roledescription": "marquee",
        "aria-live": "off",
        "aria-label": translations.root,
        "data-state": rootState.paused ? "paused" : "idle",
        "data-orientation": rootState.orientation,
        "data-playing": dataAttr(rootState.playing),
        "data-paused": dataAttr(rootState.paused),
        onMouseEnter: prop("pauseOnInteraction") ? () => send({ type: "POINTER.ENTER" }) : void 0,
        onMouseLeave: prop("pauseOnInteraction") ? () => send({ type: "POINTER.LEAVE" }) : void 0,
        onFocus: prop("pauseOnInteraction") ? (event) => {
          if (getEventTarget(event) !== event.currentTarget) send({ type: "FOCUS.ENTER" });
        } : void 0,
        onBlur: prop("pauseOnInteraction") ? (event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) send({ type: "FOCUS.LEAVE" });
        } : void 0,
        style: {
          display: "flex",
          flexDirection: rootState.orientation === "vertical" ? "column" : "row",
          position: "relative",
          overflow: "hidden",
          contain: "layout style paint",
          "--marquee-duration": `${duration}s`,
          "--marquee-spacing": prop("spacing"),
          "--marquee-delay": `${prop("delay")}s`,
          "--marquee-loop-count": prop("loopCount") === 0 ? "infinite" : prop("loopCount").toString(),
          "--marquee-translate": getMarqueeTranslate({
            side,
            dir
          })
        }
      });
    },
    getViewportProps() {
      return normalize.element({
        ...parts.viewport.attrs(scope.id),
        "data-orientation": orientation,
        "data-side": side,
        onAnimationIteration(event) {
          if (event.target === dom.getContentEl(scope, 0)) prop("onLoopComplete")?.();
        },
        onAnimationEnd(event) {
          if (event.target === dom.getContentEl(scope, 0)) prop("onComplete")?.();
        },
        style: {
          display: "flex",
          [isVertical ? "height" : "width"]: "100%",
          flexDirection: orientation === "vertical" ? side === "bottom" ? "column-reverse" : "column" : side === "end" ? "row-reverse" : "row"
        }
      });
    },
    getContentState,
    getContentProps(props) {
      const { index } = props;
      const contentState = getContentState(props);
      const { clone } = contentState;
      return normalize.element({
        ...parts.content.attrs(scope.id),
        id: dom.getContentId(scope, index),
        dir: prop("dir"),
        "data-index": index,
        "data-orientation": contentState.orientation,
        "data-side": side,
        "data-reverse": prop("reverse") ? "" : void 0,
        "data-clone": dataAttr(clone),
        "data-paused": dataAttr(contentState.paused),
        role: clone ? "presentation" : void 0,
        "aria-hidden": clone ? true : void 0,
        inert: clone ? true : void 0,
        style: {
          display: "flex",
          flexDirection: contentState.orientation === "vertical" ? "column" : "row",
          flexShrink: 0,
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          willChange: contentState.paused ? "auto" : "transform",
          transform: "translateZ(0)",
          [isVertical ? "minWidth" : "minHeight"]: "auto",
          contain: "paint"
        }
      });
    },
    getEdgeProps(props) {
      const { side: side2 } = props;
      const dir = prop("dir");
      return normalize.element({
        ...parts.edge.attrs(scope.id),
        dir,
        "data-side": side2,
        "data-orientation": orientation,
        style: {
          pointerEvents: "none",
          position: "absolute",
          ...getEdgePositionStyles({
            side: side2,
            dir
          })
        }
      });
    },
    getItemProps() {
      return normalize.element({
        ...parts.item.attrs(scope.id),
        dir: prop("dir"),
        style: { [isVertical ? "marginBlock" : "marginInline"]: "calc(var(--marquee-spacing) / 2)" }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+marquee@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/marquee/dist/marquee.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      dir: "ltr",
      side: "start",
      speed: 50,
      delay: 0,
      loopCount: 0,
      spacing: "1rem",
      autoFill: false,
      pauseOnInteraction: false,
      reverse: false,
      defaultPlaying: true,
      ...props
    };
  },
  context({ prop, bindable }) {
    return {
      playing: bindable(() => ({
        value: prop("playing"),
        defaultValue: prop("defaultPlaying"),
        onChange(playing) {
          prop("onPlayingChange")?.({ playing });
        }
      })),
      hovered: bindable(() => ({ defaultValue: false })),
      focused: bindable(() => ({ defaultValue: false })),
      duration: bindable(() => ({ defaultValue: 2e3 / Math.max(1e-3, prop("speed")) })),
      dimensions: bindable(() => ({
        defaultValue: void 0,
        isEqual: (a, b) => a?.rootSize === b?.rootSize && a?.contentSize === b?.contentSize
      }))
    };
  },
  initialState() {
    return "idle";
  },
  computed: {
    orientation: ({ prop }) => {
      const side = prop("side");
      return side === "top" || side === "bottom" ? "vertical" : "horizontal";
    },
    isVertical: ({ prop }) => {
      const side = prop("side");
      return side === "top" || side === "bottom";
    },
    multiplier: ({ context, prop }) => {
      if (!prop("autoFill")) return 1;
      const dimensions = context.get("dimensions");
      if (!dimensions) return 1;
      const { rootSize, contentSize } = dimensions;
      if (contentSize === 0) return 1;
      return contentSize < rootSize ? Math.ceil(rootSize / contentSize) : 1;
    }
  },
  watch({ track, action, prop, context }) {
    track([() => context.get("dimensions")?.contentSize], () => {
      action(["recalculateDuration"]);
    });
    track([() => prop("speed")], () => {
      action(["recalculateDuration", "restartAnimation"]);
    });
    track([() => prop("spacing"), () => prop("side")], () => {
      action(["recalculateDuration"]);
    });
  },
  on: {
    "PLAYBACK.PLAY": { actions: ["play"] },
    "PLAYBACK.PAUSE": { actions: ["pause"] },
    "PLAYBACK.TOGGLE": { actions: ["togglePlaying"] },
    "ANIMATION.RESTART": { actions: ["restartAnimation"] },
    "POINTER.ENTER": { actions: ["setHovered"] },
    "POINTER.LEAVE": { actions: ["clearHovered"] },
    "FOCUS.ENTER": { actions: ["setFocused"] },
    "FOCUS.LEAVE": { actions: ["clearFocused"] }
  },
  effects: ["trackDimensions"],
  states: { idle: {} },
  implementations: {
    actions: {
      play({ context }) {
        context.set("playing", true);
      },
      pause({ context }) {
        context.set("playing", false);
      },
      togglePlaying({ context }) {
        context.set("playing", (prev) => !prev);
      },
      setHovered({ context }) {
        context.set("hovered", true);
      },
      clearHovered({ context }) {
        context.set("hovered", false);
      },
      setFocused({ context }) {
        context.set("focused", true);
      },
      clearFocused({ context }) {
        context.set("focused", false);
      },
      restartAnimation({ scope }) {
        const viewportEl = dom.getViewportEl(scope);
        if (!viewportEl) return;
        viewportEl.querySelectorAll("[data-marquee-content]").forEach((el) => {
          el.style.animation = "none";
          el.offsetHeight;
          el.style.animation = "";
        });
      },
      recalculateDuration({ context, prop }) {
        const dimensions = context.get("dimensions");
        if (!dimensions) return;
        context.set("duration", calculateDuration(dimensions.contentSize, prop("speed")));
      }
    },
    effects: { trackDimensions({ scope, computed, context }) {
      const rootEl = dom.getRootEl(scope);
      const contentEl = dom.getContentEl(scope, 0);
      if (!rootEl || !contentEl) return;
      const measure = () => {
        const rootSize = computed("isVertical") ? rootEl.clientHeight : rootEl.clientWidth;
        const contentSize = computed("isVertical") ? contentEl.clientHeight : contentEl.clientWidth;
        if (rootSize === 0 || contentSize === 0) return;
        context.set("dimensions", {
          rootSize,
          contentSize
        });
      };
      const frame = AnimationFrame.create();
      const onResize = () => {
        if (!frame.isActive()) frame.request(measure);
      };
      const stopObserving = [resizeObserverContentBox.observe(rootEl, onResize), resizeObserverContentBox.observe(contentEl, onResize)];
      measure();
      return () => {
        stopObserving.forEach((stop) => stop());
        frame.cancel();
      };
    } }
  }
});

// components/marquee.ts
var PHX_ATTR_PREFIX = "phx-";
function sanitizeClone(source) {
  const clone = source.cloneNode(true);
  const nodes = [clone, ...Array.from(clone.querySelectorAll("*"))];
  for (const node of nodes) {
    if (!(node instanceof HTMLElement)) continue;
    if (node.hasAttribute("id")) node.removeAttribute("id");
    if (node.hasAttribute("phx-hook")) node.removeAttribute("phx-hook");
    if (node.hasAttribute("name")) node.removeAttribute("name");
    for (const attr of Array.from(node.attributes)) {
      if (attr.name.startsWith(PHX_ATTR_PREFIX)) {
        node.removeAttribute(attr.name);
      }
    }
    if (node instanceof HTMLButtonElement || node instanceof HTMLInputElement || node instanceof HTMLSelectElement || node instanceof HTMLTextAreaElement) {
      node.disabled = true;
      node.tabIndex = -1;
    } else if (node instanceof HTMLAnchorElement) {
      node.removeAttribute("href");
      node.tabIndex = -1;
    } else if (node.hasAttribute("tabindex")) {
      node.tabIndex = -1;
    }
  }
  return clone;
}
var parts2 = anatomy.build();
var Marquee = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("marquee", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  items = null;
  contentResizeObserver = null;
  resizeRaf = 0;
  settleGeneration = 0;
  init = () => {
    try {
      this.machine.start();
      this.api = this.initApi();
      this.render();
      this.unsubscribe = this.machine.subscribe(() => {
        this.api = this.initApi();
        this.render();
      });
      void this.settleAndSyncClones();
    } finally {
      this.el.removeAttribute("data-loading");
    }
  };
  destroy = () => {
    this.settleGeneration += 1;
    this.teardownContentObserver();
    this.el.removeAttribute("data-loading");
    this.unsubscribe?.();
    this.unsubscribe = void 0;
    this.clearSpreadPropsCleanups();
    this.machine.stop();
  };
  buildDom() {
    const templateEl = this.el.querySelector(
      `template${partSelector(corexPart("marquee", "items-template"))}`
    );
    if (templateEl) {
      this.items = Array.from(templateEl.content.children).map((el) => sanitizeClone(el));
      templateEl.remove();
    }
    if (!this.items) return;
    const existingRoot = this.el.querySelector("[data-marquee-root]");
    if (existingRoot) existingRoot.remove();
    const root = document.createElement("div");
    root.setAttribute(parts2.root.attr, this.machine.scope.id ?? "");
    root.id = `marquee:${this.el.id}`;
    this.el.appendChild(root);
    const edgeStart = document.createElement("div");
    root.appendChild(edgeStart);
    this.spreadProps(edgeStart, this.api.getEdgeProps({ side: "start" }));
    const viewport = document.createElement("div");
    viewport.setAttribute(parts2.viewport.attr, this.machine.scope.id ?? "");
    viewport.id = `marquee:${this.el.id}:viewport`;
    root.appendChild(viewport);
    const content = document.createElement("div");
    content.setAttribute(parts2.content.attr, this.machine.scope.id ?? "");
    content.setAttribute("data-index", "0");
    content.id = `${this.el.id}:content:0`;
    viewport.appendChild(content);
    this.fillPrimaryContent(content);
    const edgeEnd = document.createElement("div");
    root.appendChild(edgeEnd);
    this.spreadProps(edgeEnd, this.api.getEdgeProps({ side: "end" }));
    const ssrPreview = this.el.querySelector(
      `${partSelector(corexPart("marquee", "ssr-preview"))}`
    );
    if (ssrPreview) ssrPreview.remove();
  }
  ensureDom() {
    if (!this.items) return;
    if (!this.el.querySelector("[data-marquee-root]")) {
      this.buildDom();
    }
    this.render();
    void this.settleAndSyncClones();
  }
  render() {
    if (!this.items) return;
    const root = this.queryPart(parts2.root);
    if (!root) return;
    this.spreadProps(root, this.api.getRootProps());
    this.applyExplicitDuration(root);
    const edgeStart = root.querySelector(
      `${partSelector(parts2.edge)}[data-side="start"]`
    );
    if (edgeStart) this.spreadProps(edgeStart, this.api.getEdgeProps({ side: "start" }));
    const viewport = root.querySelector(`${partSelector(parts2.viewport)}`);
    if (!viewport) return;
    this.spreadProps(viewport, this.api.getViewportProps());
    const existingContents = Array.from(
      viewport.querySelectorAll(`:scope > ${partSelector(parts2.content)}`)
    );
    while (existingContents.length > this.api.contentCount) {
      const el = existingContents.pop();
      if (el) viewport.removeChild(el);
    }
    Array.from({ length: this.api.contentCount }).forEach((_, i) => {
      let contentEl = existingContents[i];
      if (!contentEl) {
        contentEl = document.createElement("div");
        viewport.appendChild(contentEl);
        if (i === 0) {
          this.fillPrimaryContent(contentEl);
        } else {
          this.fillCloneContent(contentEl);
        }
      } else if (contentEl.querySelectorAll(`${partSelector(parts2.item)}`).length === 0) {
        if (i === 0) {
          this.fillPrimaryContent(contentEl);
        } else {
          this.fillCloneContent(contentEl);
        }
      }
      this.spreadProps(contentEl, this.api.getContentProps({ index: i }));
      contentEl.inert = false;
      contentEl.querySelectorAll(`${partSelector(parts2.item)}`).forEach((itemEl) => {
        this.spreadProps(itemEl, this.api.getItemProps());
      });
    });
    const edgeEnd = root.querySelector(`${partSelector(parts2.edge)}[data-side="end"]`);
    if (edgeEnd) this.spreadProps(edgeEnd, this.api.getEdgeProps({ side: "end" }));
  }
  /** Rebuild clone tracks from the live primary items after layout/media settle. */
  syncClonesFromPrimary() {
    const primary = this.primaryContent();
    if (!primary) return;
    const liveItems = Array.from(
      primary.querySelectorAll(`:scope > ${partSelector(parts2.item)}`)
    );
    if (liveItems.length === 0) return;
    this.items = liveItems.map((el) => sanitizeClone(el));
    const viewport = this.el.querySelector(`${partSelector(parts2.viewport)}`);
    if (!viewport) return;
    const clones = Array.from(
      viewport.querySelectorAll(
        `:scope > ${partSelector(parts2.content)}:not([data-index="0"])`
      )
    );
    for (const clone of clones) {
      while (clone.firstChild) clone.removeChild(clone.firstChild);
      this.fillCloneContent(clone);
    }
  }
  async settleAndSyncClones() {
    const generation = ++this.settleGeneration;
    await this.waitForMedia();
    if (generation !== this.settleGeneration) return;
    this.syncClonesFromPrimary();
    this.render();
    this.observePrimaryContent();
  }
  async waitForMedia() {
    const primary = this.primaryContent();
    if (!primary) return;
    const imgs = Array.from(primary.querySelectorAll("img"));
    await Promise.all(
      imgs.map((img) => {
        if (typeof img.decode === "function") {
          return img.decode().catch(() => void 0);
        }
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        });
      })
    );
    const fonts = document.fonts;
    if (fonts?.ready) {
      await fonts.ready.catch(() => void 0);
    }
  }
  observePrimaryContent() {
    this.teardownContentObserver();
    const primary = this.primaryContent();
    if (!primary || typeof ResizeObserver === "undefined") return;
    this.contentResizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(this.resizeRaf);
      this.resizeRaf = requestAnimationFrame(() => {
        this.syncClonesFromPrimary();
        this.render();
      });
    });
    this.contentResizeObserver.observe(primary);
  }
  teardownContentObserver() {
    this.contentResizeObserver?.disconnect();
    this.contentResizeObserver = null;
    cancelAnimationFrame(this.resizeRaf);
    this.resizeRaf = 0;
  }
  primaryContent() {
    return this.el.querySelector(`${partSelector(parts2.content)}[data-index="0"]`);
  }
  fillPrimaryContent(contentEl) {
    if (!this.items) return;
    const ssrPreview = this.el.querySelector(
      `${partSelector(corexPart("marquee", "ssr-preview"))}`
    );
    if (ssrPreview) {
      const liveItems = Array.from(
        ssrPreview.querySelectorAll(`:scope > ${partSelector(parts2.item)}`)
      );
      if (liveItems.length > 0) {
        liveItems.forEach((itemEl) => contentEl.appendChild(itemEl));
        return;
      }
    }
    this.fillCloneContent(contentEl);
  }
  fillCloneContent(contentEl) {
    if (!this.items) return;
    this.items.forEach((itemEl) => {
      contentEl.appendChild(itemEl.cloneNode(true));
    });
  }
  applyExplicitDuration(root) {
    const explicit = this.el.dataset.duration;
    if (explicit !== void 0 && explicit !== "") {
      root.style.setProperty("--marquee-duration", `${explicit}s`);
    }
  }
};

// hooks/marquee.ts
function readMarqueeProps(el) {
  return {
    id: el.id,
    ...specBind("marquee", el, SPEC_BINDINGS["marquee"]),
    translations: { root: getString(el, "ariaLabel") },
    duration: getNumber(el, "duration"),
    side: getString(el, "side"),
    speed: getNumber(el, "speed"),
    spacing: getString(el, "spacing"),
    autoFill: getBoolean(el, "autoFill"),
    pauseOnInteraction: getBoolean(el, "pauseOnInteraction"),
    defaultPlaying: !getBoolean(el, "defaultPaused"),
    delay: getNumber(el, "delay"),
    loopCount: getNumber(el, "loopCount"),
    reverse: getBoolean(el, "reverse")
  };
}
var MarqueeHook = zagHook({
  key: "marquee",
  scope: "marquee",
  commands: false,
  mount(hook, { dom: dom2, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const zag = new Marquee(el, {
      ...readMarqueeProps(el),
      onPlayingChange: (details) => {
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
              detail: { id: el.id, paused }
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
      }
    });
    zag.buildDom();
    dom2.add("corex:marquee:pause", () => zag.api.pause());
    dom2.add("corex:marquee:resume", () => zag.api.play());
    dom2.add("corex:marquee:toggle-pause", () => zag.api.togglePlaying());
    server.add("corex:marquee:pause", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.pause();
    });
    server.add("corex:marquee:resume", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.play();
    });
    server.add("corex:marquee:toggle-pause", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.togglePlaying();
    });
    return zag;
  },
  update(hook, zag) {
    zag.updateProps(readMarqueeProps(hook.el));
  }
});
export {
  MarqueeHook as Marquee,
  readMarqueeProps
};
