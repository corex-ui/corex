import {
  AnimationFrame,
  Timeout,
  VanillaMachine,
  createMachine,
  getComputedStyle,
  getEventTarget,
  getWindow,
  nextTick,
  normalizeProps,
  raf,
  setStyle
} from "./chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+presence@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/presence/dist/presence.connect.mjs
function connect(service, _normalize) {
  const { state, send, context } = service;
  const present = state.matches("mounted", "unmountSuspended");
  return {
    skip: !context.get("initial"),
    present,
    setNode(node) {
      if (!node) return;
      send({
        type: "NODE.SET",
        node
      });
    },
    unmount() {
      send({ type: "UNMOUNT" });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+presence@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/presence/dist/presence.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      ...props,
      present: !!props.present
    };
  },
  initialState({ prop }) {
    return prop("present") ? "mounted" : "unmounted";
  },
  refs() {
    return {
      node: null,
      styles: null,
      unmountFrame: AnimationFrame.create(),
      prevAnimationFrame: AnimationFrame.create()
    };
  },
  context({ bindable }) {
    return {
      unmountAnimationName: bindable(() => ({ defaultValue: null })),
      prevAnimationName: bindable(() => ({ defaultValue: null })),
      present: bindable(() => ({ defaultValue: false })),
      initial: bindable(() => ({
        sync: true,
        defaultValue: false
      }))
    };
  },
  exit: ["cancelFrames", "cleanupNode"],
  watch({ track, prop, send }) {
    track([() => prop("present")], () => {
      send({ type: "PRESENCE.CHANGED" });
    });
  },
  on: {
    "NODE.SET": { actions: ["setupNode"] },
    "PRESENCE.CHANGED": { actions: ["setInitial", "syncPresence"] }
  },
  states: {
    mounted: {
      effects: ["trackEnterAnimation"],
      on: {
        UNMOUNT: {
          target: "unmounted",
          actions: ["clearPrevAnimationName", "invokeOnExitComplete"]
        },
        "UNMOUNT.SUSPEND": { target: "unmountSuspended" }
      }
    },
    unmountSuspended: {
      effects: ["trackExitAnimation"],
      on: {
        MOUNT: {
          target: "mounted",
          actions: ["setPrevAnimationName"]
        },
        UNMOUNT: {
          target: "unmounted",
          actions: ["clearPrevAnimationName", "invokeOnExitComplete"]
        }
      }
    },
    unmounted: { on: { MOUNT: {
      target: "mounted",
      actions: ["setPrevAnimationName"]
    } } }
  },
  implementations: {
    actions: {
      setInitial: ({ context }) => {
        if (context.get("initial")) return;
        queueMicrotask(() => {
          context.set("initial", true);
        });
      },
      invokeOnExitComplete: ({ prop, refs }) => {
        prop("onExitComplete")?.();
        const node = refs.get("node");
        if (!node) return;
        const event = new (getWindow(node)).CustomEvent("exitcomplete", { bubbles: false });
        node.dispatchEvent(event);
      },
      setupNode: ({ refs, event }) => {
        if (refs.get("node") === event.node) return;
        refs.set("node", event.node);
        refs.set("styles", getComputedStyle(event.node));
      },
      cancelFrames: ({ refs }) => {
        refs.get("unmountFrame").cancel();
        refs.get("prevAnimationFrame").cancel();
      },
      cleanupNode: ({ refs }) => {
        refs.set("node", null);
        refs.set("styles", null);
      },
      syncPresence: ({ context, refs, send, prop }) => {
        const presentProp = prop("present");
        if (presentProp) return send({
          type: "MOUNT",
          src: "presence.changed"
        });
        const node = refs.get("node");
        if (!presentProp && node?.ownerDocument.visibilityState === "hidden") return send({
          type: "UNMOUNT",
          src: "visibilitychange"
        });
        refs.get("unmountFrame").request(() => {
          if (prop("present")) return;
          const animationName = getAnimationName(refs.get("styles"));
          context.set("unmountAnimationName", animationName);
          if (animationName === "none" || animationName === context.get("prevAnimationName") || refs.get("styles")?.display === "none" || refs.get("styles")?.animationDuration === "0s" || !hasRunningAnimation(refs.get("node"), animationName)) send({
            type: "UNMOUNT",
            src: "presence.changed"
          });
          else send({ type: "UNMOUNT.SUSPEND" });
        });
      },
      setPrevAnimationName: ({ context, refs }) => {
        refs.get("prevAnimationFrame").request(() => {
          context.set("prevAnimationName", getAnimationName(refs.get("styles")));
        });
      },
      clearPrevAnimationName: ({ context }) => {
        context.set("prevAnimationName", null);
      }
    },
    effects: {
      trackEnterAnimation: ({ context, refs, prop }) => {
        if (!prop("onEnterComplete") || !context.get("initial")) return;
        let cancel;
        const track = () => {
          cancel = raf(() => {
            const node = refs.get("node");
            if (!node || !node.isConnected) {
              track();
              return;
            }
            const styles = getComputedStyle(node);
            if (getAnimationName(styles) === "none" || styles.display === "none" || styles.animationDuration === "0s") {
              prop("onEnterComplete")?.();
              return;
            }
            const cleanup = () => {
              node.removeEventListener("animationend", onSettle);
              node.removeEventListener("animationcancel", onSettle);
            };
            const onSettle = (event) => {
              if (getEventTarget(event) !== node || !prop("present") || hasRunningCssAnimation(node)) return;
              cleanup();
              prop("onEnterComplete")?.();
            };
            node.addEventListener("animationend", onSettle);
            node.addEventListener("animationcancel", onSettle);
            return cleanup;
          });
        };
        track();
        return () => cancel?.();
      },
      trackExitAnimation: ({ context, refs, send, prop }) => {
        const node = refs.get("node");
        if (!node) return;
        const onStart = (event) => {
          if (getEventTarget(event) === node) context.set("prevAnimationName", getAnimationName(refs.get("styles")));
        };
        const onEnd = (event) => {
          const animationName = getAnimationName(refs.get("styles"));
          if (getEventTarget(event) === node && animationName === context.get("unmountAnimationName") && !prop("present") && !hasRunningCssAnimation(node)) send({
            type: "UNMOUNT",
            src: "animationend"
          });
        };
        const onCancel = (event) => {
          if (getEventTarget(event) === node && !prop("present") && !hasRunningCssAnimation(node)) send({
            type: "UNMOUNT",
            src: "animationcancel"
          });
        };
        const onAnimationCancel = () => {
          if (!prop("present") && !hasRunningCssAnimation(node)) send({
            type: "UNMOUNT",
            src: "animationcancel"
          });
        };
        const animations = getCssAnimations(node);
        animations.forEach((animation) => animation.addEventListener("cancel", onAnimationCancel));
        node.addEventListener("animationstart", onStart);
        node.addEventListener("animationcancel", onCancel);
        node.addEventListener("animationend", onEnd);
        const cleanupStyles = setStyle(node, { animationFillMode: "forwards" });
        const exitTimeout = Timeout.create();
        const duration = getExitDuration(refs.get("styles"));
        if (duration != null) exitTimeout.start(duration, () => send({
          type: "UNMOUNT",
          src: "timeout"
        }));
        return () => {
          exitTimeout.cancel();
          animations.forEach((animation) => animation.removeEventListener("cancel", onAnimationCancel));
          node.removeEventListener("animationstart", onStart);
          node.removeEventListener("animationcancel", onCancel);
          node.removeEventListener("animationend", onEnd);
          nextTick(() => cleanupStyles());
        };
      }
    }
  }
});
function getAnimationName(styles) {
  return styles?.animationName || "none";
}
function supportsAnimations(node) {
  return typeof node.getAnimations === "function";
}
function isCssAnimation(animation) {
  return "animationName" in animation;
}
function isRunning(animation) {
  return animation.playState === "running";
}
function getCssAnimations(node) {
  if (!supportsAnimations(node)) return [];
  return node.getAnimations().filter(isCssAnimation);
}
function hasRunningCssAnimation(node) {
  return getCssAnimations(node).some(isRunning);
}
function hasRunningAnimation(node, animationName) {
  if (!node || !supportsAnimations(node)) return true;
  const names = animationName.split(",").map((name) => name.trim());
  return node.getAnimations().some((animation) => {
    if (!isRunning(animation)) return false;
    return !isCssAnimation(animation) || names.includes(animation.animationName);
  });
}
var EXIT_BUFFER_MS = 50;
function getExitDuration(styles) {
  if (!styles) return;
  const durations = parseTimes(styles.animationDuration);
  const delays = parseTimes(styles.animationDelay);
  const counts = (styles.animationIterationCount || "1").split(",").map((v) => Number.parseFloat(v) || 1);
  let max = 0;
  for (let i = 0; i < durations.length; i++) {
    const total = (delays[i % delays.length] ?? 0) + durations[i] * counts[i % counts.length];
    max = Math.max(max, total);
  }
  return max + EXIT_BUFFER_MS;
}
function parseTimes(value) {
  if (!value) return [0];
  return value.split(",").map((v) => {
    const n = Number.parseFloat(v);
    if (Number.isNaN(n)) return 0;
    return v.trim().endsWith("ms") ? n : n * 1e3;
  });
}

