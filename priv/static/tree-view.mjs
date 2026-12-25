import {
  diffStringValues
} from "./chunks/chunk-JDGMEOQK.mjs";
import {
  contentDatasetValue,
  prepareJsHeightInitialState,
  runHeightOpenTransition,
  stripHiddenFromProps
} from "./chunks/chunk-3TTWBTSH.mjs";
import "./chunks/chunk-EC2CDZ7M.mjs";
import "./chunks/chunk-CGXNHQNC.mjs";
import {
  createTreeCollection,
  createTypeahead,
  findByText,
  getTreeCheckedStates,
  isTypeaheadKey,
  toggleTreeChecked
} from "./chunks/chunk-A2K7H5C6.mjs";
import {
  performRedirect,
  readDomItemRedirect
} from "./chunks/chunk-C6S26R7F.mjs";
import "./chunks/chunk-4YBCP5B3.mjs";
import "./chunks/chunk-WE5UQLGX.mjs";
import {
  setElementValue
} from "./chunks/chunk-GH2BSGY6.mjs";
import {
  getFocusables,
  isInteractiveDescendant
} from "./chunks/chunk-WRY7JOVA.mjs";
import {
  createValueEmitter,
  idMatches,
  notifyChange,
  parseRespondTo,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  addOrRemove,
  ariaAttr,
  canPushEvent,
  createAnatomy,
  createGuards,
  createMachine,
  createZagLiveHook,
  dataAttr,
  diff,
  ensure,
  getBoolean,
  getDir,
  getEventKey,
  getEventTarget,
  getString,
  getStringList,
  isAnchorElement,
  isArray,
  isComposingEvent,
  isCtrlOrMetaKey,
  isEditableElement,
  isEqual,
  isLeftClick,
  isModifierKey,
  match,
  mergeWithDefault,
  partSelector,
  partition,
  safeParseJson,
  toArray
} from "./chunks/chunk-5XOOQWGS.mjs";

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/tree-view.anatomy.mjs
var anatomy = createAnatomy("tree-view").parts("cell", "indentGuide", "label", "node", "nodeCheckbox", "nodeExpandTrigger", "nodeGroup", "nodeGroupContent", "nodeIndicator", "nodeRenameInput", "nodeText", "root", "tree");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/tree-view.collection.mjs
var collection = (options) => {
  return createTreeCollection(options);
};
collection.empty = () => {
  return createTreeCollection({ rootNode: { children: [] } });
};

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/tree-view.dom.mjs
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getNodeId = (ctx, value) => ctx.ids?.node?.(value) ?? `${ctx.id}:node:${value}`;
var getRenameInputId = (ctx, value) => `${ctx.id}:rename-input:${value}`;
var focusNode = (ctx, value) => {
  if (value == null) return;
  ctx.getById(getNodeId(ctx, value))?.focus();
};
var getRenameInputEl = (ctx, value) => {
  return ctx.getById(getRenameInputId(ctx, value));
};

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/tree-view.connect.mjs
var defaultTranslations = {
  treeLabel: "Tree View",
  renameInputLabel: "Rename tree item"
};
function connect(service, normalize) {
  const { context, scope, computed, prop, send, refs } = service;
  const collection2 = prop("collection");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const expandedValue = Array.from(context.get("expandedValue"));
  const selectedValue = Array.from(context.get("selectedValue"));
  const checkedValue = Array.from(context.get("checkedValue"));
  const isTypingAhead = computed("isTypingAhead");
  const focusedValue = context.get("focusedValue");
  const loadingStatus = context.get("loadingStatus");
  const renamingValue = context.get("renamingValue");
  const isCheckboxMode = computed("isCheckboxMode");
  const expandedSet = refs.get("treeState").expanded(expandedValue);
  const selectedSet = refs.get("treeState").selected(selectedValue);
  let checkedStates;
  const getCheckedStates = () => checkedStates ?? (checkedStates = computed("checkedStates"));
  const visibleTree = computed("visibleTree");
  const firstNode = visibleTree.getFirstNode();
  const firstNodeValue = firstNode ? collection2.getNodeValue(firstNode) : null;
  const tabbableValue = focusedValue != null && visibleTree.getIndex(focusedValue) != null ? focusedValue : firstNodeValue;
  const nodeStates = /* @__PURE__ */ new Map();
  function getNodeState(props) {
    const { node, indexPath } = props;
    const value = collection2.getNodeValue(node);
    const cached = nodeStates.get(node);
    if (cached && isEqual(cached.indexPath, indexPath)) return cached;
    const state = {
      id: getNodeId(scope, value),
      value,
      indexPath,
      get valuePath() {
        return collection2.getValuePath(indexPath);
      },
      disabled: collection2.getNodeDisabled(node),
      focused: tabbableValue === value,
      selected: selectedSet.has(value),
      expanded: expandedSet.has(value),
      loading: loadingStatus[value] === "loading",
      depth: indexPath.length,
      isBranch: collection2.isBranchNode(node),
      renaming: renamingValue === value,
      get checked() {
        return isCheckboxMode ? getCheckedStates().get(value) ?? false : false;
      }
    };
    nodeStates.set(node, state);
    return state;
  }
  return {
    collection: collection2,
    expandedValue,
    selectedValue,
    checkedValue,
    toggleChecked(value, isBranch) {
      send({
        type: "CHECKED.TOGGLE",
        value,
        isBranch,
        src: "script"
      });
    },
    setChecked(value) {
      send({
        type: "CHECKED.SET",
        value,
        src: "script"
      });
    },
    clearChecked() {
      send({
        type: "CHECKED.CLEAR",
        src: "script"
      });
    },
    getCheckedMap() {
      const states = getCheckedStates();
      const map = /* @__PURE__ */ new Map();
      const nodes = collection2.findNodes(collection2.getValues());
      for (const node of nodes) {
        if (node === collection2.rootNode) continue;
        const value = collection2.getNodeValue(node);
        map.set(value, {
          type: collection2.isBranchNode(node) ? "branch" : "leaf",
          checked: states.get(value) ?? false
        });
      }
      return map;
    },
    expand(value) {
      send({
        type: value ? "BRANCH.EXPAND" : "EXPANDED.ALL",
        value,
        src: "script"
      });
    },
    collapse(value) {
      send({
        type: value ? "BRANCH.COLLAPSE" : "EXPANDED.CLEAR",
        value,
        src: "script"
      });
    },
    deselect(value) {
      send({
        type: value ? "NODE.DESELECT" : "SELECTED.CLEAR",
        value,
        src: "script"
      });
    },
    select(value) {
      send({
        type: value ? "NODE.SELECT" : "SELECTED.ALL",
        value,
        additive: true,
        src: "script"
      });
    },
    getVisibleNodes() {
      return computed("visibleNodes");
    },
    focus(value) {
      focusNode(scope, value);
    },
    selectParent(value) {
      const parentNode = collection2.getParentNode(value);
      if (!parentNode) return;
      const _selectedValue = [...selectedValue, collection2.getNodeValue(parentNode)];
      send({
        type: "SELECTED.SET",
        value: _selectedValue,
        src: "script"
      });
    },
    expandParent(value) {
      const parentNode = collection2.getParentNode(value);
      if (!parentNode) return;
      const _expandedValue = [...expandedValue, collection2.getNodeValue(parentNode)];
      send({
        type: "EXPANDED.SET",
        value: _expandedValue,
        src: "script"
      });
    },
    setExpandedValue(value) {
      const _expandedValue = Array.from(new Set(value));
      send({
        type: "EXPANDED.SET",
        value: _expandedValue,
        src: "script"
      });
    },
    setSelectedValue(value) {
      const _selectedValue = Array.from(new Set(value));
      send({
        type: "SELECTED.SET",
        value: _selectedValue,
        src: "script"
      });
    },
    startRenaming(value) {
      send({
        type: "NODE.RENAME",
        value
      });
    },
    submitRenaming(value, label) {
      send({
        type: "RENAME.SUBMIT",
        value,
        label
      });
    },
    cancelRenaming() {
      send({ type: "RENAME.CANCEL" });
    },
    getRootProps() {
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir")
      });
    },
    getLabelProps() {
      return normalize.element({
        ...parts.label.attrs(scope.id),
        id: getLabelId(scope),
        dir: prop("dir")
      });
    },
    getTreeProps() {
      return normalize.element({
        ...parts.tree.attrs(scope.id),
        dir: prop("dir"),
        role: "treegrid",
        "aria-label": translations.treeLabel,
        "aria-labelledby": getLabelId(scope),
        "aria-multiselectable": prop("selectionMode") === "multiple" || void 0,
        tabIndex: -1,
        onKeyDown(event) {
          if (event.defaultPrevented) return;
          if (isComposingEvent(event)) return;
          const target = getEventTarget(event);
          if (isEditableElement(target)) return;
          const cell = target?.closest('[role="gridcell"]');
          if (cell) {
            const row = cell.closest("[data-tree-view-node]");
            if (!row) return;
            const nodeId2 = row.dataset.value;
            const interactiveCells = getInteractiveCells(row);
            const cellIndex = interactiveCells.indexOf(cell);
            const exec2 = {
              ArrowRight(event2) {
                event2.preventDefault();
                const next = interactiveCells[cellIndex + 1];
                if (next) getFocusables(next)[0]?.focus();
                else row.focus();
              },
              ArrowLeft(event2) {
                event2.preventDefault();
                const prev = interactiveCells[cellIndex - 1];
                if (prev) getFocusables(prev)[0]?.focus();
                else row.focus();
              },
              ArrowUp(event2) {
                event2.preventDefault();
                if (nodeId2) {
                  row.focus();
                  send({
                    type: "NODE.ARROW_UP",
                    id: nodeId2,
                    shiftKey: event2.shiftKey,
                    src: "keyboard"
                  });
                }
              },
              ArrowDown(event2) {
                event2.preventDefault();
                if (nodeId2) {
                  row.focus();
                  send({
                    type: "NODE.ARROW_DOWN",
                    id: nodeId2,
                    shiftKey: event2.shiftKey,
                    src: "keyboard"
                  });
                }
              },
              Home(event2) {
                event2.preventDefault();
                getFocusables(interactiveCells[0])?.[0]?.focus();
              },
              End(event2) {
                event2.preventDefault();
                getFocusables(interactiveCells[interactiveCells.length - 1])?.[0]?.focus();
              },
              Escape(event2) {
                event2.preventDefault();
                row.focus();
              }
            }[getEventKey(event, { dir: prop("dir") })];
            if (exec2) {
              exec2(event);
              return;
            }
            return;
          }
          const node = target?.closest("[data-tree-view-node]");
          if (!node) return;
          const nodeId = node.dataset.value;
          if (nodeId == null) {
            console.warn(`[zag-js/tree-view] Node id not found for node`, node);
            return;
          }
          const isBranchNode = node.hasAttribute("data-branch");
          const keyMap = {
            ArrowDown(event2) {
              if (isModifierKey(event2)) return;
              event2.preventDefault();
              send({
                type: "NODE.ARROW_DOWN",
                id: nodeId,
                shiftKey: event2.shiftKey,
                src: "keyboard"
              });
            },
            ArrowUp(event2) {
              if (isModifierKey(event2)) return;
              event2.preventDefault();
              send({
                type: "NODE.ARROW_UP",
                id: nodeId,
                shiftKey: event2.shiftKey,
                src: "keyboard"
              });
            },
            ArrowLeft(event2) {
              if (isModifierKey(event2) || node.dataset.disabled) return;
              event2.preventDefault();
              send({
                type: "NODE.ARROW_LEFT",
                id: nodeId,
                isBranch: isBranchNode,
                src: "keyboard"
              });
            },
            ArrowRight(event2) {
              if (node.dataset.disabled) return;
              event2.preventDefault();
              if (isBranchNode && node.getAttribute("aria-expanded") === "false") {
                send({
                  type: "NODE.ARROW_RIGHT",
                  id: nodeId,
                  isBranch: true,
                  src: "keyboard"
                });
                return;
              }
              const interactiveCells = getInteractiveCells(node);
              if (interactiveCells.length > 0) getFocusables(interactiveCells[0])[0]?.focus();
            },
            Home(event2) {
              if (isModifierKey(event2)) return;
              event2.preventDefault();
              send({
                type: "NODE.HOME",
                id: nodeId,
                shiftKey: event2.shiftKey,
                src: "keyboard"
              });
            },
            End(event2) {
              if (isModifierKey(event2)) return;
              event2.preventDefault();
              send({
                type: "NODE.END",
                id: nodeId,
                shiftKey: event2.shiftKey,
                src: "keyboard"
              });
            },
            Space(event2) {
              if (node.dataset.disabled) return;
              if (isTypingAhead) {
                send({
                  type: "TREE.TYPEAHEAD",
                  key: event2.key
                });
                return;
              }
              event2.preventDefault();
              if (isCheckboxMode) send({
                type: "CHECKED.TOGGLE",
                value: nodeId,
                isBranch: isBranchNode,
                src: "keyboard"
              });
              else send({
                type: "NODE.CLICK",
                id: nodeId,
                isBranch: isBranchNode,
                src: "keyboard",
                ctrlKey: true
              });
            },
            Enter(event2) {
              if (node.dataset.disabled) return;
              if (isAnchorElement(target) && isModifierKey(event2)) return;
              send({
                type: "NODE.CLICK",
                id: nodeId,
                isBranch: isBranchNode,
                src: "keyboard"
              });
              if (!isAnchorElement(target)) event2.preventDefault();
            },
            "*"(event2) {
              if (node.dataset.disabled) return;
              event2.preventDefault();
              send({
                type: "SIBLINGS.EXPAND",
                id: nodeId,
                src: "keyboard"
              });
            },
            a(event2) {
              if (!isCtrlOrMetaKey(event2) || node.dataset.disabled) return;
              event2.preventDefault();
              send({
                type: "SELECTED.ALL",
                moveFocus: true,
                src: "select-all"
              });
            },
            F2(event2) {
              if (node.dataset.disabled) return;
              const canRenameFn = prop("canRename");
              if (!canRenameFn) return;
              const indexPath = collection2.getIndexPath(nodeId);
              if (indexPath) {
                const node2 = collection2.at(indexPath);
                if (node2 && !canRenameFn(node2, indexPath)) return;
              }
              event2.preventDefault();
              send({
                type: "NODE.RENAME",
                value: nodeId
              });
            }
          };
          const key = getEventKey(event, { dir: prop("dir") });
          const exec = key === "a" && !isCtrlOrMetaKey(event) ? void 0 : keyMap[key];
          if (exec) {
            exec(event);
            return;
          }
          if (!prop("typeahead") || !isTypeaheadKey(event)) return;
          send({
            type: "TREE.TYPEAHEAD",
            key: event.key,
            id: nodeId
          });
          event.preventDefault();
        }
      });
    },
    getNodeState,
    getNodeGroupProps(props) {
      const nodeState = getNodeState(props);
      return normalize.element({
        ...parts.nodeGroup.attrs(scope.id),
        "data-depth": nodeState.depth,
        dir: prop("dir"),
        "data-value": nodeState.value,
        "data-path": props.indexPath.join("/"),
        "data-state": nodeState.expanded ? "open" : "closed",
        "data-disabled": dataAttr(nodeState.disabled),
        "data-loading": dataAttr(nodeState.loading),
        style: { "--depth": nodeState.depth }
      });
    },
    getNodeProps(props) {
      const nodeState = getNodeState(props);
      const { indexPath } = props;
      const siblings = collection2.getSiblingNodes(indexPath);
      const position = indexPath[indexPath.length - 1];
      const posInSet = position == null ? void 0 : position + 1;
      return normalize.element({
        ...parts.node.attrs(scope.id),
        id: nodeState.id,
        dir: prop("dir"),
        role: "row",
        "data-path": props.indexPath.join("/"),
        "data-value": nodeState.value,
        tabIndex: nodeState.focused ? 0 : -1,
        "data-focus": dataAttr(nodeState.focused),
        "aria-level": nodeState.depth,
        "aria-setsize": siblings.length || void 0,
        "aria-posinset": posInSet,
        "aria-selected": nodeState.disabled ? void 0 : nodeState.selected,
        "data-selected": dataAttr(nodeState.selected),
        "aria-expanded": nodeState.isBranch ? nodeState.expanded : void 0,
        "data-state": nodeState.isBranch ? nodeState.expanded ? "open" : "closed" : void 0,
        "aria-disabled": ariaAttr(nodeState.disabled),
        "data-disabled": dataAttr(nodeState.disabled),
        "data-renaming": dataAttr(nodeState.renaming),
        "data-checked": dataAttr(nodeState.checked === true),
        "data-indeterminate": dataAttr(nodeState.checked === "indeterminate"),
        "data-depth": nodeState.depth,
        "data-loading": dataAttr(nodeState.loading),
        "aria-busy": ariaAttr(nodeState.loading),
        "data-branch": dataAttr(nodeState.isBranch),
        style: { "--depth": nodeState.depth },
        onFocus(event) {
          event.stopPropagation();
          send({
            type: "NODE.FOCUS",
            id: nodeState.value
          });
        },
        onClick(event) {
          if (nodeState.disabled) return;
          if (nodeState.loading) return;
          if (!isLeftClick(event)) return;
          if (isAnchorElement(event.currentTarget) && isModifierKey(event)) return;
          if (isInteractiveDescendant(event.currentTarget, getEventTarget(event))) return;
          const isMetaKey = event.metaKey || event.ctrlKey;
          send({
            type: "NODE.CLICK",
            id: nodeState.value,
            isBranch: nodeState.isBranch,
            src: "node-click",
            shiftKey: event.shiftKey,
            ctrlKey: isMetaKey
          });
          event.stopPropagation();
          if (!isAnchorElement(event.currentTarget)) event.preventDefault();
        }
      });
    },
    getNodeExpandTriggerProps(props) {
      const nodeState = getNodeState(props);
      return normalize.element({
        ...parts.nodeExpandTrigger.attrs(scope.id),
        role: "button",
        dir: prop("dir"),
        tabIndex: -1,
        "aria-hidden": true,
        "data-disabled": dataAttr(nodeState.disabled),
        "data-state": nodeState.expanded ? "open" : "closed",
        "data-value": nodeState.value,
        "data-loading": dataAttr(nodeState.loading),
        disabled: nodeState.loading,
        onClick(event) {
          if (nodeState.disabled || nodeState.loading) return;
          send({
            type: "EXPAND_TRIGGER.CLICK",
            id: nodeState.value,
            src: "expand-trigger"
          });
          event.stopPropagation();
        }
      });
    },
    getNodeTextProps(props) {
      const nodeState = getNodeState(props);
      return normalize.element({
        ...parts.nodeText.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(nodeState.disabled),
        "data-selected": dataAttr(nodeState.selected),
        "data-focus": dataAttr(nodeState.focused),
        "data-state": nodeState.isBranch ? nodeState.expanded ? "open" : "closed" : void 0,
        "data-loading": dataAttr(nodeState.loading)
      });
    },
    getNodeIndicatorProps(props) {
      const nodeState = getNodeState(props);
      const { type } = props;
      const hidden = match(type, {
        expanded: false,
        selected: !nodeState.selected,
        checked: nodeState.checked !== true,
        indeterminate: nodeState.checked !== "indeterminate"
      });
      return normalize.element({
        ...parts.nodeIndicator.attrs(scope.id),
        "aria-hidden": true,
        "data-type": type,
        "data-state": type === "expanded" ? nodeState.expanded ? "open" : "closed" : void 0,
        "data-disabled": dataAttr(nodeState.disabled),
        "data-selected": dataAttr(nodeState.selected),
        "data-focus": dataAttr(nodeState.focused),
        "data-loading": dataAttr(nodeState.loading),
        hidden
      });
    },
    getNodeGroupContentProps(props) {
      const nodeState = getNodeState(props);
      return normalize.element({
        ...parts.nodeGroupContent.attrs(scope.id),
        role: "group",
        dir: prop("dir"),
        "data-state": nodeState.expanded ? "open" : "closed",
        "data-depth": nodeState.depth,
        "data-path": props.indexPath.join("/"),
        "data-value": nodeState.value,
        hidden: !nodeState.expanded
      });
    },
    getIndentGuideProps(props) {
      const nodeState = getNodeState(props);
      return normalize.element({
        ...parts.indentGuide.attrs(scope.id),
        "data-depth": nodeState.depth
      });
    },
    getNodeCheckboxProps(props) {
      const nodeState = getNodeState(props);
      const checkedState = nodeState.checked;
      return normalize.element({
        ...parts.nodeCheckbox.attrs(scope.id),
        tabIndex: -1,
        role: "checkbox",
        "aria-label": collection2.stringifyNode(props.node) || void 0,
        "aria-checked": checkedState === true ? "true" : checkedState === false ? "false" : "mixed",
        "data-state": checkedState === true ? "checked" : checkedState === false ? "unchecked" : "indeterminate",
        "data-disabled": dataAttr(nodeState.disabled),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (nodeState.disabled) return;
          if (!isLeftClick(event)) return;
          send({
            type: "CHECKED.TOGGLE",
            value: nodeState.value,
            isBranch: nodeState.isBranch,
            src: "checkbox-click"
          });
          event.stopPropagation();
        },
        onKeyDown(event) {
          if (event.key === " " || event.key === "Enter") {
            event.preventDefault();
            event.stopPropagation();
            send({
              type: "CHECKED.TOGGLE",
              value: nodeState.value,
              isBranch: nodeState.isBranch,
              src: "keyboard"
            });
          }
        }
      });
    },
    getNodeRenameInputProps(props) {
      const nodeState = getNodeState(props);
      return normalize.input({
        ...parts.nodeRenameInput.attrs(scope.id),
        id: getRenameInputId(scope, nodeState.value),
        type: "text",
        "aria-label": translations.renameInputLabel,
        hidden: !nodeState.renaming,
        onKeyDown(event) {
          if (isComposingEvent(event)) return;
          if (event.key === "Escape") {
            send({ type: "RENAME.CANCEL" });
            event.preventDefault();
          }
          if (event.key === "Enter") {
            send({
              type: "RENAME.SUBMIT",
              label: event.currentTarget.value
            });
            event.preventDefault();
          }
          event.stopPropagation();
        },
        onBlur(event) {
          send({
            type: "RENAME.SUBMIT",
            label: event.currentTarget.value
          });
        }
      });
    },
    getNodeCellProps(props) {
      const nodeState = getNodeState(props);
      return normalize.element({
        ...parts.cell.attrs(scope.id),
        role: "gridcell",
        "data-value": nodeState.value
      });
    }
  };
}
function getInteractiveCells(row) {
  return Array.from(row.querySelectorAll('[role="gridcell"]')).filter((cell) => getFocusables(cell).length > 0);
}

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/utils/expand-branch.mjs
function expandBranches(params, values) {
  const { context, prop, refs, event } = params;
  if (!prop("loadChildren")) {
    context.set("expandedValue", (prev) => Array.from(/* @__PURE__ */ new Set([...prev, ...values])));
    return;
  }
  const loadingStatus = context.get("loadingStatus");
  const [loadedValues, loadingValues] = partition(values, (value) => loadingStatus[value] === "loaded");
  if (loadedValues.length > 0) context.set("expandedValue", (prev) => Array.from(/* @__PURE__ */ new Set([...prev, ...loadedValues])));
  if (loadingValues.length === 0) return;
  const collection2 = prop("collection");
  const [nodeWithChildren, nodeWithoutChildren] = partition(loadingValues, (id) => {
    const node = collection2.findNode(id);
    return collection2.getNodeChildren(node).length > 0;
  });
  if (nodeWithChildren.length > 0) context.set("expandedValue", (prev) => Array.from(/* @__PURE__ */ new Set([...prev, ...nodeWithChildren])));
  if (nodeWithoutChildren.length === 0) return;
  context.set("loadingStatus", (prev) => ({
    ...prev,
    ...nodeWithoutChildren.reduce((acc, id) => ({
      ...acc,
      [id]: "loading"
    }), {})
  }));
  const nodesToLoad = nodeWithoutChildren.map((id) => {
    const indexPath = collection2.getIndexPath(id);
    return {
      id,
      indexPath,
      valuePath: collection2.getValuePath(indexPath),
      node: collection2.findNode(id)
    };
  });
  const pendingAborts = refs.get("pendingAborts");
  const loadChildren = prop("loadChildren");
  ensure(loadChildren, () => "[zag-js/tree-view] `loadChildren` is required for async expansion");
  const controllers = [];
  const proms = nodesToLoad.map(({ id, indexPath, valuePath, node }) => {
    const existingAbort = pendingAborts.get(id);
    if (existingAbort) {
      existingAbort.abort();
      pendingAborts.delete(id);
    }
    const abortController = new AbortController();
    pendingAborts.set(id, abortController);
    controllers.push(abortController);
    return loadChildren({
      valuePath,
      indexPath,
      node,
      signal: abortController.signal
    });
  });
  Promise.allSettled(proms).then((results) => {
    const loadedValues2 = [];
    const nodeWithErrors = [];
    const nextLoadingStatus = { ...context.get("loadingStatus") };
    let collection3 = prop("collection");
    results.forEach((result, index) => {
      const { id, indexPath, node, valuePath } = nodesToLoad[index];
      if (pendingAborts.get(id) === controllers[index]) pendingAborts.delete(id);
      if (result.status === "fulfilled") {
        nextLoadingStatus[id] = "loaded";
        loadedValues2.push(id);
        collection3 = collection3.replace(indexPath, {
          ...node,
          children: result.value
        });
      } else {
        Reflect.deleteProperty(nextLoadingStatus, id);
        nodeWithErrors.push({
          node,
          error: result.reason,
          indexPath,
          valuePath
        });
      }
    });
    context.set("loadingStatus", nextLoadingStatus);
    if (loadedValues2.length) {
      refs.set("expandReason", event.src);
      context.set("expandedValue", (prev) => Array.from(/* @__PURE__ */ new Set([...prev, ...loadedValues2])));
      refs.set("expandReason", void 0);
      prop("onLoadChildrenComplete")?.({ collection: collection3 });
    }
    if (nodeWithErrors.length) prop("onLoadChildrenError")?.({ nodes: nodeWithErrors });
  });
}

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/typeof.mjs
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPrimitive.mjs
function toPrimitive(t, e) {
  if ("object" != _typeof(t) || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i = r.call(t, e || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
}

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/toPropertyKey.mjs
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/_virtual/_@oxc-project_runtime@0.162.0/helpers/esm/defineProperty.mjs
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/utils/visible-tree.mjs
var VisibleTree = class {
  constructor(collection2, expandedValue) {
    this.collection = collection2;
    _defineProperty(this, "nodes", void 0);
    _defineProperty(this, "keys", void 0);
    _defineProperty(this, "positions", /* @__PURE__ */ new Map());
    this.nodes = collection2.getVisibleNodes(expandedValue);
    this.keys = this.nodes.map(({ node }, index) => {
      const value = collection2.getNodeValue(node);
      this.positions.set(value, index);
      return value;
    });
  }
  values() {
    return this.keys;
  }
  getIndex(value) {
    return this.positions.get(value);
  }
  getNode(value) {
    const index = this.getIndex(value);
    return index == null ? void 0 : this.nodes[index];
  }
  getFirstNode() {
    return this.findEnabled(0, 1);
  }
  getLastNode() {
    return this.findEnabled(this.nodes.length - 1, -1);
  }
  getNextNode(value) {
    const index = this.getIndex(value);
    return index == null ? void 0 : this.findEnabled(index + 1, 1);
  }
  getPreviousNode(value) {
    const index = this.getIndex(value);
    return index == null ? void 0 : this.findEnabled(index - 1, -1);
  }
  findEnabled(start, direction) {
    for (let index = start; index >= 0 && index < this.nodes.length; index += direction) {
      const node = this.nodes[index].node;
      if (!this.collection.getNodeDisabled(node)) return node;
    }
  }
};
function createVisibleTreeCache() {
  let previousCollection;
  let previousExpanded = [];
  let tree;
  return (collection2, expandedValue) => {
    const unchanged = collection2 === previousCollection && expandedValue.length === previousExpanded.length && expandedValue.every((value, index) => value === previousExpanded[index]);
    if (tree && unchanged) return tree;
    tree = new VisibleTree(collection2, expandedValue);
    previousCollection = collection2;
    previousExpanded = Array.from(expandedValue);
    return tree;
  };
}

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/utils/tree-state.mjs
var sameValues = (previous, next) => previous.length === next.length && next.every((value, index) => value === previous[index]);
function createMembershipCache() {
  let previous = [];
  let values = /* @__PURE__ */ new Set();
  return (next) => {
    if (!sameValues(previous, next)) {
      previous = Array.from(next);
      values = new Set(next);
    }
    return values;
  };
}
function createTreeState() {
  let checkedTree;
  let checkedValues = [];
  let checkedStates = /* @__PURE__ */ new Map();
  return {
    visible: createVisibleTreeCache(),
    expanded: createMembershipCache(),
    selected: createMembershipCache(),
    checked(tree, values) {
      if (tree !== checkedTree || !sameValues(checkedValues, values)) {
        checkedStates = getTreeCheckedStates(tree, values);
        checkedValues = Array.from(values);
        checkedTree = tree;
      }
      return checkedStates;
    }
  };
}

// ../node_modules/.pnpm/@zag-js+tree-view@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/tree-view/dist/tree-view.machine.mjs
var { and } = createGuards();
var machine = createMachine({
  props({ props }) {
    return {
      selectionMode: "single",
      collection: collection.empty(),
      typeahead: true,
      expandOnClick: true,
      defaultExpandedValue: [],
      defaultSelectedValue: [],
      ...props
    };
  },
  initialState() {
    return "idle";
  },
  context({ prop, bindable, getContext, getEvent, getRefs }) {
    return {
      expandedValue: bindable(() => ({
        defaultValue: prop("defaultExpandedValue"),
        value: prop("expandedValue"),
        isEqual,
        onChange(expandedValue) {
          const focusedValue = getContext().get("focusedValue");
          const reason = getRefs().get("expandReason") ?? getEvent().src;
          prop("onExpandedChange")?.({
            expandedValue,
            focusedValue,
            reason,
            get expandedNodes() {
              return prop("collection").findNodes(expandedValue);
            }
          });
        }
      })),
      selectedValue: bindable(() => ({
        defaultValue: prop("defaultSelectedValue"),
        value: prop("selectedValue"),
        isEqual,
        onChange(selectedValue) {
          const focusedValue = getContext().get("focusedValue");
          prop("onSelectionChange")?.({
            selectedValue,
            focusedValue,
            reason: getEvent().src,
            get selectedNodes() {
              return prop("collection").findNodes(selectedValue);
            }
          });
        }
      })),
      focusedValue: bindable(() => ({
        defaultValue: prop("defaultFocusedValue") || null,
        value: prop("focusedValue"),
        onChange(focusedValue) {
          prop("onFocusChange")?.({
            focusedValue,
            get focusedNode() {
              return focusedValue ? prop("collection").findNode(focusedValue) : null;
            }
          });
        }
      })),
      loadingStatus: bindable(() => ({ defaultValue: {} })),
      checkedValue: bindable(() => ({
        defaultValue: prop("defaultCheckedValue") || [],
        value: prop("checkedValue"),
        isEqual,
        onChange(value) {
          const reason = getEvent().src;
          prop("onCheckedChange")?.({
            checkedValue: value,
            reason
          });
        }
      })),
      renamingValue: bindable(() => ({
        sync: true,
        defaultValue: null
      }))
    };
  },
  refs() {
    return {
      expandReason: void 0,
      treeState: createTreeState(),
      typeaheadState: createTypeahead(),
      pendingAborts: /* @__PURE__ */ new Map(),
      focusNodeFrame: AnimationFrame.create(),
      renameSyncFrame: AnimationFrame.create(),
      renameFocusFrame: AnimationFrame.create()
    };
  },
  computed: {
    isMultipleSelection: ({ prop }) => prop("selectionMode") === "multiple",
    isCheckboxMode: ({ prop }) => prop("checkedValue") !== void 0 || prop("defaultCheckedValue") !== void 0,
    isTypingAhead: ({ refs }) => refs.get("typeaheadState").typing(),
    visibleTree: ({ prop, context, refs }) => refs.get("treeState").visible(prop("collection"), context.get("expandedValue")),
    visibleNodes: ({ computed }) => computed("visibleTree").nodes,
    checkedStates: ({ prop, context, refs }) => refs.get("treeState").checked(prop("collection"), context.get("checkedValue"))
  },
  on: {
    "EXPANDED.SET": { actions: ["setExpanded"] },
    "EXPANDED.CLEAR": { actions: ["clearExpanded"] },
    "EXPANDED.ALL": { actions: ["expandAllBranches"] },
    "BRANCH.EXPAND": { actions: ["expandBranches"] },
    "BRANCH.COLLAPSE": { actions: ["collapseBranches"] },
    "SELECTED.SET": { actions: ["setSelected"] },
    "SELECTED.ALL": [{
      guard: and("isMultipleSelection", "moveFocus"),
      actions: ["selectAllNodes", "focusTreeLastNode"]
    }, {
      guard: "isMultipleSelection",
      actions: ["selectAllNodes"]
    }],
    "SELECTED.CLEAR": { actions: ["clearSelected"] },
    "NODE.SELECT": { actions: ["selectNode"] },
    "NODE.DESELECT": { actions: ["deselectNode"] },
    "CHECKED.TOGGLE": { actions: ["toggleChecked"] },
    "CHECKED.SET": { actions: ["setChecked"] },
    "CHECKED.CLEAR": { actions: ["clearChecked"] },
    "NODE.FOCUS": { actions: ["setFocusedNode"] },
    "NODE.ARROW_DOWN": [{
      guard: and("isShiftKey", "isMultipleSelection"),
      actions: ["extendSelectionToNextNode", "focusTreeNextNode"]
    }, { actions: ["focusTreeNextNode"] }],
    "NODE.ARROW_UP": [{
      guard: and("isShiftKey", "isMultipleSelection"),
      actions: ["extendSelectionToPrevNode", "focusTreePrevNode"]
    }, { actions: ["focusTreePrevNode"] }],
    "NODE.ARROW_LEFT": [{
      guard: and("isBranchNode", "isBranchExpanded"),
      actions: ["collapseBranch"]
    }, { actions: ["focusBranchNode"] }],
    "NODE.ARROW_RIGHT": {
      guard: "isBranchNode",
      actions: ["expandBranch"]
    },
    "SIBLINGS.EXPAND": { actions: ["expandSiblingBranches"] },
    "NODE.HOME": [{
      guard: and("isShiftKey", "isMultipleSelection"),
      actions: ["extendSelectionToFirstNode", "focusTreeFirstNode"]
    }, { actions: ["focusTreeFirstNode"] }],
    "NODE.END": [{
      guard: and("isShiftKey", "isMultipleSelection"),
      actions: ["extendSelectionToLastNode", "focusTreeLastNode"]
    }, { actions: ["focusTreeLastNode"] }],
    "NODE.CLICK": [
      {
        guard: and("isCtrlKey", "isMultipleSelection"),
        actions: ["toggleNodeSelection"]
      },
      {
        guard: and("isShiftKey", "isMultipleSelection"),
        actions: ["extendSelectionToNode"]
      },
      {
        guard: and("isBranchNode", "expandOnClick"),
        actions: ["selectNode", "toggleBranchNode"]
      },
      { actions: ["selectNode"] }
    ],
    "EXPAND_TRIGGER.CLICK": { actions: ["toggleBranchNode"] },
    "TREE.TYPEAHEAD": { actions: ["focusMatchedNode"] }
  },
  exit: [
    "clearPendingAborts",
    "cancelFrames",
    "resetTypeahead"
  ],
  states: {
    idle: { on: { "NODE.RENAME": {
      target: "renaming",
      actions: ["setRenamingValue"]
    } } },
    renaming: {
      exit: ["cancelRenameFrames"],
      entry: ["syncRenameInput", "focusRenameInput"],
      on: {
        "RENAME.SUBMIT": {
          guard: "isRenameLabelValid",
          target: "idle",
          actions: ["submitRenaming"]
        },
        "RENAME.CANCEL": {
          target: "idle",
          actions: ["cancelRenaming"]
        }
      }
    }
  },
  implementations: {
    guards: {
      isBranchNode: ({ event }) => !!event.isBranch,
      isBranchExpanded: ({ context, event }) => context.get("expandedValue").includes(event.id),
      isShiftKey: ({ event }) => event.shiftKey,
      isCtrlKey: ({ event }) => event.ctrlKey,
      isMultipleSelection: ({ prop }) => prop("selectionMode") === "multiple",
      moveFocus: ({ event }) => !!event.moveFocus,
      expandOnClick: ({ prop }) => !!prop("expandOnClick"),
      isRenameLabelValid: ({ event }) => event.label.trim() !== ""
    },
    actions: {
      resetTypeahead({ refs }) {
        refs.get("typeaheadState").reset();
      },
      selectNode({ context, event, prop }) {
        const value = event.id || event.value;
        if (value == null) return;
        const values = toArray(value).filter(Boolean);
        if (!values.length) return;
        const last = values[values.length - 1];
        context.set("selectedValue", (prev) => {
          if (!event.additive || prop("selectionMode") !== "multiple") return [last];
          return Array.from(/* @__PURE__ */ new Set([...prev, ...values]));
        });
      },
      deselectNode({ context, event }) {
        const value = toArray(event.id || event.value);
        context.set("selectedValue", (prev) => prev.filter((v) => !value.includes(v)));
      },
      setFocusedNode({ context, event }) {
        context.set("focusedValue", event.id);
      },
      toggleBranchNode({ context, event, action }) {
        action(context.get("expandedValue").includes(event.id) ? ["collapseBranch"] : ["expandBranch"]);
      },
      expandBranch(params) {
        const { event } = params;
        expandBranches(params, [event.id]);
      },
      expandBranches(params) {
        const { context, event } = params;
        const valuesToExpand = toArray(event.value);
        expandBranches(params, diff(valuesToExpand, context.get("expandedValue")));
      },
      collapseBranch({ context, event }) {
        context.set("expandedValue", (prev) => prev.filter((v) => v !== event.id));
      },
      collapseBranches(params) {
        const { context, event } = params;
        const value = toArray(event.value);
        context.set("expandedValue", (prev) => prev.filter((v) => !value.includes(v)));
      },
      setExpanded({ context, event }) {
        if (!isArray(event.value)) return;
        context.set("expandedValue", event.value);
      },
      clearExpanded({ context }) {
        context.set("expandedValue", []);
      },
      setSelected({ context, event }) {
        if (!isArray(event.value)) return;
        context.set("selectedValue", event.value);
      },
      clearSelected({ context }) {
        context.set("selectedValue", []);
      },
      focusTreeFirstNode(params) {
        const { prop, scope, refs, computed } = params;
        const collection2 = prop("collection");
        const firstNode = computed("visibleTree").getFirstNode();
        if (!firstNode) return;
        const firstValue = collection2.getNodeValue(firstNode);
        if (scrollToNode(params, firstValue)) refs.get("focusNodeFrame").request(() => focusNode(scope, firstValue));
        else focusNode(scope, firstValue);
      },
      focusTreeLastNode(params) {
        const { prop, scope, refs, computed } = params;
        const collection2 = prop("collection");
        const lastNode = computed("visibleTree").getLastNode();
        if (!lastNode) return;
        const lastValue = collection2.getNodeValue(lastNode);
        if (scrollToNode(params, lastValue)) refs.get("focusNodeFrame").request(() => focusNode(scope, lastValue));
        else focusNode(scope, lastValue);
      },
      focusTreeNextNode(params) {
        const { event, prop, scope, refs, computed } = params;
        const collection2 = prop("collection");
        const nextNode = computed("visibleTree").getNextNode(event.id);
        if (!nextNode) return;
        const nextValue = collection2.getNodeValue(nextNode);
        if (scrollToNode(params, nextValue)) refs.get("focusNodeFrame").request(() => focusNode(scope, nextValue));
        else focusNode(scope, nextValue);
      },
      focusTreePrevNode(params) {
        const { event, prop, scope, refs, computed } = params;
        const collection2 = prop("collection");
        const prevNode = computed("visibleTree").getPreviousNode(event.id);
        if (!prevNode) return;
        const prevValue = collection2.getNodeValue(prevNode);
        if (scrollToNode(params, prevValue)) refs.get("focusNodeFrame").request(() => focusNode(scope, prevValue));
        else focusNode(scope, prevValue);
      },
      focusBranchNode(params) {
        const { event, prop, scope, refs } = params;
        const collection2 = prop("collection");
        const parentNode = collection2.getParentNode(event.id);
        const parentValue = parentNode ? collection2.getNodeValue(parentNode) : void 0;
        if (!parentValue) return;
        if (scrollToNode(params, parentValue)) refs.get("focusNodeFrame").request(() => focusNode(scope, parentValue));
        else focusNode(scope, parentValue);
      },
      selectAllNodes({ context, prop }) {
        context.set("selectedValue", prop("collection").getValues());
      },
      focusMatchedNode(params) {
        const { context, prop, refs, event, scope, computed } = params;
        const collection2 = prop("collection");
        const values = computed("visibleNodes").map(({ node }) => collection2.getNodeValue(node));
        const value = findByText(values, refs.get("typeaheadState").type(event.key), {
          activeIndex: values.indexOf(context.get("focusedValue")),
          itemToString: (value2) => collection2.stringifyNode(collection2.findNode(value2)) ?? ""
        });
        if (!value) return;
        if (scrollToNode(params, value)) refs.get("focusNodeFrame").request(() => focusNode(scope, value));
        else focusNode(scope, value);
      },
      toggleNodeSelection({ context, event }) {
        const selectedValue = addOrRemove(context.get("selectedValue"), event.id);
        context.set("selectedValue", selectedValue);
      },
      expandAllBranches(params) {
        const { context, prop } = params;
        const branchValues = prop("collection").getBranchValues();
        const valuesToExpand = diff(branchValues, context.get("expandedValue"));
        expandBranches(params, valuesToExpand);
      },
      expandSiblingBranches(params) {
        const { context, event, prop } = params;
        const collection2 = prop("collection");
        const indexPath = collection2.getIndexPath(event.id);
        if (!indexPath) return;
        const values = collection2.getSiblingNodes(indexPath).filter((node) => collection2.isBranchNode(node)).map((node) => collection2.getNodeValue(node));
        const valuesToExpand = diff(values, context.get("expandedValue"));
        expandBranches(params, valuesToExpand);
      },
      extendSelectionToNode(params) {
        const { context, event, prop, computed } = params;
        const collection2 = prop("collection");
        const firstNode = computed("visibleTree").getFirstNode();
        const anchorValue = context.get("selectedValue")[0] || firstNode && collection2.getNodeValue(firstNode);
        if (anchorValue == null) return;
        const targetValue = event.id;
        let values = [anchorValue, targetValue];
        let hits = 0;
        for (const nodeValue of computed("visibleTree").values()) {
          if (hits === 1) values.push(nodeValue);
          if (nodeValue === anchorValue || nodeValue === targetValue) hits++;
        }
        context.set("selectedValue", Array.from(new Set(values)));
      },
      extendSelectionToNextNode(params) {
        const { context, event, prop, computed } = params;
        const collection2 = prop("collection");
        const nextNode = computed("visibleTree").getNextNode(event.id);
        if (!nextNode) return;
        const values = new Set(context.get("selectedValue"));
        const nextValue = collection2.getNodeValue(nextNode);
        if (nextValue == null) return;
        if (values.has(event.id) && values.has(nextValue)) values.delete(event.id);
        else if (!values.has(nextValue)) values.add(nextValue);
        context.set("selectedValue", Array.from(values));
      },
      extendSelectionToPrevNode(params) {
        const { context, event, prop, computed } = params;
        const collection2 = prop("collection");
        const prevNode = computed("visibleTree").getPreviousNode(event.id);
        if (!prevNode) return;
        const values = new Set(context.get("selectedValue"));
        const prevValue = collection2.getNodeValue(prevNode);
        if (prevValue == null) return;
        if (values.has(event.id) && values.has(prevValue)) values.delete(event.id);
        else if (!values.has(prevValue)) values.add(prevValue);
        context.set("selectedValue", Array.from(values));
      },
      extendSelectionToFirstNode({ context, computed }) {
        const currentSelection = context.get("selectedValue")[0];
        const values = [];
        for (const nodeValue of computed("visibleTree").values()) {
          values.push(nodeValue);
          if (nodeValue === currentSelection) break;
        }
        context.set("selectedValue", values);
      },
      extendSelectionToLastNode({ context, computed }) {
        const currentSelection = context.get("selectedValue")[0];
        const values = [];
        let current = false;
        for (const nodeValue of computed("visibleTree").values()) {
          if (nodeValue === currentSelection) current = true;
          if (current) values.push(nodeValue);
        }
        context.set("selectedValue", values);
      },
      clearPendingAborts({ refs }) {
        const aborts = refs.get("pendingAborts");
        aborts.forEach((abort) => abort.abort());
        aborts.clear();
      },
      toggleChecked({ context, event, prop }) {
        const collection2 = prop("collection");
        context.set("checkedValue", (prev) => event.isBranch ? toggleTreeChecked(collection2, prev, event.value) : addOrRemove(prev, event.value));
      },
      setChecked({ context, event }) {
        context.set("checkedValue", event.value);
      },
      clearChecked({ context }) {
        context.set("checkedValue", []);
      },
      setRenamingValue({ context, event, prop }) {
        context.set("renamingValue", event.value);
        const onRenameStartFn = prop("onRenameStart");
        if (onRenameStartFn) {
          const collection2 = prop("collection");
          const indexPath = collection2.getIndexPath(event.value);
          if (indexPath) {
            const node = collection2.at(indexPath);
            if (node) onRenameStartFn({
              value: event.value,
              node,
              indexPath
            });
          }
        }
      },
      submitRenaming({ context, event, prop, scope }) {
        const renamingValue = context.get("renamingValue");
        if (!renamingValue) return;
        const indexPath = prop("collection").getIndexPath(renamingValue);
        if (!indexPath) return;
        const trimmedLabel = event.label.trim();
        const onBeforeRenameFn = prop("onBeforeRename");
        if (onBeforeRenameFn) {
          if (!onBeforeRenameFn({
            value: renamingValue,
            label: trimmedLabel,
            indexPath
          })) {
            context.set("renamingValue", null);
            focusNode(scope, renamingValue);
            return;
          }
        }
        prop("onRenameComplete")?.({
          value: renamingValue,
          label: trimmedLabel,
          indexPath
        });
        context.set("renamingValue", null);
        focusNode(scope, renamingValue);
      },
      cancelRenaming({ context, scope }) {
        const renamingValue = context.get("renamingValue");
        context.set("renamingValue", null);
        if (renamingValue) focusNode(scope, renamingValue);
      },
      syncRenameInput({ context, scope, prop, refs }) {
        refs.get("renameSyncFrame").request(() => {
          const renamingValue = context.get("renamingValue");
          if (!renamingValue) return;
          const collection2 = prop("collection");
          const node = collection2.findNode(renamingValue);
          if (!node) return;
          const label = collection2.stringifyNode(node);
          const inputEl = getRenameInputEl(scope, renamingValue);
          setElementValue(inputEl, label);
        });
      },
      focusRenameInput({ context, scope, refs }) {
        refs.get("renameFocusFrame").request(() => {
          const renamingValue = context.get("renamingValue");
          if (!renamingValue) return;
          const inputEl = getRenameInputEl(scope, renamingValue);
          if (!inputEl) return;
          inputEl.focus();
          inputEl.select();
        });
      },
      cancelRenameFrames({ refs }) {
        refs.get("renameSyncFrame").cancel();
        refs.get("renameFocusFrame").cancel();
      },
      cancelFrames({ refs }) {
        refs.get("focusNodeFrame").cancel();
        refs.get("renameSyncFrame").cancel();
        refs.get("renameFocusFrame").cancel();
      }
    }
  }
});
function scrollToNode(params, value) {
  const { prop, scope, computed } = params;
  const scrollToIndexFn = prop("scrollToIndexFn");
  if (!scrollToIndexFn) return false;
  const visibleTree = computed("visibleTree");
  const index = visibleTree.getIndex(value);
  if (index == null) return false;
  const { node, indexPath } = visibleTree.getNode(value);
  scrollToIndexFn({
    index,
    node,
    indexPath,
    getElement: () => scope.getById(getNodeId(scope, value))
  });
  return true;
}

// components/tree-view.ts
function createTreeCollection2(rootNode) {
  return collection({
    nodeToValue: (node) => node.value,
    nodeToString: (node) => node.name,
    rootNode
  });
}
var parts2 = anatomy.build();
var TreeView = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  treeCollection;
  constructor(el, props) {
    const { rootNode, ...rest } = props;
    const treeCollection = createTreeCollection2(rootNode);
    super(el, { ...rest, collection: treeCollection });
    this.treeCollection = treeCollection;
  }
  replaceRootNode(rootNode) {
    const treeCollection = createTreeCollection2(rootNode);
    this.treeCollection = treeCollection;
    this.updateProps({ collection: treeCollection });
  }
  getNodeAt(indexPath) {
    if (indexPath.length === 0) return void 0;
    let current = this.treeCollection.rootNode;
    for (const i of indexPath) {
      current = current?.children?.[i];
      if (!current) return void 0;
    }
    return current;
  }
  spreadNodeCell(nodeEl, nodeProps) {
    const cellEl = this.queryPart(parts2.cell, { root: nodeEl });
    if (cellEl) this.spreadProps(cellEl, this.api.getNodeCellProps(nodeProps));
  }
  updateExistingTree(treeEl) {
    this.spreadProps(treeEl, this.api.getTreeProps());
    const animation = this.el.dataset.animation ?? "instant";
    const isOwnedByTree = (el) => el.closest("[data-tree-view-tree]") === treeEl;
    const branches = treeEl.querySelectorAll(partSelector(parts2.nodeGroup));
    for (const branchEl of branches) {
      if (!isOwnedByTree(branchEl)) continue;
      const pathRaw = branchEl.getAttribute("data-path");
      if (pathRaw == null) continue;
      const indexPath = pathRaw.split("/").map((s) => parseInt(s, 10));
      const node = this.getNodeAt(indexPath);
      if (!node) continue;
      const nodeProps = { indexPath, node };
      this.spreadProps(branchEl, this.api.getNodeGroupProps(nodeProps));
      branchEl.setAttribute("role", "presentation");
      const controlEl = this.queryPart(parts2.node, { root: branchEl });
      if (controlEl) {
        this.spreadProps(controlEl, this.api.getNodeProps(nodeProps));
        this.spreadNodeCell(controlEl, nodeProps);
      }
      const textEl = this.queryPart(parts2.nodeText, { root: branchEl });
      if (textEl) this.spreadProps(textEl, this.api.getNodeTextProps(nodeProps));
      const indicatorEl = this.queryPart(parts2.nodeIndicator, { root: branchEl });
      if (indicatorEl)
        this.spreadProps(
          indicatorEl,
          this.api.getNodeIndicatorProps({ ...nodeProps, type: "expanded" })
        );
      const contentEl = this.queryPart(parts2.nodeGroupContent, { root: branchEl });
      if (contentEl) {
        const contentPropsRaw = this.api.getNodeGroupContentProps(nodeProps);
        if (animation === "instant") {
          this.spreadProps(contentEl, contentPropsRaw);
        } else if (animation === "js" || animation === "custom") {
          this.spreadProps(
            contentEl,
            stripHiddenFromProps(contentPropsRaw)
          );
          contentEl.removeAttribute("hidden");
        }
        contentEl.setAttribute("role", "presentation");
      }
      const indentGuideEl = this.queryPart(parts2.indentGuide, { root: branchEl });
      if (indentGuideEl) {
        this.spreadProps(indentGuideEl, this.api.getIndentGuideProps(nodeProps));
        indentGuideEl.setAttribute("role", "presentation");
      }
    }
    const items = treeEl.querySelectorAll(partSelector(parts2.node));
    for (const itemEl of items) {
      if (!isOwnedByTree(itemEl)) continue;
      if (itemEl.parentElement?.matches(partSelector(parts2.nodeGroup))) continue;
      const pathRaw = itemEl.getAttribute("data-path");
      if (pathRaw == null) continue;
      const indexPath = pathRaw.split("/").map((s) => parseInt(s, 10));
      const node = this.getNodeAt(indexPath);
      if (!node) continue;
      const nodeProps = { indexPath, node };
      this.spreadProps(itemEl, this.api.getNodeProps(nodeProps));
      this.spreadNodeCell(itemEl, nodeProps);
      const itemTextEl = this.queryPart(parts2.nodeText, { root: itemEl });
      if (itemTextEl) this.spreadProps(itemTextEl, this.api.getNodeTextProps(nodeProps));
      const itemIndicatorEl = this.queryPart(parts2.nodeIndicator, { root: itemEl });
      if (itemIndicatorEl)
        this.spreadProps(
          itemIndicatorEl,
          this.api.getNodeIndicatorProps({ ...nodeProps, type: "selected" })
        );
    }
  }
  syncTree = () => {
    const treeEl = this.queryPart(parts2.tree);
    if (!treeEl) return;
    this.spreadProps(treeEl, this.api.getTreeProps());
    this.updateExistingTree(treeEl);
  };
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const label = this.queryPart(parts2.label);
    if (label) this.spreadProps(label, this.api.getLabelProps());
    this.syncTree();
  }
};

