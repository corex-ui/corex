import { VanillaMachine, normalizeProps } from "@zag-js/vanilla";
import type { Machine, MachineSchema, Service } from "@zag-js/core";
import { Component } from "./core";

/**
 * Register a Corex-owned machine.
 *
 * Zag ships 34 machines; Corex needs a few that Zag does not, and an
 * application may want its own. A custom machine plugs into the same runtime as
 * a wrapped one: the same `Component` base, the same `spreadProps`, the same
 * hook lifecycle.
 *
 * The `anatomy` is what the server addresses parts by. Corex builds part
 * attributes as `data-{scope}-{part}`, so the anatomy only has to name them:
 *
 *     const editableAnatomy = {
 *       scope: "editable",
 *       parts: ["root", "control", "area", "label", "preview", "input"],
 *     };
 */
export type CustomAnatomy = {
  scope: string;
  parts: readonly string[];
};

export type CustomMachineDefinition<Api, Schema extends MachineSchema> = {
  /** The name the server puts in `phx-hook`. */
  hook: string;
  machine: Machine<Schema>;
  connect: (service: Service<Schema>, normalize: typeof normalizeProps) => Api;
  anatomy: CustomAnatomy;
};

export type CustomAnatomyPart = { attr: string };

/** Part attributes for a custom anatomy, in the same shape as `anatomy.build()`. */
export function buildAnatomy(anatomy: CustomAnatomy): Record<string, CustomAnatomyPart> {
  const out: Record<string, CustomAnatomyPart> = {};
  for (const part of anatomy.parts) {
    const kebab = part.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
    out[part] = { attr: `data-${anatomy.scope}-${kebab}` };
  }
  return out;
}

/** The class `defineMachine` returns: concrete, so a component can extend it. */
export type CustomComponentClass<Props, Api, Schema extends MachineSchema> = {
  new (
    el: HTMLElement | null,
    props: Props
  ): Component<Props & Partial<Schema["props"]>, Api, Schema> & {
    initMachine(props: Props & Partial<Schema["props"]>): VanillaMachine<Schema>;
    initApi(): Api;
  };
  prototype: Component<Props & Partial<Schema["props"]>, Api, Schema> & {
    initMachine(props: Props & Partial<Schema["props"]>): VanillaMachine<Schema>;
    initApi(): Api;
  };
};

/**
 * Builds a component class for a custom machine, mirroring `defineComponent`.
 *
 * `render` is required: a custom machine has no shared part-rendering
 * contract, so the component owns it.
 */
export function defineMachine<Props extends object, Api, Schema extends MachineSchema>(
  definition: CustomMachineDefinition<Api, Schema>
): CustomComponentClass<Props, Api, Schema> {
  type FullProps = Props & Partial<Schema["props"]>;

  return class extends Component<FullProps, Api, Schema> {
    initMachine(props: FullProps): VanillaMachine<Schema> {
      return new VanillaMachine(definition.machine, props as never);
    }

    initApi(): Api {
      return this.zagConnect(definition.connect);
    }

    render(): void {
      // Custom components override this.
    }
  };
}
