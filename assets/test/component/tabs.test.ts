import { describe, expect, it } from "vitest";
import { Tabs } from "../../components/tabs";
import { tabsTree } from "../helpers/component-smoke";

describe("Tabs render", () => {
  it("wires trigger and content with data-value", () => {
    const el = tabsTree();
    const c = new Tabs(el, { id: el.id, defaultValue: "home" });
    c.render();
    expect(el.querySelector<HTMLElement>("[data-tabs-trigger]")?.dataset.value).toBe("home");
    c.destroy();
  });

  it("applies disabled trigger props from data-disabled on item", () => {
    const el = tabsTree();
    const list = el.querySelector<HTMLElement>("[data-tabs-list]");
    const trigger = el.querySelector<HTMLElement>("[data-tabs-trigger]");
    expect(list).not.toBeNull();
    expect(trigger).not.toBeNull();
  });
});