// hooks/tree-view.ts
function readExpandedAttr(el) {
  return el.getAttribute("data-default-expanded-value") ?? "";
}
function readSelectedAttr(el) {
  return el.getAttribute("data-default-selected-value") ?? "";
}
function parseRootNode(el) {
  const raw = el.dataset.tree;
  const empty = { value: "", name: "", children: [] };
  if (raw == null || raw === "") {
    console.error("TreeView: missing data-tree");
    return empty;
  }
  return safeParseJson(raw, empty);
}
var BRANCH_CONTENT_SELECTOR = "[data-tree-view-node-group-content]";
function readTreeViewInteractionProps(el) {
  return {
    selectionMode: getString(el, "selectionMode") ?? "single",
    typeahead: el.dataset.typeahead !== "false",
    dir: getDir(el)
  };
}
var TreeViewHook = createZagLiveHook({
  key: "treeView",
  mount(hook, { dom, server }) {
    const el = hook.el;
    const self = hook;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const rootNode = parseRootNode(el);
    hook.lastDataTree = el.dataset.tree;
    self.lastExpanded = getStringList(el, "defaultExpandedValue") ?? [];
    self.lastSelected = getStringList(el, "defaultSelectedValue") ?? [];
    self.lastExpandedAttr = readExpandedAttr(el);
    self.lastSelectedAttr = readSelectedAttr(el);
    const treeView = new TreeView(el, {
      id: el.id,
      rootNode,
      defaultExpandedValue: getStringList(el, "defaultExpandedValue") ?? [],
      defaultSelectedValue: getStringList(el, "defaultSelectedValue") ?? [],
      selectionMode: getString(el, "selectionMode") ?? "single",
      typeahead: el.dataset.typeahead !== "false",
      dir: getDir(el),
      onSelectionChange: (details) => {
        const redirectOn = getBoolean(el, "redirect");
        const value = details.selectedValue?.length ? details.selectedValue[0] : void 0;
        const itemEl = value ? el.querySelector(
          `[data-tree-view-node][data-value="${CSS.escape(value)}"]`
        ) : null;
        const isItem = !!itemEl && !itemEl.parentElement?.matches("[data-tree-view-node-group]");
        if (redirectOn && isItem) {
          performRedirect(readDomItemRedirect(itemEl, value), { liveSocket: hook.liveSocket });
        }
        const next = details.selectedValue ?? [];
        const previousSelectedValue = self.lastSelected ?? [];
        const { added, removed } = diffStringValues(next, previousSelectedValue);
        self.lastSelected = next;
        const payload = {
          id: el.id,
          selectedValue: next,
          previousSelectedValue,
          added,
          removed,
          focusedValue: details.focusedValue,
          isItem
        };
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload,
          serverEventName: getString(el, "onSelectionChange"),
          clientEventName: getString(el, "onSelectionChangeClient")
        });
      },
      onExpandedChange: (details) => {
        const next = details.expandedValue ?? [];
        const previousExpandedValue = self.lastExpanded ?? [];
        const { added, removed } = diffStringValues(next, previousExpandedValue);
        self.lastExpanded = next;
        const payload = {
          id: el.id,
          expandedValue: next,
          previousExpandedValue,
          added,
          removed,
          focusedValue: details.focusedValue
        };
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload,
          serverEventName: getString(el, "onExpandedChange"),
          clientEventName: getString(el, "onExpandedChangeClient")
        });
        runHeightOpenTransition({
          el,
          selector: BRANCH_CONTENT_SELECTOR,
          prevOpen: previousExpandedValue,
          nextOpen: next,
          resolveValue: contentDatasetValue
        });
      }
    });
    prepareJsHeightInitialState(el, BRANCH_CONTENT_SELECTOR);
    const hookApi = { el, pushEvent, canPushServer: canPush };
    const emitSelectedValue = createValueEmitter(hookApi, {
      getValue: () => treeView.api.selectedValue,
      serverEventName: "tree_view_value_response",
      domEventName: "tree-view-value"
    });
    const emitExpandedValue = createValueEmitter(hookApi, {
      getValue: () => treeView.api.expandedValue,
      serverEventName: "tree_view_expanded_value_response",
      domEventName: "tree-view-expanded-value"
    });
    dom.add("corex:tree-view:set-expanded-value", (event) => {
      treeView.api.setExpandedValue(event.detail.value);
    });
    dom.add("corex:tree-view:set-selected-value", (event) => {
      treeView.api.setSelectedValue(event.detail.value);
    });
    dom.add("corex:tree-view:value", (event) => {
      emitSelectedValue(parseRespondTo(event.detail));
    });
    dom.add("corex:tree-view:expanded-value", (event) => {
      emitExpandedValue(parseRespondTo(event.detail));
    });
    server.add(
      "tree_view_set_expanded_value",
      (payload) => {
        if (!idMatches(el.id, readPayloadId(payload))) return;
        treeView.api.setExpandedValue(payload.value);
      }
    );
    server.add(
      "tree_view_set_selected_value",
      (payload) => {
        if (!idMatches(el.id, readPayloadId(payload))) return;
        treeView.api.setSelectedValue(payload.value);
      }
    );
    server.add("tree_view_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitSelectedValue(parseRespondTo(payload));
    });
    server.add("tree_view_expanded_value", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      emitExpandedValue(parseRespondTo(payload));
    });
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
    const selected = getStringList(el, "defaultSelectedValue") ?? [];
    const expanded = getStringList(el, "defaultExpandedValue") ?? [];
    const expandedAttr = readExpandedAttr(el);
    const selectedAttr = readSelectedAttr(el);
    const expandedAttrChanged = expandedAttr !== hook.lastExpandedAttr;
    const selectedAttrChanged = selectedAttr !== hook.lastSelectedAttr;
    hook.lastExpandedAttr = expandedAttr;
    hook.lastSelectedAttr = selectedAttr;
    tv.updateProps(interaction);
    if (expandedAttrChanged) tv.api.setExpandedValue(expanded);
    if (selectedAttrChanged) tv.api.setSelectedValue(selected);
  }
});
export {
  TreeViewHook as TreeView,
  parseRootNode,
  readExpandedAttr,
  readSelectedAttr,
  readTreeViewInteractionProps
};
