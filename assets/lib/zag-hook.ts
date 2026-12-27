import type { Hook } from "phoenix_live_view";
import type { HookInterface } from "phoenix_live_view/assets/js/types/view_hook";

import { canPushEvent, getDir } from "./util";
import { bindProps, readUpdatedProps, requireBindings, type SpecBindings } from "./prop-bindings";
import { SPEC_BINDINGS, SPEC_COMMANDS, type CommandSpec } from "./spec-bindings.generated";
import { createValueEmitter, idMatches, parseRespondTo, readPayloadId } from "./respond-to";
import {
  createZagLiveHook,
  type ZagComponent,
  type ZagHookRegistries,
  type ZagLiveHookState,
} from "./zag-live-hook";

export type ZagHookApi = {
  updateProps: (props: Record<string, unknown>) => unknown;
  api: Record<string, unknown>;
};

export type ZagHookContext<TState extends Record<string, unknown>> = HookInterface<HTMLElement> &
  TState &
  ZagLiveHookState;

export type ZagHookConfig<
  TState extends Record<string, unknown>,
  TComponent extends ZagComponent,
> = {
  scope: string;
  key: keyof TState & string;
  // Zag component constructors take typed props; the factory builds a plain bag.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component?: new (el: HTMLElement | null, props: any) => TComponent;
  format?: Record<string, (raw: string) => string>;
  props?: (
    el: HTMLElement,
    hook: ZagHookContext<TState>,
    component: TComponent | undefined
  ) => Record<string, unknown>;
  skip?: string[];
  commands?: boolean;
  mount?: (
    hook: ZagHookContext<TState>,
    registries: ZagHookRegistries
  ) => TComponent | undefined | void;
  afterInit?: (hook: ZagHookContext<TState>, component: TComponent) => void;
  beforeUpdate?: (hook: ZagHookContext<TState>) => void;
  update?: (hook: ZagHookContext<TState>, component: TComponent) => void;
  destroy?: (hook: ZagHookContext<TState>, component: TComponent) => void;
  disconnected?: (hook: ZagHookContext<TState>, component: TComponent) => void;
  reconnected?: (hook: ZagHookContext<TState>, component: TComponent) => void;
};

export function commandEvent(scope: string, name: string): string {
  return `corex:${scope}:${name.split("_").join("-")}`;
}

export function readBoundProps(
  scope: string,
  el: HTMLElement,
  format?: Record<string, (raw: string) => string>
): Record<string, unknown> {
  const bindings = requireBindings(SPEC_BINDINGS[scope], scope);
  return {
    id: el.id,
    ...bindProps(el, bindings, format ? { format } : {}),
    ...(el.dataset.dir !== undefined || getDir(el) ? { dir: getDir(el) } : {}),
  };
}

export function readPatchedProps(
  scope: string,
  el: HTMLElement,
  before: ZagLiveHookState["beforeAttrs"],
  format?: Record<string, (raw: string) => string>
): Record<string, unknown> {
  const bindings = requireBindings(SPEC_BINDINGS[scope], scope);
  return {
    id: el.id,
    ...layoutProps(el, bindings, format),
    ...readUpdatedProps(el, bindings, before, format ? { format } : {}),
  };
}

function layoutProps(
  el: HTMLElement,
  bindings: SpecBindings,
  format?: Record<string, (raw: string) => string>
): Record<string, unknown> {
  const layout: SpecBindings = {
    bindings: bindings.bindings.filter((binding) => !binding.defaultAttr),
  };
  return {
    ...bindProps(el, layout, format ? { format } : {}),
    ...(el.dataset.dir !== undefined || getDir(el) ? { dir: getDir(el) } : {}),
  };
}

export function wireSpecCommands(
  scope: string,
  el: HTMLElement,
  component: ZagHookApi,
  registries: ZagHookRegistries,
  hook: HookInterface<HTMLElement>,
  skip: string[] = []
): void {
  const commands = SPEC_COMMANDS[scope] ?? [];
  const skipped = new Set(skip);

  for (const command of commands) {
    if (skipped.has(command.name)) continue;
    const eventName = commandEvent(scope, command.name);

    if (command.query) {
      wireQuery(scope, el, component, registries, hook, command, eventName);
      continue;
    }

    if (!command.api) continue;

    registries.dom.add<CustomEvent>(eventName, (event) => {
      applyApiCommand(el, component, command, event.detail);
    });
    registries.server.add(eventName, (payload: unknown) => {
      applyApiCommand(el, component, command, payload);
    });
  }
}

