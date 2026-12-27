import { connect, machine, type Api as PresenceApi } from "@zag-js/presence";
import { VanillaMachine, normalizeProps } from "@zag-js/vanilla";

type PresenceService = {
  start: () => void;
  stop: () => void;
  subscribe: (fn: () => void) => () => void;
  updateProps: (props: { present: boolean }) => void;
  service: Parameters<typeof connect>[0];
};

type PresenceHandle = {
  machine: PresenceService;
  api: PresenceApi;
  unsubscribe: () => void;
  present: boolean;
};

const handles = new WeakMap<HTMLElement, PresenceHandle>();

export function stripHiddenFromProps(props: Record<string, unknown>): Record<string, unknown> {
  const next = { ...props };
  delete next.hidden;
  return next;
}

export function usesPresence(el: HTMLElement): boolean {
  const animation = el.dataset.animation ?? "instant";
  return animation !== "instant";
}

export function syncPresence(node: HTMLElement, present: boolean): PresenceApi {
  let handle = handles.get(node);
  if (!handle) {
    const service = new VanillaMachine(machine, {
      present,
    }) as unknown as PresenceService;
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

export function destroyPresence(node: HTMLElement): void {
  const handle = handles.get(node);
  if (!handle) return;
  handle.unsubscribe();
  handle.machine.stop();
  handles.delete(node);
}

function applyPresence(node: HTMLElement, api: PresenceApi, present: boolean): void {
  node.hidden = !api.present;
  if (api.skip) {
    node.removeAttribute("data-state");
    return;
  }
  node.dataset.state = present ? "open" : "closed";
}