// lib/presence.ts
var handles = /* @__PURE__ */ new WeakMap();
function stripHiddenFromProps(props) {
  const next = { ...props };
  delete next.hidden;
  return next;
}
function usesPresence(el) {
  const animation = el.dataset.animation ?? "instant";
  return animation !== "instant";
}
function syncPresence(node, present) {
  let handle = handles.get(node);
  if (!handle) {
    const service = new VanillaMachine(machine, {
      present
    });
    service.start();
    const api = connect(service.service, normalizeProps);
    api.setNode(node);
    const unsubscribe = service.subscribe(() => {
      const next = handles.get(node);
      if (!next) return;
      next.api = connect(service.service, normalizeProps);
      applyPresence(node, next.api, next.present);
    });
    handle = { machine: service, api, unsubscribe, present };
    handles.set(node, handle);
  } else if (handle.present !== present) {
    handle.present = present;
    handle.machine.updateProps({ present });
    handle.api = connect(handle.machine.service, normalizeProps);
  }
  applyPresence(node, handle.api, present);
  return handle.api;
}
function applyPresence(node, api, present) {
  node.hidden = !api.present;
  if (api.skip) {
    node.removeAttribute("data-state");
    return;
  }
  node.dataset.state = present ? "open" : "closed";
}

export {
  stripHiddenFromProps,
  usesPresence,
  syncPresence
};
