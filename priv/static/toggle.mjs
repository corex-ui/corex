import {
  bindProps,
  readUpdatedProps
} from "./chunks/chunk-DZOOJE2X.mjs";
import "./chunks/chunk-SI5TSDRV.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId,
  readPayloadPressed
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  Component,
  VanillaMachine,
  canPushEvent,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  getBoolean,
  getDir,
  getString
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+toggle@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toggle/dist/toggle.anatomy.mjs
var anatomy = createAnatomy("toggle", ["root", "indicator"]);
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+toggle@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toggle/dist/toggle.connect.mjs
function connect(service, normalize) {
  const { context, prop, send, scope } = service;
  const pressed = context.get("pressed");
  const disabled = !!prop("disabled");
  function getRootState() {
    return {
      pressed,
      disabled
    };
  }
  return {
    pressed,
    disabled,
    setPressed(value) {
      send({
        type: "PRESS.SET",
        value
      });
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        type: "button",
        ...parts.root.attrs(scope.id),
        disabled: rootState.disabled,
        "aria-pressed": rootState.pressed,
        "data-pressed": dataAttr(rootState.pressed),
        "data-disabled": dataAttr(rootState.disabled),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (rootState.disabled) return;
          send({ type: "PRESS.TOGGLE" });
        }
      });
    },
    getIndicatorProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.indicator.attrs(scope.id),
        "data-disabled": dataAttr(rootState.disabled),
        "data-pressed": dataAttr(rootState.pressed)
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+toggle@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/toggle/dist/toggle.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      defaultPressed: false,
      ...props
    };
  },
  context({ prop, bindable }) {
    return { pressed: bindable(() => ({
      value: prop("pressed"),
      defaultValue: prop("defaultPressed"),
      onChange(value) {
        prop("onPressedChange")?.({ pressed: value });
      }
    })) };
  },
  initialState() {
    return "idle";
  },
  on: {
    "PRESS.TOGGLE": { actions: ["togglePressed"] },
    "PRESS.SET": { actions: ["setPressed"] }
  },
  states: { idle: {} },
  implementations: { actions: {
    togglePressed({ context }) {
      context.set("pressed", !context.get("pressed"));
    },
    setPressed({ context, event }) {
      context.set("pressed", event.value);
    }
  } }
});

// components/toggle.ts
var parts2 = anatomy.build();
var Toggle = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());
    rootEl.setAttribute("data-state", this.api.pressed ? "on" : "off");
    const indicatorEl = this.queryPart(parts2.indicator, { root: rootEl, direct: true });
    if (indicatorEl) {
      this.spreadProps(indicatorEl, this.api.getIndicatorProps());
      indicatorEl.setAttribute("data-state", this.api.pressed ? "on" : "off");
    }
  }
};

// hooks/toggle.ts
var BINDINGS = {
  bindings: [{ prop: "pressed", attr: "pressed", defaultAttr: "defaultPressed", kind: "boolean" }]
};
function pressedChangePayload(el, pressed) {
  return {
    id: el.id,
    pressed
  };
}
var ToggleHook = createZagLiveHook({
  key: "toggle",
  controlledKeys: ["pressed"],
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const toggle = new Toggle(el, {
      id: el.id,
      ...bindProps(el, BINDINGS),
      disabled: getBoolean(el, "disabled"),
      dir: getDir(el),
      onPressedChange: (details) => {
        const pressed = details.pressed;
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: pressedChangePayload(el, pressed),
          serverEventName: getString(el, "onPressedChange"),
          clientEventName: getString(el, "onPressedChangeClient")
        });
      }
    });
    dom.add("corex:toggle:set-pressed", (event) => {
      const p = event.detail?.pressed;
      if (typeof p === "boolean") toggle.api.setPressed(p);
    });
    dom.add("corex:toggle:toggle-pressed", () => {
      toggle.api.setPressed(!toggle.api.pressed);
    });
    server.add("toggle_set_pressed", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      const pressed = readPayloadPressed(payload);
      if (typeof pressed === "boolean") toggle.api.setPressed(pressed);
    });
    server.add("toggle_toggle_pressed", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      toggle.api.setPressed(!toggle.api.pressed);
    });
    server.add("toggle_pressed", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      if (!canPush()) return;
      hook.pushEvent("toggle_pressed_response", {
        id: el.id,
        value: toggle.api.pressed
      });
    });
    return toggle;
  },
  update(hook, toggle) {
    const pressedPatch = readUpdatedProps(hook.el, BINDINGS, hook.beforeAttrs);
    toggle.updateProps({
      id: hook.el.id,
      ...pressedPatch,
      disabled: getBoolean(hook.el, "disabled"),
      dir: getDir(hook.el)
    });
  }
});
export {
  ToggleHook as Toggle,
  pressedChangePayload
};
