import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/collapsible";
import { Component, type SchemaOf, withSpecIds } from "../lib/core";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Collapsible extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("collapsible", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const orientation = this.el.dataset.orientation;
    const rootEl = this.queryPart(parts.root);
    if (rootEl) {
      this.spreadProps(rootEl, this.api.getRootProps());
      if (orientation) rootEl.dataset.orientation = orientation;

      const triggerEl = this.queryPart(parts.trigger, { root: rootEl });
      if (triggerEl) {
        this.spreadProps(triggerEl, this.api.getTriggerProps());
        if (orientation) triggerEl.dataset.orientation = orientation;
      }

      const contentEl = this.queryPart(parts.content, { root: rootEl });
      if (contentEl) {
        this.spreadProps(contentEl, this.api.getContentProps());
        if (orientation) contentEl.dataset.orientation = orientation;
      }
    }
  }
}
