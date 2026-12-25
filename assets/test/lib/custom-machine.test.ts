import { describe, expect, it } from "vitest";
import { buildAnatomy, defineMachine } from "../../lib/custom-machine";
import { createMachine } from "@zag-js/core";
import type { Service } from "@zag-js/core";
import { VanillaMachine } from "@zag-js/vanilla";
import type { normalizeProps } from "@zag-js/vanilla";

type CustomSchema = {
  props: { id: string; open?: boolean; defaultOpen?: boolean };
  context: { open: boolean };
  state: "closed" | "open";
  event: { type: "OPEN" } | { type: "CLOSE" };
};

/**
 * A minimal Corex-owned machine, standing in for a component Zag does not
 * ship (Editable's composition is the real case). It is written the way a user
 * writes one: plain config, no per-callback annotations.
 */
const machine = createMachine<CustomSchema>({
  props: ({ props }) => ({ defaultOpen: false, ...props }),
  initialState: () => "closed",
  context: ({ bindable, prop }) => ({
    open: bindable(() => ({ defaultValue: prop("defaultOpen"), value: prop("open") })),
  }),
  states: {
    closed: { on: { OPEN: { target: "open", actions: ["setOpen"] } } },
    open: { on: { CLOSE: { target: "closed", actions: ["setOpen"] } } },
  },
  implementations: {
    actions: {
      setOpen: ({
        context,
        event,
      }: {
        context: { set: (k: string, v: unknown) => void };
        event: { type: string };
      }) => {
        context.set("open", event.type === "OPEN");
      },
    },
  },
});

type CustomApi = {
  readonly open: boolean;
  getRootProps: () => Record<string, unknown>;
};

function connect(service: Service<CustomSchema>, normalize: typeof normalizeProps): CustomApi {
  return {
    get open() {
      return Boolean(service.context.get("open"));
    },
    getRootProps: () =>
      normalize.element({
        "data-state": service.context.get("open") ? "open" : "closed",
      }) as Record<string, unknown>,
  };
}

describe("buildAnatomy", () => {
  it("builds data attributes in the Corex shape", () => {
    const parts = buildAnatomy({ scope: "editable", parts: ["root", "editTrigger"] });
    expect(parts.root?.attr).toBe("data-editable-root");
    expect(parts.editTrigger?.attr).toBe("data-editable-edit-trigger");
  });
});

describe("defineMachine", () => {
  it("starts the machine and renders the parts it owns", () => {
    const Base = defineMachine({
      hook: "Editable",
      machine,
      connect,
      anatomy: { scope: "editable", parts: ["root"] },
    });

    // A custom component owns `render`, exactly like a wrapped one.
    class Editable extends Base {
      render(): void {
        const root = this.queryPart({ attr: "data-editable-root" });
        if (root) this.spreadProps(root, this.api.getRootProps());
      }
    }

    const el = document.createElement("div");
    el.id = "ed";
    const root = document.createElement("div");
    root.setAttribute("data-editable-root", "ed");
    el.appendChild(root);

    const component = new Editable(el, { id: "ed", defaultOpen: false });
    component.init();

    expect(root.getAttribute("data-state")).toBe("closed");

    component.destroy();
  });

  it("mounts a machine that is not a Zag package", () => {
    // The base class only needs a Machine and a connect, which is what lets a
    // Corex-owned component reuse the whole hook runtime.
    const Custom = defineMachine({
      hook: "Custom",
      machine,
      connect,
      anatomy: { scope: "custom", parts: ["root"] },
    });

    const component = new Custom(document.createElement("div"), { id: "c" });

    expect(component.machine).toBeInstanceOf(VanillaMachine);
  });
});
