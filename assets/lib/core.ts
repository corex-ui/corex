import { VanillaMachine, spreadProps, normalizeProps } from "@zag-js/vanilla";
import type { Attrs } from "@zag-js/vanilla";
import type { InputProps, Machine, MachineSchema, Service } from "@zag-js/core";
import { SPEC_IDS } from "./spec-ids.generated";

/** A Zag anatomy part: `anatomy.build()` gives one of these per part. */
export type ZagPart = { attr: string };

export function partSelector(part: ZagPart, direct = false): string {
  const sel = `[${part.attr}]`;
  return direct ? `:scope > ${sel}` : sel;
}

/** Parts Corex renders that Zag's anatomy does not define (hidden inputs, sentinels). */
export function corexPart(scope: string, part: string): ZagPart {
  return { attr: `data-${scope}-${part}` };
}

/**
 * LiveView requires the hook host to own the public id. Zag's default root id
 * is that same value, so Corex renders the root as `{id}:root` and tells the
 * machine about the custom id.
 */
export function withHostRootIds<T extends { id?: string }>(props: T): T {
  return withSpecIds("root", props);
}

type IdArg = string | number | { value?: string; index?: number; id?: string; groupId?: string };

function expandId(template: string, id: string, arg?: IdArg): string {
  const value =
    typeof arg === "string" || typeof arg === "number"
      ? String(arg)
      : (arg?.value ?? arg?.id ?? arg?.groupId ?? "");
  const index =
    typeof arg === "number"
      ? String(arg)
      : typeof arg === "object" && arg && "index" in arg
        ? String(arg.index ?? "")
        : "";
  const group = typeof arg === "object" && arg && "id" in arg ? String(arg.id ?? "") : value;
  return template
    .split("{{id}}")
    .join(id)
    .split("{{value}}")
    .join(value)
    .split("{{index}}")
    .join(index)
    .split("{{group_id}}")
    .join(group);
}

/**
 * Pass Zag the same id map the server rendered from `Corex.Spec`.
 * Root is always `{id}:root` so it cannot collide with the LiveView host.
 */
export function withSpecIds<T extends { id?: string }>(scope: string, props: T): T {
  const id = props.id;
  if (!id) return props;
  const current = (props as T & { ids?: Record<string, unknown> }).ids ?? {};
  const templates = SPEC_IDS[scope] ?? {};
  const ids: Record<string, unknown> = { ...current, root: current.root ?? `${id}:root` };

  for (const [part, template] of Object.entries(templates)) {
    if (ids[part] != null) continue;
    if (/\{\{(value|index|group_id)\}\}/.test(template)) {
      ids[part] = (arg: IdArg) => expandId(template, id, arg);
    } else {
      ids[part] = expandId(template, id);
    }
  }

  return { ...props, ids } as T;
}

/** `get*Props()` results are framework prop bags. `spreadProps` wants `Attrs`. */
export function asAttrs(props: object): Attrs {
  return props as Attrs;
}

/**
 * The state schema behind a Zag machine value, so a component can name its
 * schema as `SchemaOf<typeof machine>` from the import it already has.
 */
export type SchemaOf<M> = M extends Machine<infer Schema> ? Schema : never;

interface ComponentInterface<Api, Schema extends MachineSchema> {
  el: HTMLElement;
  machine: VanillaMachine<Schema>;
  api: Api;

  init(): void;
  destroy(): void;
  render(): void;
}

const HEAVY_PROP_KEYS = new Set(["collection"]);

const objectRefIds = new WeakMap<object, number>();
let nextObjectRefId = 1;

function objectRefId(value: object): string {
  let id = objectRefIds.get(value);
  if (id === undefined) {
    id = nextObjectRefId++;
    objectRefIds.set(value, id);
  }
  return `#${id}`;
}