function wireQuery(
  _scope: string,
  el: HTMLElement,
  component: ZagHookApi,
  registries: ZagHookRegistries,
  hook: HookInterface<HTMLElement>,
  command: CommandSpec,
  eventName: string
): void {
  const emit = createValueEmitter(
    {
      el,
      pushEvent: hook.pushEvent.bind(hook),
      canPushServer: () => canPushEvent(hook.liveSocket),
    },
    {
      getPayload: () => queryPayload(el, component, command),
      serverEventName: `${eventName}-response`,
      domEventName: eventName,
    }
  );

  registries.dom.add<CustomEvent>(eventName, (event) => {
    emit(parseRespondTo(event.detail));
  });
  registries.server.add(eventName, (payload: unknown) => {
    if (!targetsHost(el, payload)) return;
    emit(parseRespondTo(payload));
  });
}

function queryPayload(
  el: HTMLElement,
  component: ZagHookApi,
  command: CommandSpec
): Record<string, unknown> {
  const payload: Record<string, unknown> = { id: el.id };
  for (const field of command.query ?? []) {
    payload[field] = component.api[field];
  }
  if ((command.query ?? []).length === 1) {
    payload.value = component.api[command.query![0]!];
  }
  return payload;
}

function applyApiCommand(
  el: HTMLElement,
  component: ZagHookApi,
  command: CommandSpec,
  payload: unknown
): void {
  if (command.name === "set_checked_many") {
    if (!payload || typeof payload !== "object") return;
    const ids = (payload as { ids?: unknown }).ids;
    if (!Array.isArray(ids) || !ids.includes(el.id)) return;
    const checked = (payload as { checked?: unknown }).checked;
    callApi(component, command.api!, [checked]);
    return;
  }

  if (!targetsHost(el, payload) && !isDomBroadcast(payload)) return;

  const fields = command.payload ?? [];
  const args = fields
    .filter((field) => field !== "ids")
    .map((field) => readPayloadField(payload, field));
  callApi(component, command.api!, args);
}

function callApi(component: ZagHookApi, name: string, args: unknown[]): void {
  const fromApi = component.api[name];
  if (typeof fromApi === "function") {
    (fromApi as (...values: unknown[]) => unknown).apply(component.api, args);
    return;
  }
  const fromComponent = (component as unknown as Record<string, unknown>)[name];
  if (typeof fromComponent === "function") {
    (fromComponent as (...values: unknown[]) => unknown).apply(component, args);
  }
}

function readPayloadField(payload: unknown, field: string): unknown {
  if (!payload || typeof payload !== "object") return undefined;
  const record = payload as Record<string, unknown>;
  if (field in record) return record[field];
  const snake = field.replace(/[A-Z]/g, (ch) => `_${ch.toLowerCase()}`);
  if (snake in record) return record[snake];
  return undefined;
}

function targetsHost(el: HTMLElement, payload: unknown): boolean {
  return idMatches(el.id, readPayloadId(payload), { broadcast: true });
}

function isDomBroadcast(payload: unknown): boolean {
  return payload == null || (typeof payload === "object" && readPayloadId(payload) == null);
}

export function zagHook<TState extends Record<string, unknown>, TComponent extends ZagComponent>(
  config: ZagHookConfig<TState, TComponent>
): Hook<object & TState & ZagLiveHookState, HTMLElement> {
  const skip = config.skip ?? [];
  const auto = config.commands !== false && Boolean(config.component);

  return createZagLiveHook<TState, TComponent>({
    key: config.key,
    scope: config.scope,
    mount(hook, registries) {
      if (config.mount) {
        const component = config.mount(hook, registries);
        if (component && auto) {
          wireSpecCommands(
            config.scope,
            hook.el,
            component as unknown as ZagHookApi,
            registries,
            hook,
            skip
          );
        }
        return component;
      }

      if (!config.component) return;

      const extra = config.props?.(hook.el, hook, undefined) ?? {};
      const component = new config.component(hook.el, {
        ...readBoundProps(config.scope, hook.el, config.format),
        ...extra,
      });

      if (auto) {
        wireSpecCommands(
          config.scope,
          hook.el,
          component as unknown as ZagHookApi,
          registries,
          hook,
          skip
        );
      }

      return component;
    },
    afterInit: config.afterInit,
    beforeUpdate: config.beforeUpdate,
    update(hook, component) {
      if (config.update) {
        config.update(hook, component);
        return;
      }
      const extra = config.props?.(hook.el, hook, component) ?? {};
      const patch = {
        ...readPatchedProps(config.scope, hook.el, hook.beforeAttrs, config.format),
        ...stripCallbacks(extra),
      };
      (component as unknown as ZagHookApi).updateProps(patch);
    },
    destroy: config.destroy,
    disconnected: config.disconnected,
    reconnected: config.reconnected,
  });
}

function stripCallbacks(props: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (typeof value === "function") continue;
    out[key] = value;
  }
  return out;
}
