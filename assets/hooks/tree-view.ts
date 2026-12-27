import type { HookInterface } from "phoenix_live_view/assets/js/types/view_hook";
import type { ExpandedChangeDetails, SelectionChangeDetails } from "@zag-js/tree-view";
import { TreeView, type TreeNode } from "../components/tree-view";
import {
  getString,
  getBoolean,
  getStringList,
  getDir,
  canPushEvent,
  safeParseJson,
} from "../lib/util";
import { performRedirect, readDomItemRedirect } from "../lib/redirect";
import { zagHook } from "../lib/zag-hook";
import {
  parseRespondTo,
  createValueEmitter,
  idMatches,
  readPayloadId,
  notifyChange,
} from "../lib/respond-to";
import {
  type TreeViewExpandedChangedDetail,
  type TreeViewSelectionChangedDetail,
  diffStringValues,
} from "../lib/event-details";
import { specBind } from "../lib/prop-bindings";
import { SPEC_BINDINGS } from "../lib/spec-bindings.generated";

type TreeViewHookState = {
  treeView?: TreeView;
  lastDataTree?: string;
  lastExpanded?: string[];
  lastSelected?: string[];
  lastExpandedAttr?: string;
  lastSelectedAttr?: string;
};

export function readExpandedAttr(el: HTMLElement): string {
  return (
    el.getAttribute("data-expanded-value") ?? el.getAttribute("data-default-expanded-value") ?? ""
  );
}

export function readSelectedAttr(el: HTMLElement): string {
  return (
    el.getAttribute("data-selected-value") ?? el.getAttribute("data-default-selected-value") ?? ""
  );
}

export function parseRootNode(el: HTMLElement): TreeNode {
  const raw = el.dataset.tree;
  const empty: TreeNode = { value: "", name: "", children: [] };
  if (raw == null || raw === "") {
    console.error("TreeView: missing data-tree");
    return empty;
  }
  return safeParseJson<TreeNode>(raw, empty);
}

export function readTreeViewInteractionProps(el: HTMLElement) {
  return {
    selectionMode: getString<"single" | "multiple">(el, "selectionMode") ?? "single",
    typeahead: el.dataset.typeahead !== "false",
    dir: getDir(el),
  };
}

