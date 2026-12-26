import { VanillaMachine } from "@zag-js/vanilla";
import { collection, connect, machine, type Props, anatomy, type Api } from "@zag-js/tree-view";
import { Component, partSelector, type SchemaOf, withSpecIds } from "../lib/core";
import { stripHiddenFromProps } from "../lib/animation";

export interface TreeNode {
  value: string;
  name: string;
  children?: TreeNode[];
  to?: string;
  redirect?: "href" | "patch" | "navigate" | false;
  new_tab?: boolean;
  disabled?: boolean;
}

function createTreeCollection(rootNode: TreeNode) {
  return collection<TreeNode>({
    nodeToValue: (node) => node.value,
    nodeToString: (node) => node.name,
    rootNode,
  });
}

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class TreeView extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("tree-view", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  private treeCollection: ReturnType<typeof collection<TreeNode>>;

  constructor(el: HTMLElement | null, props: Omit<Props, "collection"> & { rootNode: TreeNode }) {
    const { rootNode, ...rest } = props;
    const treeCollection = createTreeCollection(rootNode);
    super(el, { ...rest, collection: treeCollection } as Props);
    this.treeCollection = treeCollection;
  }

  replaceRootNode(rootNode: TreeNode): void {
    const treeCollection = createTreeCollection(rootNode);
    this.treeCollection = treeCollection;
    this.updateProps({ collection: treeCollection });
  }

  private getNodeAt(indexPath: number[]): TreeNode | undefined {
    if (indexPath.length === 0) return undefined;
    let current: TreeNode | undefined = this.treeCollection.rootNode as TreeNode;
    for (const i of indexPath) {
      current = current?.children?.[i];
      if (!current) return undefined;
    }
    return current;
  }

  private spreadNodeCell(nodeEl: HTMLElement, nodeProps: { indexPath: number[]; node: TreeNode }) {
    const cellEl = this.queryPart(parts.cell, { root: nodeEl });
    if (cellEl) this.spreadProps(cellEl, this.api.getNodeCellProps(nodeProps));
  }

  private updateExistingTree(treeEl: HTMLElement) {
    this.spreadProps(treeEl, this.api.getTreeProps());

    const animation = this.el.dataset.animation ?? "instant";

    const isOwnedByTree = (el: Element) => el.closest("[data-tree-view-tree]") === treeEl;

    const branches = treeEl.querySelectorAll<HTMLElement>(partSelector(parts.nodeGroup));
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

      const controlEl = this.queryPart(parts.node, { root: branchEl });
      if (controlEl) {
        this.spreadProps(controlEl, this.api.getNodeProps(nodeProps));
        this.spreadNodeCell(controlEl, nodeProps);
      }

      const textEl = this.queryPart(parts.nodeText, { root: branchEl });
      if (textEl) this.spreadProps(textEl, this.api.getNodeTextProps(nodeProps));

      const indicatorEl = this.queryPart(parts.nodeIndicator, { root: branchEl });
      if (indicatorEl)
        this.spreadProps(
          indicatorEl,
          this.api.getNodeIndicatorProps({ ...nodeProps, type: "expanded" })
        );

      const contentEl = this.queryPart(parts.nodeGroupContent, { root: branchEl });
      if (contentEl) {
        const contentPropsRaw = this.api.getNodeGroupContentProps(nodeProps);
        if (animation === "instant") {
          this.spreadProps(contentEl, contentPropsRaw);
        } else if (animation === "js" || animation === "custom") {
          this.spreadProps(
            contentEl,
            stripHiddenFromProps(contentPropsRaw as Record<string, unknown>)
          );
          contentEl.removeAttribute("hidden");
        }
        contentEl.setAttribute("role", "presentation");
      }

      const indentGuideEl = this.queryPart(parts.indentGuide, { root: branchEl });
      if (indentGuideEl) {
        this.spreadProps(indentGuideEl, this.api.getIndentGuideProps(nodeProps));
        indentGuideEl.setAttribute("role", "presentation");
      }
    }

    const items = treeEl.querySelectorAll<HTMLElement>(partSelector(parts.node));
    for (const itemEl of items) {
      if (!isOwnedByTree(itemEl)) continue;
      if (itemEl.parentElement?.matches(partSelector(parts.nodeGroup))) continue;
      const pathRaw = itemEl.getAttribute("data-path");
      if (pathRaw == null) continue;
      const indexPath = pathRaw.split("/").map((s) => parseInt(s, 10));
      const node = this.getNodeAt(indexPath);
      if (!node) continue;
      const nodeProps = { indexPath, node };
      this.spreadProps(itemEl, this.api.getNodeProps(nodeProps));
      this.spreadNodeCell(itemEl, nodeProps);

      const itemTextEl = this.queryPart(parts.nodeText, { root: itemEl });
      if (itemTextEl) this.spreadProps(itemTextEl, this.api.getNodeTextProps(nodeProps));

      const itemIndicatorEl = this.queryPart(parts.nodeIndicator, { root: itemEl });
      if (itemIndicatorEl)
        this.spreadProps(
          itemIndicatorEl,
          this.api.getNodeIndicatorProps({ ...nodeProps, type: "selected" })
        );
    }
  }

  private syncTree = () => {
    const treeEl = this.queryPart(parts.tree);
    if (!treeEl) return;

    this.spreadProps(treeEl, this.api.getTreeProps());
    this.updateExistingTree(treeEl);
  };

  render(): void {
    const rootEl = this.queryPart(parts.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());

    const label = this.queryPart(parts.label);
    if (label) this.spreadProps(label, this.api.getLabelProps());

    this.syncTree();
  }
}
