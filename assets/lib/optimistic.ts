/**
 * The client half of `Corex.Optimistic`.
 *
 * A component applies a change locally, records the props it had before, and
 * waits for `corex:optimistic:settle`. A `ok: true` reply drops the record; an
 * `ok: false` reply puts the old props back through the machine, which is the
 * same path a server patch takes, so the DOM and the machine stay in step.
 */

export type OptimisticRecord = {
  ref: string;
  /** Props to restore if the server rejects the change. */
  previous: Record<string, unknown>;
};

export type OptimisticSettle = {
  ref?: string;
  ok?: boolean;
  reason?: unknown;
  payload?: unknown;
};

export type OptimisticListener = (settle: OptimisticSettle) => void;

export interface OptimisticBridge {
  /**
   * Applies `next` and remembers `previous` under a new ref.
   *
   * `apply` is the component's own prop setter, so the change goes through the
   * machine rather than the DOM.
   */
  apply: (
    ref: string,
    previous: Record<string, unknown>,
    next: Record<string, unknown>,
    apply: (props: Record<string, unknown>) => void
  ) => void;
  /** Handles a settle event; returns true when it matched a pending change. */
  settle: (event: OptimisticSettle) => boolean;
  /** Changes still waiting for a reply. */
  pending: () => OptimisticRecord[];
  teardown: () => void;
}

export function createOptimisticBridge(): OptimisticBridge {
  const records = new Map<string, OptimisticRecord>();
  const appliers = new Map<string, (props: Record<string, unknown>) => void>();

  return {
    apply(ref, previous, next, apply) {
      records.set(ref, { ref, previous });
      appliers.set(ref, apply);
      apply(next);
    },

    settle(event) {
      const ref = event.ref;
      if (typeof ref !== "string") return false;

      const record = records.get(ref);
      if (!record) return false;

      records.delete(ref);
      const apply = appliers.get(ref);
      appliers.delete(ref);

      if (event.ok === false && apply) {
        apply(record.previous);
      }
      return true;
    },

    pending() {
      return Array.from(records.values());
    },

    teardown() {
      records.clear();
      appliers.clear();
    },
  };
}

/**
 * Wires a bridge to an element's settle event and returns the teardown.
 *
 * The event name is shared by every component so the server pushes one event
 * regardless of which component it is answering.
 */
export function listenForSettle(
  el: HTMLElement,
  bridge: OptimisticBridge
): { teardown: () => void } {
  const handler = (event: Event) => {
    bridge.settle((event as CustomEvent<OptimisticSettle>).detail ?? {});
  };

  el.addEventListener("corex:optimistic:settle", handler);

  return {
    teardown() {
      el.removeEventListener("corex:optimistic:settle", handler);
      bridge.teardown();
    },
  };
}
