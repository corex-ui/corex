import "./chunks/chunk-WHJHXKLB.mjs";
import {
  Component,
  SPEC_BINDINGS,
  VanillaMachine,
  canPushEvent,
  corexPart,
  createAnatomy,
  createMachine,
  createSharedMutationObserver,
  createValueEmitter,
  getString,
  idMatches,
  notifyChange,
  parseRespondTo,
  partSelector,
  readPayloadId,
  specBind,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+avatar@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/avatar/dist/avatar.anatomy.mjs
var anatomy = createAnatomy("avatar").parts("root", "image", "fallback");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+avatar@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/avatar/dist/avatar.connect.mjs
function connect(service, normalize) {
  const { send, prop, scope } = service;
  const status = getStatus(service);
  const loaded = status === "loaded";
  function getRootState() {
    return { status };
  }
  return {
    status,
    loaded,
    setLoaded() {
      send({
        type: "img.loaded",
        src: "api"
      });
    },
    setError() {
      send({
        type: "img.error",
        src: "api"
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-status": rootState.status
      });
    },
    getImageProps() {
      return normalize.img({
        ...parts.image.attrs(scope.id),
        hidden: !loaded,
        dir: prop("dir"),
        "data-state": loaded ? "visible" : "hidden",
        onLoad() {
          send({
            type: "img.loaded",
            src: "element"
          });
        },
        onError() {
          send({
            type: "img.error",
            src: "element"
          });
        }
      });
    },
    getFallbackProps() {
      return normalize.element({
        ...parts.fallback.attrs(scope.id),
        dir: prop("dir"),
        hidden: loaded,
        "data-state": loaded ? "hidden" : "visible"
      });
    }
  };
}
function getStatus(service) {
  const { state } = service;
  if (state.matches("error")) return "error";
  if (state.matches("loaded")) return "loaded";
  return "loading";
}

// ../node_modules/.pnpm/@zag-js+avatar@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/avatar/dist/avatar.dom.mjs
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getImageEl = (ctx) => ctx.query(ctx.selector(parts.image));

// ../node_modules/.pnpm/@zag-js+avatar@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/avatar/dist/avatar.machine.mjs
var imageObserver = /* @__PURE__ */ createSharedMutationObserver({
  childList: true,
  subtree: true,
  attributeFilter: ["src", "srcset"]
});
var machine = createMachine({
  initialState() {
    return "loading";
  },
  effects: ["trackImage"],
  on: {
    "src.change": { target: "loading" },
    "img.unmount": { target: "error" }
  },
  states: {
    loading: {
      entry: ["checkImageStatus"],
      on: {
        "img.loaded": {
          target: "loaded",
          actions: ["invokeOnLoad"]
        },
        "img.error": {
          target: "error",
          actions: ["invokeOnError"]
        }
      }
    },
    error: { on: { "img.loaded": {
      target: "loaded",
      actions: ["invokeOnLoad"]
    } } },
    loaded: { on: { "img.error": {
      target: "error",
      actions: ["invokeOnError"]
    } } }
  },
  implementations: {
    actions: {
      invokeOnLoad({ prop }) {
        prop("onStatusChange")?.({ status: "loaded" });
      },
      invokeOnError({ prop }) {
        prop("onStatusChange")?.({ status: "error" });
      },
      checkImageStatus({ send, scope, prop }) {
        const imageEl = getImageEl(scope);
        if (!imageEl?.complete) {
          prop("onStatusChange")?.({ status: "loading" });
          return;
        }
        send({
          type: hasLoaded(imageEl) ? "img.loaded" : "img.error",
          src: "ssr"
        });
      }
    },
    effects: { trackImage({ send, scope }) {
      const rootEl = getRootEl(scope);
      if (!rootEl) return;
      let imageEl = getImageEl(scope);
      return imageObserver.observe(rootEl, (records) => {
        const nextEl = getImageEl(scope);
        const prevEl = imageEl;
        imageEl = nextEl;
        if (!nextEl) {
          if (prevEl) send({ type: "img.unmount" });
          return;
        }
        const srcChanged = records.some((record) => record.type === "attributes" && record.target === nextEl);
        if (nextEl !== prevEl || srcChanged) send({ type: "src.change" });
      });
    } }
  }
});
function hasLoaded(image) {
  return image.complete && image.naturalWidth !== 0 && image.naturalHeight !== 0;
}

// components/avatar.ts
var parts2 = anatomy.build();
var Avatar = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("avatar", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const imageEl = this.queryPart(parts2.image);
    if (imageEl) this.spreadProps(imageEl, this.api.getImageProps());
    const fallbackEl = this.queryPart(parts2.fallback);
    if (fallbackEl) this.spreadProps(fallbackEl, this.api.getFallbackProps());
    const skeletonEl = this.queryPart(corexPart("avatar", "skeleton"));
    if (skeletonEl) {
      const state = this.machine.service.state;
      const loaded = state.matches("loaded");
      const error = state.matches("error");
      skeletonEl.hidden = loaded || error;
      skeletonEl.setAttribute("data-state", loaded || error ? "hidden" : "visible");
    }
  }
};

// hooks/avatar.ts
var avatarParts = anatomy.build();
function setAvatarSrc(root, src) {
  const image = root.querySelector(partSelector(avatarParts.image));
  if (!image) return;
  if (src === "") image.removeAttribute("src");
  else image.src = src;
}
function statusPayload(el, details) {
  return { id: el.id, status: details.status };
}
var AvatarHook = zagHook({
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
      dir: getString(el, "dir"),
      onStatusChange: (details) => {
        const flat = statusPayload(el, details);
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: flat,
          serverEventName: getString(el, "onStatusChange"),
          clientEventName: getString(el, "onStatusChangeClient")
        });
      }
    });
    hook.lastSrc = initialSrc;
    const emitLoaded = createValueEmitter(
      { el, pushEvent, canPushServer: canPush },
      {
        getPayload: () => ({ id: el.id, loaded: zag.api.loaded }),
        serverEventName: "corex:avatar:loaded-response",
        domEventName: "corex:avatar:loaded"
      }
    );
    dom.add("corex:avatar:set-src", (event) => {
      const next = event.detail?.src;
      if (typeof next !== "string") return;
      setAvatarSrc(el, next);
      hook.lastSrc = next;
      el.dataset.src = next;
    });
    dom.add("corex:avatar:loaded", (event) => {
      emitLoaded(parseRespondTo(event.detail));
    });
    server.add("corex:avatar:set-src", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      setAvatarSrc(el, payload.src);
      hook.lastSrc = payload.src;
      el.dataset.src = payload.src;
    });
    server.add("corex:avatar:loaded", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitLoaded(parseRespondTo(payload));
    });
    return zag;
  },
  update(hook, zag) {
    const src = getString(hook.el, "src");
    const dir = getString(hook.el, "dir");
    zag.updateProps({
      ...dir !== void 0 ? { dir } : {}
    });
    if (src !== void 0 && src !== hook.lastSrc) {
      setAvatarSrc(hook.el, src);
      hook.lastSrc = src;
    }
    if (src === void 0 && hook.lastSrc !== void 0) {
      setAvatarSrc(hook.el, "");
      hook.lastSrc = void 0;
    }
  }
});
export {
  AvatarHook as Avatar,
  statusPayload
};
