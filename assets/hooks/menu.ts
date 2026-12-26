import { Menu } from "../components/menu";
import type { SelectionDetails, OpenChangeDetails, Props } from "@zag-js/menu";

import { getString, getBoolean, getDir, canPushEvent } from "../lib/util";
import { notifyChange, readPayloadId } from "../lib/respond-to";
import { redirectCollectionItem } from "../lib/collection-hook";
import { readPositioningOptions } from "../lib/positioning";
import { createZagLiveHook } from "../lib/zag-live-hook";

type MenuHookState = {
  menu?: Menu;
  submenuWireTimer?: ReturnType<typeof setTimeout>;
};

export function findImmediateParentMenuHookEl(nestedEl: HTMLElement): HTMLElement | null {
  let node: HTMLElement | null = nestedEl.parentElement;
  while (node) {
    if (node.getAttribute("phx-hook") === "Menu") {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

function wireSubmenuTriggersDeep(menu: Menu): void {
  menu.renderSubmenuTriggers();
  for (const child of menu.children) {
    wireSubmenuTriggersDeep(child);
  }
}

function menuMachineId(hookEl: HTMLElement): string {
  return hookEl.id.replace(/^menu:/, "");
}

function menuDomIds(id: string) {
  return {
    trigger: `menu:${id}:trigger`,
    content: `menu:${id}:content`,
    list: `menu:${id}:list`,
    positioner: `menu:${id}:popper`,
    group: (groupId: string) => `menu:${id}:group:${groupId}`,
    groupLabel: (groupId: string) => `menu:${id}:group-label:${groupId}`,
  };
}

function menuLayoutProps(hookEl: HTMLElement) {
  const id = menuMachineId(hookEl);
  return {
    id,
    ids: menuDomIds(id),
    closeOnSelect: getBoolean(hookEl, "closeOnSelect"),
    loopFocus: getBoolean(hookEl, "loopFocus"),
    typeahead: getBoolean(hookEl, "typeahead"),
    popupType: "menu" as const,
    defaultHighlightedValue: getString(hookEl, "defaultHighlightedValue"),
    dir: getDir(hookEl),
    positioning: readPositioningOptions(hookEl),
  };
}

function syncMenuPropsFromDom(menu: Menu): void {
  menu.updateProps(menuLayoutProps(menu.el) as Props);
  for (const child of menu.children) {
    syncMenuPropsFromDom(child);
  }
}

function renderMenuTree(menu: Menu): void {
  menu.render();
  for (const child of menu.children) {
    renderMenuTree(child);
  }
}

function destroyDescendantMenus(menu: Menu): void {
  for (const child of [...menu.children]) {
    destroyDescendantMenus(child);
    child.destroy();
  }
}

export function menuSetOpenMatches(elId: string, payload: unknown): boolean {
  const targetId = readPayloadId(payload);
  if (!targetId) return false;
  return elId === targetId || elId === `menu:${targetId}`;
}

const MenuHook = createZagLiveHook<MenuHookState, Menu>({
  key: "menu",
  mount(hook, { dom, server }) {
    const el = hook.el;

    if (el.hasAttribute("data-nested")) {
      return;
    }

    const pushEvent = hook.pushEvent.bind(hook);
    const liveSocket = hook.liveSocket;

    const buildOnSelect = () => (details: SelectionDetails) => {
      if (getBoolean(el, "redirect") && details.value) {
        redirectCollectionItem(el, "menu", details.value, liveSocket);
      }

      notifyChange({
        el,
        canPushServer: canPushEvent(liveSocket),
        pushEvent,
        payload: {
          id: el.id,
          value: details.value ?? null,
        },
        serverEventName: getString(el, "onSelect"),
        clientEventName: getString(el, "onSelectClient"),
      });
    };

    const menu = new Menu(el, {
      ...menuLayoutProps(el),
      onSelect: buildOnSelect(),
      onOpenChange: (details: OpenChangeDetails) => {
        notifyChange({
          el,
          canPushServer: canPushEvent(liveSocket),
          pushEvent,
          payload: {
            id: el.id,
            open: details.open ?? false,
          },
          serverEventName: getString(el, "onOpenChange"),
          clientEventName: getString(el, "onOpenChangeClient"),
        });
      },
    });

    const nestedMenuElements = el.querySelectorAll<HTMLElement>(
      '[phx-hook="Menu"][data-nested="menu"]'
    );

    const menuByHookId = new Map<string, Menu>();
    const nestedMenuInstances: Menu[] = [];

    nestedMenuElements.forEach((nestedEl) => {
      const hookId = nestedEl.id;
      if (!hookId) return;

      const nestedMenu = new Menu(nestedEl, {
        ...menuLayoutProps(nestedEl),
        onSelect: buildOnSelect(),
      });

      nestedMenu.init();
      menuByHookId.set(hookId, nestedMenu);
      nestedMenuInstances.push(nestedMenu);
    });

    hook.submenuWireTimer = setTimeout(() => {
      hook.submenuWireTimer = undefined;
      const rootMenu = hook.menu;
      if (!rootMenu) return;

      nestedMenuInstances.forEach((nestedMenu) => {
        const nestedEl = nestedMenu.el;
        const parentHookEl = findImmediateParentMenuHookEl(nestedEl);
        if (!parentHookEl) return;

        const parentMenu = parentHookEl === el ? rootMenu : menuByHookId.get(parentHookEl.id);
        if (!parentMenu) return;

        parentMenu.setChild(nestedMenu);
        nestedMenu.setParent(parentMenu);
      });

      if (rootMenu.children.length > 0) {
        wireSubmenuTriggersDeep(rootMenu);
      }
    }, 0);

    dom.add<CustomEvent<{ open: boolean }>>("corex:menu:set-open", (event) => {
      const { open } = event.detail;
      if (menu.api.open !== open) menu.api.setOpen(open);
    });

    server.add("menu_set_open", (payload: { open: boolean }) => {
      if (!menuSetOpenMatches(el.id, payload)) return;
      menu.api.setOpen(payload.open);
    });

    server.add("menu_open", (payload: unknown) => {
      if (!menuSetOpenMatches(el.id, payload)) return;
      hook.pushEvent("menu_open_response", {
        id: readPayloadId(payload),
        open: menu.api.open,
      });
    });

    return menu;
  },

  update(_hook, menu) {
    syncMenuPropsFromDom(menu);
    renderMenuTree(menu);

    if (menu.children.length > 0) {
      wireSubmenuTriggersDeep(menu);
    }
  },

  destroy(hook, menu) {
    if (hook.submenuWireTimer !== undefined) {
      clearTimeout(hook.submenuWireTimer);
      hook.submenuWireTimer = undefined;
    }

    destroyDescendantMenus(menu);
  },
});

export { MenuHook as Menu };
