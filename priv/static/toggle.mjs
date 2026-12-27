import {
  Component,
  VanillaMachine,
  canPushEvent,
  createAnatomy,
  createMachine,
  dataAttr,
  getString,
  notifyChange,
  withSpecIds,
  zagHook
} from "./chunks/chunk-RBNUBLEI.mjs";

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
    return new VanillaMachine(machine, withSpecIds("toggle", props));
  }
  initApi() {
    return this.zagConnect(connect);
  }
  render() {
    const rootEl = this.queryPart(parts2.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());
    const indicatorEl = this.queryPart(parts2.indicator, { root: rootEl, direct: true });
    if (indicatorEl) {
      this.spreadProps(indicatorEl, this.api.getIndicatorProps());
    }
  }
};

// hooks/toggle.ts
function pressedChangePayload(el, pressed) {
  return {
    id: el.id,
    pressed
  };
}
var ToggleHook = zagHook({
  scope: "toggle",
  key: "toggle",
  component: Toggle,
  props(el, hook) {
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    return {
      onPressedChange: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: pressedChangePayload(el, details.pressed),
          serverEventName: getString(el, "onPressedChange"),
          clientEventName: getString(el, "onPressedChangeClient")
        });
      }
    };
  }
});
export {
  ToggleHook as Toggle,
  pressedChangePayload
};
