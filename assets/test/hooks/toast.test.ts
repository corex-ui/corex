import { describe, expect, it, afterEach } from "vitest";
import type { CallbackRef } from "phoenix_live_view/assets/js/types/view_hook";
import { parseActionSpec, parseServerActionSpec, Toast } from "../../hooks/toast";
import { getToastStore } from "../../components/toast";
import { callHookDestroyed, callHookMounted, mockHookContext } from "../helpers/mock-hook";

describe("parseServerActionSpec", () => {
  it("parses valid event action", () => {
    expect(
      parseServerActionSpec({
        label: "Undo",
        event: "undo",
      })
    ).toEqual({ label: "Undo", event: "undo" });
  });

  it("includes className when present", () => {
    expect(
      parseServerActionSpec({
        label: "Go",
        class: " button--sm ",
        event: "go",
      })
    ).toEqual({ label: "Go", event: "go", className: "button--sm" });
  });

  it("includes labelHtml when present", () => {
    expect(
      parseServerActionSpec({
        label: "<span>Open</span>",
        labelHtml: true,
        to: "/docs",
        mode: "patch",
      })
    ).toEqual({
      label: "<span>Open</span>",
      to: "/docs",
      mode: "patch",
      labelHtml: true,
    });
  });

  it("returns null for invalid shape", () => {
    expect(parseServerActionSpec(null)).toBeNull();
    expect(parseServerActionSpec({ label: "" })).toBeNull();
    expect(parseServerActionSpec({ label: "X" })).toBeNull();
    expect(parseServerActionSpec({ label: "X", effects: [{ kind: "exec_js" }] })).toBeNull();
  });
});

describe("parseActionSpec", () => {
  it("aliases parseServerActionSpec", () => {
    expect(parseActionSpec).toBe(parseServerActionSpec);
  });
});

describe("Toast hook lifecycle", () => {
  const groupId = "toast-hook-dispose-test";

  afterEach(() => {
    document.getElementById(groupId)?.remove();
  });

  it("destroyed disposes the toast group store", () => {
    const el = document.createElement("div");
    el.id = groupId;
    document.body.appendChild(el);

    const { hook } = mockHookContext(el, {
      connected: false,
      overrides: {
        groupId: "",
        handlers: [] as CallbackRef[],
        domListeners: [] as Array<{ el: HTMLElement; name: string; fn: EventListener }>,
      },
    });

    callHookMounted(Toast, hook);
    expect(getToastStore(groupId)).toBeDefined();
    expect(el.dataset.toastGroup).toBe("true");

    callHookDestroyed(Toast, hook);
    expect(getToastStore(groupId)).toBeUndefined();
    expect(el.dataset.toastGroup).toBeUndefined();
  });

  it("DOM corex:toast:create ignores untrusted action payloads", () => {
    const el = document.createElement("div");
    el.id = groupId;
    document.body.appendChild(el);

    const { hook } = mockHookContext(el, {
      connected: false,
      overrides: {
        groupId: "",
        handlers: [] as CallbackRef[],
        domListeners: [] as Array<{ el: HTMLElement; name: string; fn: EventListener }>,
      },
    });

    callHookMounted(Toast, hook);

    el.dispatchEvent(
      new CustomEvent("corex:toast:create", {
        detail: {
          id: "dom-toast",
          group_id: groupId,
          title: "Hello",
          action: {
            label: '<img src=x onerror="window.__toastDomXss=1">',
            labelHtml: true,
            event: "evil",
          },
        },
      })
    );

    const action = el.querySelector<HTMLElement>("[data-toast-action-trigger]");
    expect(action).toBeNull();

    callHookDestroyed(Toast, hook);
  });

  it("server create accepts declarative actions", async () => {
    const el = document.createElement("div");
    el.id = groupId;
    document.body.appendChild(el);

    const { hook } = mockHookContext(el, {
      connected: true,
      overrides: {
        groupId: "",
        handlers: [] as CallbackRef[],
        domListeners: [] as Array<{ el: HTMLElement; name: string; fn: EventListener }>,
      },
    });

    callHookMounted(Toast, hook);
    const createHandler = hook.handleEvent.mock.calls.find(
      (call) => call[0] === "corex:toast:create"
    )?.[1] as ((payload: unknown) => void) | undefined;
    createHandler?.({
      id: "binding-toast",
      group_id: groupId,
      title: "Saved",
      description: "With action",
      type: "success",
      action: {
        label: "Same page",
        event: "undo",
      },
    });

    await Promise.resolve();
    const title = el.querySelector("[data-toast-title]");
    expect(title?.textContent).toBe("Saved");

    callHookDestroyed(Toast, hook);
  });
});
