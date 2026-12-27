import {
  AnimationFrameInterval,
  Component,
  SPEC_BINDINGS,
  VanillaMachine,
  canPushEvent,
  clampValue,
  createAnatomy,
  createMachine,
  emitResponse,
  getBoolean,
  getDir,
  getNumber,
  getString,
  getStringList,
  idMatches,
  match,
  memo,
  mergeWithDefault,
  parseRespondTo,
  raf,
  readPayloadId,
  specBind,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

// ../node_modules/.pnpm/@zag-js+timer@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/timer/dist/timer.anatomy.mjs
var anatomy = createAnatomy("timer").parts("root", "area", "control", "item", "itemValue", "itemLabel", "actionTrigger", "separator");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+timer@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/timer/dist/timer.dom.mjs
var getAreaId = (ctx) => ctx.ids?.area ?? `${ctx.id}:area`;

// ../node_modules/.pnpm/@zag-js+timer@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/timer/dist/timer.connect.mjs
var defaultTranslations = { areaLabel: (time, formattedTime) => `${time.days} days ${formattedTime.hours}:${formattedTime.minutes}:${formattedTime.seconds}` };
var validActions = /* @__PURE__ */ new Set([
  "start",
  "pause",
  "resume",
  "reset",
  "restart"
]);
function connect(service, normalize) {
  const { state, send, computed, scope, prop } = service;
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const running = state.matches("running");
  const paused = state.matches("paused");
  const time = computed("time");
  const formattedTime = computed("formattedTime");
  function getActionTriggerState(props) {
    const { action } = props;
    if (!validActions.has(action)) throw new Error(`[zag-js] Invalid action: ${action}. Must be one of: ${Array.from(validActions).join(", ")}`);
    return {
      action,
      visible: !match(action, {
        start: () => running || paused,
        pause: () => !running,
        reset: () => !running && !paused,
        resume: () => !paused,
        restart: () => false
      })
    };
  }
  return {
    running,
    paused,
    time,
    formattedTime,
    progress: computed("progress"),
    start() {
      send({ type: "START" });
    },
    pause() {
      send({ type: "PAUSE" });
    },
    resume() {
      send({ type: "RESUME" });
    },
    reset() {
      send({ type: "RESET" });
    },
    restart() {
      send({ type: "RESTART" });
    },
    getRootProps() {
      return normalize.element({ ...parts.root.attrs(scope.id) });
    },
    getAreaProps() {
      return normalize.element({
        role: "timer",
        id: getAreaId(scope),
        "aria-label": translations.areaLabel?.(time, formattedTime),
        "aria-atomic": true,
        ...parts.area.attrs(scope.id)
      });
    },
    getControlProps() {
      return normalize.element({ ...parts.control.attrs(scope.id) });
    },
    getItemProps(props) {
      const value = time[props.type];
      return normalize.element({
        ...parts.item.attrs(scope.id),
        "data-type": props.type,
        style: { "--value": value }
      });
    },
    getItemLabelProps(props) {
      return normalize.element({
        ...parts.itemLabel.attrs(scope.id),
        "data-type": props.type
      });
    },
    getItemValueProps(props) {
      return normalize.element({
        ...parts.itemValue.attrs(scope.id),
        "data-type": props.type
      });
    },
    getSeparatorProps() {
      return normalize.element({
        "aria-hidden": true,
        ...parts.separator.attrs(scope.id)
      });
    },
    getActionTriggerState,
    getActionTriggerProps(props) {
      const actionTriggerState = getActionTriggerState(props);
      return normalize.button({
        ...parts.actionTrigger.attrs(scope.id),
        hidden: !actionTriggerState.visible,
        type: "button",
        onClick(event) {
          if (event.defaultPrevented) return;
          send({ type: props.action.toUpperCase() });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+timer@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/timer/dist/timer.utils.mjs
function getTargetMs(prop) {
  const targetMs = prop("targetMs");
  if (targetMs == null && prop("countdown")) return 0;
  return targetMs;
}
function getNextMs(currentMs, deltaMs, prop) {
  const step = roundToInterval(deltaMs, prop("interval"));
  const targetMs = getTargetMs(prop);
  if (prop("countdown")) {
    const next2 = currentMs - step;
    return targetMs != null ? Math.max(next2, targetMs) : next2;
  }
  const next = currentMs + step;
  return targetMs != null ? Math.min(next, targetMs) : next;
}
function hasReached(ms, prop) {
  const targetMs = getTargetMs(prop);
  if (targetMs == null) return false;
  return prop("countdown") ? ms <= targetMs : ms >= targetMs;
}
function msToTime(ms) {
  const time = Math.max(0, ms);
  const milliseconds = time % 1e3;
  const seconds = Math.floor(time / 1e3) % 60;
  const minutes = Math.floor(time / 6e4) % 60;
  const hours = Math.floor(time / 36e5) % 24;
  return {
    days: Math.floor(time / 864e5),
    hours,
    minutes,
    seconds,
    milliseconds
  };
}
function toPercent(value, minValue, maxValue) {
  const range = maxValue - minValue;
  if (range === 0) return 0;
  return (value - minValue) / range;
}
function padStart(num, size = 2) {
  return num.toString().padStart(size, "0");
}
function roundToInterval(value, interval) {
  return Math.floor(value / interval) * interval;
}
function formatTime(time) {
  const { days, hours, minutes, seconds } = time;
  return {
    days: padStart(days),
    hours: padStart(hours),
    minutes: padStart(minutes),
    seconds: padStart(seconds),
    milliseconds: padStart(time.milliseconds, 3)
  };
}
function validateProps(props) {
  const { startMs, targetMs, countdown, interval } = props;
  if (interval != null && (typeof interval !== "number" || interval <= 0)) throw new Error(`[timer] Invalid interval: ${interval}. Must be a positive number.`);
  if (startMs != null && (typeof startMs !== "number" || startMs < 0)) throw new Error(`[timer] Invalid startMs: ${startMs}. Must be a non-negative number.`);
  if (targetMs != null && (typeof targetMs !== "number" || targetMs < 0)) throw new Error(`[timer] Invalid targetMs: ${targetMs}. Must be a non-negative number.`);
  if (countdown && startMs != null && targetMs != null) {
    if (startMs <= targetMs) throw new Error(`[timer] Invalid countdown configuration: startMs (${startMs}) must be greater than targetMs (${targetMs}).`);
  }
  if (!countdown && startMs != null && targetMs != null) {
    if (startMs >= targetMs) throw new Error(`[timer] Invalid stopwatch configuration: startMs (${startMs}) must be less than targetMs (${targetMs}).`);
  }
  if (countdown && targetMs == null && startMs != null && startMs <= 0) throw new Error(`[timer] Invalid countdown configuration: startMs (${startMs}) must be greater than 0 when no targetMs is provided.`);
}

// ../node_modules/.pnpm/@zag-js+timer@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/timer/dist/timer.machine.mjs
var machine = createMachine({
  props({ props }) {
    validateProps(props);
    return {
      interval: 1e3,
      startMs: 0,
      ...props
    };
  },
  initialState({ prop }) {
    return prop("autoStart") ? "running" : "idle";
  },
  context({ prop, bindable }) {
    return { currentMs: bindable(() => ({ defaultValue: prop("startMs") })) };
  },
  watch({ track, send, prop }) {
    track([() => prop("startMs")], () => {
      send({ type: "RESTART" });
    });
  },
  on: { RESTART: {
    target: "running:temp",
    actions: ["resetTime"]
  } },
  computed: {
    time: ({ context }) => msToTime(context.get("currentMs")),
    formattedTime: ({ computed }) => formatTime(computed("time")),
    progress: memo(({ context, prop }) => [
      context.get("currentMs"),
      prop("startMs"),
      getTargetMs(prop)
    ], ([currentMs, startMs, targetMs]) => {
      if (targetMs == null) return 0;
      return clampValue(toPercent(currentMs, startMs, targetMs), 0, 1);
    })
  },
  states: {
    idle: { on: {
      START: [{
        guard: "hasReachedTarget",
        target: "running",
        actions: ["resetTime"]
      }, { target: "running" }],
      RESET: { actions: ["resetTime"] }
    } },
    "running:temp": {
      effects: ["waitForNextTick"],
      on: { CONTINUE: { target: "running" } }
    },
    running: {
      effects: ["keepTicking"],
      on: {
        PAUSE: { target: "paused" },
        TICK: [{
          guard: "willReachTarget",
          target: "idle",
          actions: [
            "updateTime",
            "invokeOnTick",
            "invokeOnComplete"
          ]
        }, { actions: ["updateTime", "invokeOnTick"] }],
        RESET: {
          target: "idle",
          actions: ["resetTime"]
        }
      }
    },
    paused: { on: {
      RESUME: { target: "running" },
      RESET: {
        target: "idle",
        actions: ["resetTime"]
      }
    } }
  },
  implementations: {
    effects: {
      keepTicking({ prop, send }) {
        const interval = AnimationFrameInterval.create();
        interval.start(prop("interval"), (deltaMs) => send({
          type: "TICK",
          deltaMs
        }));
        return interval.cancel;
      },
      waitForNextTick({ send }) {
        return raf(() => send({ type: "CONTINUE" }));
      }
    },
    actions: {
      updateTime({ context, prop, event }) {
        context.set("currentMs", getNextMs(context.get("currentMs"), event.deltaMs, prop));
      },
      resetTime({ context, prop }) {
        context.set("currentMs", prop("startMs") ?? 0);
      },
      invokeOnTick({ context, prop, computed }) {
        prop("onTick")?.({
          value: context.get("currentMs"),
          time: computed("time"),
          formattedTime: computed("formattedTime")
        });
      },
      invokeOnComplete({ prop }) {
        prop("onComplete")?.();
      }
    },
    guards: {
      hasReachedTarget: ({ context, prop }) => hasReached(context.get("currentMs"), prop),
      willReachTarget: ({ context, prop, event }) => hasReached(getNextMs(context.get("currentMs"), event.deltaMs, prop), prop)
    }
  }
});

// components/timer.ts
function collapseStartIndex(vals) {
  const rec = (idx) => {
    if (idx > 2) return idx;
    const restAfter = vals.length - idx;
    if (idx < 3 && vals[idx] === 0 && restAfter > 2) {
      return rec(idx + 1);
    }
    return idx;
  };
  return rec(0);
}
function computeItemHidden(root, time) {
  const types = ["days", "hours", "minutes", "seconds"];
  const vals = [time.days, time.hours, time.minutes, time.seconds].map(Number);
  const segments = getStringList(root, "segments");
  const countdown = root.dataset.countdown === "true";
  const collapseRaw = root.dataset.collapseLeadingZeros;
  if (segments && segments.length > 0) {
    return types.map((t) => !segments.includes(t));
  }
  if (collapseRaw === "false") {
    return [false, false, false, false];
  }
  if (collapseRaw === "true" || collapseRaw !== "false" && countdown) {
    const start = collapseStartIndex(vals);
    return types.map((_, i) => i < start);
  }
  return [false, false, false, false];
}
function applyTimerItemVisibility(root, api) {
  const hidden = computeItemHidden(root, api.time);
  const types = ["days", "hours", "minutes", "seconds"];
  const hostId = root.id;
  types.forEach((type, i) => {
    const segmentEl = root.querySelector(`[data-timer-segment][data-type="${type}"]`);
    if (segmentEl) {
      if (hidden[i]) {
        segmentEl.setAttribute("hidden", "");
      } else {
        segmentEl.removeAttribute("hidden");
      }
    }
    const itemEl = root.querySelector(`[data-timer-item][data-type="${type}"]`);
    if (itemEl) {
      if (hidden[i]) {
        itemEl.setAttribute("hidden", "");
        itemEl.setAttribute("aria-hidden", "true");
      } else {
        itemEl.removeAttribute("hidden");
        itemEl.setAttribute("aria-hidden", "false");
      }
    }
  });
  for (let k = 0; k < 3; k++) {
    const sepId = `timer:${hostId}:sep:${k}`;
    const sepEl = root.querySelector(`[id="${CSS.escape(sepId)}"]`);
    if (sepEl) {
      if (hidden[k]) {
        sepEl.setAttribute("hidden", "");
      } else {
        sepEl.removeAttribute("hidden");
      }
    }
  }
}
var parts2 = anatomy.build();
var Timer = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, withSpecIds("timer", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const areaEl = this.queryPart(parts2.area);
    if (areaEl) this.spreadProps(areaEl, this.api.getAreaProps());
    const controlEl = this.queryPart(parts2.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());
    const timeParts = ["days", "hours", "minutes", "seconds"];
    timeParts.forEach((type) => {
      const itemEl = this.el.querySelector(`[data-timer-item][data-type="${type}"]`);
      if (itemEl) {
        this.spreadProps(itemEl, this.api.getItemProps({ type }));
        if (type === "days") {
          const days = Number(this.api.time.days);
          if (days > 99) {
            itemEl.setAttribute("data-plain", String(days));
          } else {
            itemEl.removeAttribute("data-plain");
          }
        }
      }
      const labelEl = this.el.querySelector(
        `[data-timer-item-label][data-type="${type}"]`
      );
      if (labelEl) {
        this.spreadProps(labelEl, this.api.getItemLabelProps({ type }));
      }
    });
    this.el.querySelectorAll("[data-timer-separator]").forEach((separatorEl) => {
      this.spreadProps(separatorEl, this.api.getSeparatorProps());
    });
    const actions = ["start", "pause", "resume", "reset"];
    actions.forEach((action) => {
      const triggerEl = this.el.querySelector(
        `[data-timer-action-trigger][data-action="${action}"]`
      );
      if (triggerEl)
        this.spreadProps(
          triggerEl,
          this.api.getActionTriggerProps({ action })
        );
    });
    applyTimerItemVisibility(this.el, this.api);
  }
};

// hooks/timer.ts
function machineState(api) {
  return {
    running: api.running,
    paused: api.paused,
    progress: api.progress,
    time: api.time,
    formattedTime: api.formattedTime
  };
}
function parseTimerTranslations(el) {
  const raw = el.dataset.translation;
  if (!raw) return void 0;
  try {
    const o = JSON.parse(raw);
    if (typeof o.areaLabel === "string" && o.areaLabel.length > 0) {
      const label = o.areaLabel;
      return { areaLabel: () => label };
    }
  } catch {
    return void 0;
  }
  return void 0;
}
function readIdentityRaw(el) {
  return {
    startMs: el.dataset.startMs,
    targetMs: el.dataset.targetMs,
    countdown: el.dataset.countdown,
    interval: el.dataset.interval
  };
}
function buildTimerCallbacks(el, pushEvent, canPush) {
  return {
    onTick: (details) => {
      const eventName = getString(el, "onTick");
      if (eventName && canPush()) {
        pushEvent(eventName, {
          value: details.value,
          time: details.time,
          formattedTime: details.formattedTime,
          id: el.id
        });
      }
      const eventNameClient = getString(el, "onTickClient");
      if (eventNameClient) {
        el.dispatchEvent(
          new CustomEvent(eventNameClient, {
            bubbles: true,
            detail: {
              id: el.id,
              value: details.value,
              time: details.time,
              formattedTime: details.formattedTime
            }
          })
        );
      }
    },
    onComplete: () => {
      const eventName = getString(el, "onComplete");
      if (eventName && canPush()) {
        pushEvent(eventName, { id: el.id });
      }
      const eventNameClient = getString(el, "onCompleteClient");
      if (eventNameClient) {
        el.dispatchEvent(
          new CustomEvent(eventNameClient, {
            bubbles: true,
            detail: { id: el.id }
          })
        );
      }
    }
  };
}
function timerParts(root) {
  return Array.from(root.querySelectorAll("*")).filter(
    (node) => Array.from(node.attributes).some((attr) => attr.name.startsWith("data-timer-"))
  );
}
function syncTimerDir(el) {
  const dir = getDir(el);
  if (dir) {
    el.setAttribute("dir", dir);
    timerParts(el).forEach((node) => {
      node.setAttribute("dir", dir);
    });
  } else {
    el.removeAttribute("dir");
    timerParts(el).forEach((node) => {
      if (node.hasAttribute("dir")) node.removeAttribute("dir");
    });
  }
}
function buildTimerProps(el, pushEvent, canPush) {
  return {
    id: el.id,
    ...specBind("timer", el, SPEC_BINDINGS["timer"]),
    translations: parseTimerTranslations(el),
    ...buildTimerCallbacks(el, pushEvent, canPush)
  };
}
var TimerHook = zagHook({
  key: "timer",
  scope: "timer",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const identity = readIdentityRaw(el);
    hook.lastStartMsRaw = identity.startMs;
    hook.lastTargetMsRaw = identity.targetMs;
    hook.lastCountdownRaw = identity.countdown;
    hook.lastIntervalRaw = identity.interval;
    const zag = new Timer(el, buildTimerProps(el, pushEvent, canPush));
    syncTimerDir(el);
    const emitState = (respondTo) => {
      const snapshot = machineState(zag.api);
      emitResponse({
        respondTo,
        canPushServer: canPush(),
        pushEvent,
        serverEventName: "corex:timer:state-response",
        serverPayload: { id: el.id, ...snapshot },
        el,
        domEventName: "corex:timer:state",
        domDetail: { id: el.id, ...snapshot }
      });
    };
    dom.add("corex:timer:start", () => {
      zag.api.start();
    });
    dom.add("corex:timer:pause", () => {
      zag.api.pause();
    });
    dom.add("corex:timer:resume", () => {
      zag.api.resume();
    });
    dom.add("corex:timer:reset", () => {
      zag.api.reset();
    });
    dom.add("corex:timer:restart", () => {
      zag.api.restart();
    });
    dom.add("corex:timer:state", (event) => {
      emitState(parseRespondTo(event.detail));
    });
    server.add("corex:timer:start", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.start();
    });
    server.add("corex:timer:pause", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.pause();
    });
    server.add("corex:timer:resume", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.resume();
    });
    server.add("corex:timer:reset", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.reset();
    });
    server.add("corex:timer:restart", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.restart();
    });
    server.add("corex:timer:state", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitState(parseRespondTo(payload));
    });
    return zag;
  },
  update(hook, zag) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const patch = {
      id: el.id,
      ...specBind("timer", el, SPEC_BINDINGS["timer"]),
      translations: parseTimerTranslations(el),
      ...buildTimerCallbacks(el, pushEvent, canPush)
    };
    delete patch.autoStart;
    const startMsRaw = el.dataset.startMs;
    if (startMsRaw !== hook.lastStartMsRaw) {
      patch.startMs = getNumber(el, "startMs");
      hook.lastStartMsRaw = startMsRaw;
    } else {
      delete patch.startMs;
    }
    const targetMsRaw = el.dataset.targetMs;
    if (targetMsRaw !== hook.lastTargetMsRaw) {
      patch.targetMs = getNumber(el, "targetMs");
      hook.lastTargetMsRaw = targetMsRaw;
    } else {
      delete patch.targetMs;
    }
    const countdownRaw = el.dataset.countdown;
    if (countdownRaw !== hook.lastCountdownRaw) {
      patch.countdown = getBoolean(el, "countdown");
      hook.lastCountdownRaw = countdownRaw;
    } else {
      delete patch.countdown;
    }
    const intervalRaw = el.dataset.interval;
    if (intervalRaw !== hook.lastIntervalRaw) {
      patch.interval = getNumber(el, "interval");
      hook.lastIntervalRaw = intervalRaw;
    } else {
      delete patch.interval;
    }
    syncTimerDir(el);
    zag.updateProps(patch);
  }
});
export {
  TimerHook as Timer,
  parseTimerTranslations
};
