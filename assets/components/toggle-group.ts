import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/toggle-group";
import { Component, partSelector, type SchemaOf } from "../lib/core";
import { getString, getBoolean } from "../lib/util";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class ToggleGroup extends Component<Props, Api, Schema> {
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

    const items = this.el.querySelectorAll<HTMLElement>(partSelector(parts.item));

    for (const itemEl of items) {
      const value = getString(itemEl, "value");
      if (!value) continue;

      const disabled = getBoolean(itemEl, "disabled");
      this.spreadProps(itemEl, this.api.getItemProps({ value, disabled }));
      itemEl.setAttribute(
        "data-state",
        this.api.getItemState({ value, disabled }).pressed ? "on" : "off"
      );
    }
  }
}