function isPlainObject(value: object): boolean {
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function stableValueKey(value: unknown): string {
  if (value === null) return "null";
  const type = typeof value;
  if (type === "string") return JSON.stringify(value);
  if (type === "number" || type === "boolean") return String(value);
  if (type === "undefined") return "undefined";
  if (type === "function" || type === "symbol" || type === "bigint") return "";
  if (typeof value !== "object") return String(value);

  if (Array.isArray(value)) {
    let out = "[";
    for (let i = 0; i < value.length; i++) {
      if (i > 0) out += ",";
      out += stableValueKey(value[i]);
    }
    return out + "]";
  }

  if (isPlainObject(value)) {
    try {
      return JSON.stringify(value, (_key, nested) => {
        if (typeof nested === "function") return undefined;
        return nested;
      });
    } catch {
      return objectRefId(value);
    }
  }

  const asString = String(value);
  if (asString !== "[object Object]") {
    return JSON.stringify(asString);
  }
  return objectRefId(value);
}

function stableUpdatePropsKey(props: Record<string, unknown>): string {
  const keys = Object.keys(props).sort();
  let out = "";
  for (const key of keys) {
    if (HEAVY_PROP_KEYS.has(key)) continue;
    const value = props[key];
    if (typeof value === "function") continue;
    out += key;
    out += ":";
    out += stableValueKey(value);
    out += ";";
  }
  return out;
}

export abstract class Component<
  Props extends Partial<Schema["props"]>,
  Api,
  Schema extends MachineSchema = MachineSchema,
> implements ComponentInterface<Api, Schema> {
  el: HTMLElement;
  protected doc: Document;
  machine: VanillaMachine<Schema>;
  api: Api;
  protected unsubscribe: (() => void) | undefined;
  private lastUpdatePropsKey: string | undefined;
  private spreadCleanups = new Map<Element, () => void>();

  constructor(
    el: HTMLElement | null,
    props: Props,
    beforeInitMachine?: (instance: Component<Props, Api, Schema>) => void
  ) {
    if (!el) throw new Error("Root element not found");
    this.el = el;
    this.doc = document;
    beforeInitMachine?.(this);
    this.machine = this.initMachine(props);
    this.api = this.initApi();
  }

  abstract initMachine(props: Props): VanillaMachine<Schema>;
  abstract initApi(): Api;
  abstract render(): void;

  init = () => {
    try {
      this.machine.start();
      this.api = this.initApi();
      this.render();
      this.unsubscribe = this.machine.subscribe(() => {
        this.api = this.initApi();
        this.render();
      });
    } finally {
      this.el.removeAttribute("data-loading");
    }
  };

  protected clearSpreadPropsCleanups = () => {
    for (const cleanup of this.spreadCleanups.values()) {
      cleanup();
    }
    this.spreadCleanups.clear();
  };

  destroy = () => {
    this.el.removeAttribute("data-loading");
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.clearSpreadPropsCleanups();
    this.machine.stop();
  };

  spreadProps = (el: HTMLElement | Element, props: Attrs | object) => {
    const cleanup = spreadProps(el, asAttrs(props), this.machine.scope.id);
    this.spreadCleanups.set(el, cleanup);
  };

  /**
   * Finds a part element. Pass `root` to search under a nested node, and
   * `direct` for a `:scope >` child (the checkbox hidden input, for example).
   */
  queryPart<E extends Element = HTMLElement>(
    part: ZagPart,
    options?: { root?: ParentNode; direct?: boolean }
  ): E | null {
    const root = options?.root ?? this.el;
    return root.querySelector<E>(partSelector(part, options?.direct ?? false));
  }

  updateProps(props: Partial<Props>, opts?: { force?: boolean }): boolean {
    const key = stableUpdatePropsKey(props as Record<string, unknown>);
    if (!opts?.force && key === this.lastUpdatePropsKey) return false;
    this.lastUpdatePropsKey = key;
    this.machine.updateProps(props as InputProps<Schema>);
    return true;
  }

  protected zagConnect<A>(
    connectFn: (service: Service<Schema>, np: typeof normalizeProps) => A
  ): A {
    return connectFn(this.machine.service, normalizeProps);
  }
}

/**
 * Builds a component class from a Zag machine.
 *
 * Every wrapper repeated the same two methods:
 *
 *     initMachine(props) { return new VanillaMachine(machine, props); }
 *     initApi() { return this.zagConnect(connect); }
 *
 * `defineComponent` supplies those and leaves `render` to the caller, which is
 * the only part that differs per component.
 */
export function defineComponent<
  Props extends Partial<Schema["props"]>,
  Api,
  Schema extends MachineSchema,
>({
  machine,
  connect,
}: {
  machine: Machine<Schema>;
  connect: (service: Service<Schema>, np: typeof normalizeProps) => Api;
}): new (el: HTMLElement | null, props: Props) => Component<Props, Api, Schema> {
  return class extends Component<Props, Api, Schema> {
    initMachine(props: Props): VanillaMachine<Schema> {
      return new VanillaMachine(machine, props as unknown as InputProps<Schema>);
    }

    initApi(): Api {
      return this.zagConnect(connect);
    }

    render(): void {
      // Components that only need the machine to start (rare) override this.
    }
  };
}
