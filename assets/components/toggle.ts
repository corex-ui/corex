import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/toggle";
import { Component, type SchemaOf } from "../lib/core";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Toggle extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, props);
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const rootEl = this.queryPart(parts.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());
    rootEl.setAttribute("data-state", this.api.pressed ? "on" : "off");

    const indicatorEl = this.queryPart(parts.indicator, { root: rootEl, direct: true });
    if (indicatorEl) {
      this.spreadProps(indicatorEl, this.api.getIndicatorProps());
      indicatorEl.setAttribute("data-state", this.api.pressed ? "on" : "off");
    }
  }
}
