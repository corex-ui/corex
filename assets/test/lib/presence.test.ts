import { describe, expect, it } from "vitest";
import { destroyPresence, syncPresence, usesPresence } from "../../lib/presence";

describe("usesPresence", () => {
  it("is false for instant and missing animation", () => {
    const node = document.createElement("div");
    expect(usesPresence(node)).toBe(false);
    node.dataset.animation = "instant";
    expect(usesPresence(node)).toBe(false);
  });

  it("is true for js and custom", () => {
    const node = document.createElement("div");
    node.dataset.animation = "js";
    expect(usesPresence(node)).toBe(true);
    node.dataset.animation = "custom";
    expect(usesPresence(node)).toBe(true);
  });
});

describe("syncPresence", () => {
  it("hides a node that is not present", () => {
    const node = document.createElement("div");
    document.body.appendChild(node);
    syncPresence(node, false);
    expect(node.hidden).toBe(true);
    destroyPresence(node);
    node.remove();
  });

  it("shows a node that is present", () => {
    const node = document.createElement("div");
    document.body.appendChild(node);
    syncPresence(node, true);
    expect(node.hidden).toBe(false);
    destroyPresence(node);
    node.remove();
  });
});
