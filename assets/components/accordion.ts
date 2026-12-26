import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/accordion";
import { Component, partSelector, withSpecIds, type SchemaOf } from "../lib/core";
import { stripHiddenFromProps } from "../lib/animation";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Accordion extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("accordion", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const rootEl = this.queryPart(parts.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const itemEls = rootEl.querySelectorAll<HTMLElement>(partSelector(parts.item));

    const animation = this.el.dataset.animation ?? "instant";

    for (const itemEl of itemEls) {
      if (itemEl.closest(partSelector(parts.root)) !== rootEl) continue;
      const value = itemEl.dataset.value;
      if (!value) continue;

      const disabled = itemEl.hasAttribute("data-disabled");

      this.spreadProps(itemEl, this.api.getItemProps({ value, disabled }));

      const triggerEl = this.queryPart(parts.itemTrigger, { root: itemEl });
      if (triggerEl) {
        this.spreadProps(triggerEl, this.api.getItemTriggerProps({ value, disabled }));
      }

      const indicatorEl = this.queryPart(parts.itemIndicator, { root: itemEl });
      if (indicatorEl) {
        this.spreadProps(indicatorEl, this.api.getItemIndicatorProps({ value, disabled }));
      }

      const contentEl = this.queryPart(parts.itemContent, { root: itemEl });
      if (contentEl) {
        if (animation === "instant") {
          this.spreadProps(contentEl, this.api.getItemContentProps({ value, disabled }));
        } else if (animation === "js" || animation === "custom") {
          this.spreadProps(
            contentEl,
            stripHiddenFromProps(
              this.api.getItemContentProps({ value, disabled }) as Record<string, unknown>
            )
          );
          contentEl.removeAttribute("hidden");
        }
      }
    }
  }
}
