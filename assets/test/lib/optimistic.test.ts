import { describe, expect, it, vi } from "vitest";
import { createOptimisticBridge, listenForSettle } from "../../lib/optimistic";

describe("optimistic bridge", () => {
  it("applies the new props immediately", () => {
    const bridge = createOptimisticBridge();
    const apply = vi.fn();

    bridge.apply("r1", { value: [10] }, { value: [20] }, apply);

    expect(apply).toHaveBeenCalledWith({ value: [20] });
    expect(bridge.pending().map((r) => r.ref)).toEqual(["r1"]);
  });

  it("keeps the value when the server confirms", () => {
    const bridge = createOptimisticBridge();
    const apply = vi.fn();

    bridge.apply("r1", { value: [10] }, { value: [20] }, apply);
    expect(bridge.settle({ ref: "r1", ok: true })).toBe(true);

    expect(apply).toHaveBeenCalledTimes(1);
    expect(bridge.pending()).toEqual([]);
  });

  it("restores the previous value when the server rejects", () => {
    const bridge = createOptimisticBridge();
    const apply = vi.fn();

    bridge.apply("r1", { value: [10] }, { value: [20] }, apply);
    expect(bridge.settle({ ref: "r1", ok: false, reason: "invalid" })).toBe(true);

    expect(apply).toHaveBeenLastCalledWith({ value: [10] });
    expect(bridge.pending()).toEqual([]);
  });

  it("ignores a settle for an unknown ref", () => {
    const bridge = createOptimisticBridge();
    expect(bridge.settle({ ref: "nope", ok: false })).toBe(false);
  });

  it("ignores a settle without a ref", () => {
    const bridge = createOptimisticBridge();
    expect(bridge.settle({ ok: false })).toBe(false);
  });

  it("leaves an unanswered change pending", () => {
    const bridge = createOptimisticBridge();
    bridge.apply("r1", { value: [10] }, { value: [20] }, vi.fn());

    expect(bridge.pending()).toHaveLength(1);
  });

  it("listens on the element and tears down", () => {
    const bridge = createOptimisticBridge();
    const el = document.createElement("div");
    const apply = vi.fn();

    const listener = listenForSettle(el, bridge);
    bridge.apply("r1", { value: [10] }, { value: [20] }, apply);

    el.dispatchEvent(
      new CustomEvent("corex:optimistic:settle", {
        detail: { ref: "r1", ok: false },
      })
    );

    expect(apply).toHaveBeenLastCalledWith({ value: [10] });

    listener.teardown();
    bridge.apply("r2", { value: [1] }, { value: [2] }, apply);
    el.dispatchEvent(
      new CustomEvent("corex:optimistic:settle", {
        detail: { ref: "r2", ok: false },
      })
    );
    // Calls: r1 apply, r1 restore, r2 apply. The listener is gone, so the r2
    // rejection never reached the bridge and did not restore.
    expect(apply).toHaveBeenCalledTimes(3);
    expect(bridge.pending().map((r) => r.ref)).toEqual(["r2"]);
  });
});
