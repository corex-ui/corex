import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/menu";
import { Component, partSelector, withSpecIds, type SchemaOf } from "../lib/core";

function triggerDisabledAttrs(disabled: boolean) {
  return {
    disabled: disabled || undefined,
    "aria-disabled": disabled ? "true" : "false",
    tabindex: disabled ? -1 : 0,
  };
}

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Menu extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("menu", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  children: Menu[] = [];
  private submenuTriggerUnsubs: Array<() => void> = [];

  setChild(child: Menu) {
    this.api.setChild(child.machine.service);
    if (!this.children.includes(child)) {
      this.children.push(child);
    }
  }

  setParent(parent: Menu) {
    this.api.setParent(parent.machine.service);
  }

  private clearSubmenuTriggerSubscriptions(): void {
    for (const unsub of this.submenuTriggerUnsubs) {
      unsub();
    }
    this.submenuTriggerUnsubs = [];
  }

  private isOwnElement(el: HTMLElement): boolean {
    const nearestHook = el.closest('[phx-hook="Menu"]');
    return nearestHook === this.el;
  }

  renderSubmenuTriggers() {
    this.clearSubmenuTriggerSubscriptions();

    const contentEl = this.queryPart(parts.content);
    if (!contentEl) return;

    const triggerItems = contentEl.querySelectorAll<HTMLElement>("[data-nested-menu]");

    for (const triggerEl of triggerItems) {
      if (!this.isOwnElement(triggerEl)) continue;

      const nestedMenuId = triggerEl.dataset.nestedMenu;
      if (!nestedMenuId) continue;

      const childMenu = this.children.find((child) => child.el.id === `menu:${nestedMenuId}`);
      if (!childMenu) continue;

      const applyProps = () => {
        const disabled = triggerEl.hasAttribute("disabled");
        this.spreadProps(triggerEl, {
          ...this.api.getTriggerItemProps(childMenu.api),
          ...triggerDisabledAttrs(disabled),
        });
      };

      applyProps();
      this.submenuTriggerUnsubs.push(this.machine.subscribe(applyProps));
      this.submenuTriggerUnsubs.push(childMenu.machine.subscribe(applyProps));
    }
  }

  destroy = () => {
    this.clearSubmenuTriggerSubscriptions();
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.el.removeAttribute("data-loading");
    this.clearSpreadPropsCleanups();
    this.machine.stop();
  };

  render(): void {
    const triggerEl = this.queryPart(parts.trigger);
    if (triggerEl) {
      const disabled = triggerEl.hasAttribute("disabled");
      this.spreadProps(triggerEl, {
        ...this.api.getTriggerProps(),
        ...triggerDisabledAttrs(disabled),
      });
      if (disabled && this.api.open) this.api.setOpen(false);
    }

    const positionerEl = this.queryPart(parts.positioner);
    const contentEl = this.queryPart(parts.content);

    if (positionerEl && contentEl) {
      this.spreadProps(positionerEl, this.api.getPositionerProps());
      this.spreadProps(contentEl, this.api.getContentProps());
      const listEl = this.queryPart(parts.list);
      if (listEl) this.spreadProps(listEl, this.api.getListProps());
      contentEl.style.pointerEvents = "auto";

      positionerEl.hidden = !this.api.open;

      const isNested = !this.queryPart(parts.trigger);
      const shouldApplyItems = this.api.open || isNested;
      if (shouldApplyItems) {
        const items = contentEl.querySelectorAll<HTMLElement>(partSelector(parts.item));
        items.forEach((itemEl) => {
          if (!this.isOwnElement(itemEl)) return;

          const value = itemEl.dataset.value;
          if (value) {
            const disabled = itemEl.hasAttribute("disabled");
            this.spreadProps(
              itemEl,
              this.api.getItemProps({ value, disabled: disabled || undefined })
            );
          }
        });

        const itemGroups = contentEl.querySelectorAll<HTMLElement>(partSelector(parts.itemGroup));
        itemGroups.forEach((groupEl) => {
          if (!this.isOwnElement(groupEl)) return;

          const groupId = groupEl.dataset.id ?? "";
          if (!groupId) return;

          this.spreadProps(groupEl, this.api.getItemGroupProps({ id: groupId }));

          const labelEl = this.queryPart(parts.itemGroupLabel, { root: groupEl });
          if (labelEl) {
            this.spreadProps(labelEl, this.api.getItemGroupLabelProps({ htmlFor: groupId }));
          }
        });

        const separators = contentEl.querySelectorAll<HTMLElement>(partSelector(parts.separator));
        separators.forEach((separatorEl) => {
          if (!this.isOwnElement(separatorEl)) return;
          this.spreadProps(separatorEl, this.api.getSeparatorProps());
        });
      }
    }

    const indicatorEl = this.queryPart(parts.indicator);
    if (indicatorEl) {
      this.spreadProps(indicatorEl, this.api.getIndicatorProps());
    }
  }
}