const TreeViewHook = zagHook<TreeViewHookState, TreeView>({
  key: "treeView",
  scope: "tree-view",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const self = hook as object & HookInterface<HTMLElement> & TreeViewHookState;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const rootNode = parseRootNode(el);
    hook.lastDataTree = el.dataset.tree;

    self.lastExpanded =
      getStringList(el, "expandedValue") ?? getStringList(el, "defaultExpandedValue") ?? [];
    self.lastSelected =
      getStringList(el, "selectedValue") ?? getStringList(el, "defaultSelectedValue") ?? [];
    self.lastExpandedAttr = readExpandedAttr(el);
    self.lastSelectedAttr = readSelectedAttr(el);

    const treeView = new TreeView(el, {
      id: el.id,
      ...specBind("tree-view", el, SPEC_BINDINGS["tree-view"]),
      rootNode,
      typeahead: el.dataset.typeahead !== "false",
      onSelectionChange: (details: SelectionChangeDetails) => {
        const redirectOn = getBoolean(el, "redirect");
        const value = details.selectedValue?.length ? details.selectedValue[0] : undefined;
        const itemEl = value
          ? el.querySelector<HTMLElement>(
              `[data-tree-view-node][data-value="${CSS.escape(value)}"]`
            )
          : null;
        // Branch triggers share data-tree-view-node with leaves. Only leaves navigate.
        const isItem = !!itemEl && !itemEl.parentElement?.matches("[data-tree-view-node-group]");

        if (redirectOn && isItem) {
          performRedirect(readDomItemRedirect(itemEl, value), { liveSocket: hook.liveSocket });
        }

        const next = details.selectedValue ?? [];
        const previousSelectedValue = self.lastSelected ?? [];
        const { added, removed } = diffStringValues(next, previousSelectedValue);
        self.lastSelected = next;

        const payload: TreeViewSelectionChangedDetail = {
          id: el.id,
          selectedValue: next,
          previousSelectedValue,
          added,
          removed,
          focusedValue: details.focusedValue,
          isItem,
        };

        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: payload as unknown as Record<string, unknown>,
          serverEventName: getString(el, "onSelectionChange"),
          clientEventName: getString(el, "onSelectionChangeClient"),
        });
      },
      onExpandedChange: (details: ExpandedChangeDetails) => {
        const next = details.expandedValue ?? [];
        const previousExpandedValue = self.lastExpanded ?? [];
        const { added, removed } = diffStringValues(next, previousExpandedValue);
        self.lastExpanded = next;

        const payload: TreeViewExpandedChangedDetail = {
          id: el.id,
          expandedValue: next,
          previousExpandedValue,
          added,
          removed,
          focusedValue: details.focusedValue,
        };

        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: payload as unknown as Record<string, unknown>,
          serverEventName: getString(el, "onExpandedChange"),
          clientEventName: getString(el, "onExpandedChangeClient"),
        });
      },
    });

    const hookApi = { el, pushEvent, canPushServer: canPush };

    const emitSelectedValue = createValueEmitter(hookApi, {
      getValue: () => treeView.api.selectedValue,
      serverEventName: "corex:tree-view:value-response",
      domEventName: "corex:tree-view:value",
    });

    const emitExpandedValue = createValueEmitter(hookApi, {
      getValue: () => treeView.api.expandedValue,
      serverEventName: "corex:tree-view:expanded-value-response",
      domEventName: "corex:tree-view:expanded-value",
    });

    dom.add<CustomEvent<{ value: string[] }>>("corex:tree-view:set-expanded-value", (event) => {
      treeView.api.setExpandedValue(event.detail.value);
    });

    dom.add<CustomEvent<{ value: string[] }>>("corex:tree-view:set-selected-value", (event) => {
      treeView.api.setSelectedValue(event.detail.value);
    });

    dom.add<CustomEvent>("corex:tree-view:value", (event) => {
      emitSelectedValue(parseRespondTo(event.detail));
    });

    dom.add<CustomEvent>("corex:tree-view:expanded-value", (event) => {
      emitExpandedValue(parseRespondTo(event.detail));
    });

    server.add(
      "corex:tree-view:set-expanded-value",
      (payload: { tree_view_id?: string; value: string[] }) => {
        if (!idMatches(el.id, readPayloadId(payload))) return;
        treeView.api.setExpandedValue(payload.value);
      }
    );

    server.add(
      "corex:tree-view:set-selected-value",
      (payload: { tree_view_id?: string; value: string[] }) => {
        if (!idMatches(el.id, readPayloadId(payload))) return;
        treeView.api.setSelectedValue(payload.value);
      }
    );

    server.add("corex:tree-view:value", (payload: { id?: string; respond_to?: string }) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitSelectedValue(parseRespondTo(payload));
    });

    server.add(
      "corex:tree-view:expanded-value",
      (payload: { id?: string; respond_to?: string }) => {
        if (!idMatches(el.id, readPayloadId(payload))) return;
        emitExpandedValue(parseRespondTo(payload));
      }
    );

    return treeView;
  },

  update(hook, treeView) {
    const { el } = hook;
    const tv = treeView;
    if (!tv) return;

    const rawTree = el.dataset.tree;
    if (rawTree != null && rawTree !== hook.lastDataTree) {
      hook.lastDataTree = rawTree;
      tv.replaceRootNode(parseRootNode(el));
    }

    const interaction = readTreeViewInteractionProps(el);
    const selected =
      getStringList(el, "selectedValue") ?? getStringList(el, "defaultSelectedValue") ?? [];
    const expanded =
      getStringList(el, "expandedValue") ?? getStringList(el, "defaultExpandedValue") ?? [];

    const expandedAttr = readExpandedAttr(el);
    const selectedAttr = readSelectedAttr(el);
    const expandedAttrChanged = expandedAttr !== hook.lastExpandedAttr;
    const selectedAttrChanged = selectedAttr !== hook.lastSelectedAttr;
    hook.lastExpandedAttr = expandedAttr;
    hook.lastSelectedAttr = selectedAttr;

    tv.updateProps(interaction);
    if (expandedAttrChanged) tv.api.setExpandedValue(expanded);
    if (selectedAttrChanged) tv.api.setSelectedValue(selected);
  },
});

export { TreeViewHook as TreeView };
