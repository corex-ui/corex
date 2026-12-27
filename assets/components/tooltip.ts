import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/tooltip";
import { Component, partSelector, type SchemaOf, withSpecIds } from "../lib/core";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Tooltip extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("tooltip", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  syncDom(): void {
    this.api = this.initApi();
    this.render();
  }

  render(): void {
    const rootEl = this.el;

    const triggerEls = rootEl.querySelectorAll<HTMLElement>(partSelector(parts.trigger));

    triggerEls.forEach((triggerEl) => {
      const raw = triggerEl.dataset.value;
      const valueProps = raw != null && raw !== "" ? { value: raw } : {};
      const tabIndexOverride = triggerEl.getAttribute("tabindex");
      const triggerProps = this.api.getTriggerProps(valueProps);
      if (tabIndexOverride === "-1") {
        triggerProps.tabIndex = -1;
      }
      this.spreadProps(triggerEl, triggerProps);
    });

    const positionerEl = this.queryPart(parts.positioner, { root: rootEl });
    if (positionerEl) this.spreadProps(positionerEl, this.api.getPositionerProps());

    const contentEl = this.queryPart(parts.content, { root: rootEl });
    if (contentEl) this.spreadProps(contentEl, this.api.getContentProps());

    const arrowEl = this.queryPart(parts.arrow, { root: rootEl });
    if (arrowEl) this.spreadProps(arrowEl, this.api.getArrowProps());

    const arrowTipEl = this.queryPart(parts.arrowTip, { root: rootEl });
    if (arrowTipEl) this.spreadProps(arrowTipEl, this.api.getArrowTipProps());
  }
}
