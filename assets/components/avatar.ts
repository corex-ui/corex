import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/avatar";
import { Component, corexPart, type SchemaOf, withSpecIds } from "../lib/core";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Avatar extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("avatar", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const rootEl = this.queryPart(parts.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());

    const imageEl = this.queryPart(parts.image);
    if (imageEl) this.spreadProps(imageEl, this.api.getImageProps());

    const fallbackEl = this.queryPart(parts.fallback);
    if (fallbackEl) this.spreadProps(fallbackEl, this.api.getFallbackProps());

    const skeletonEl = this.queryPart<HTMLInputElement>(corexPart("avatar", "skeleton"));
    if (skeletonEl) {
      const state = this.machine.service.state;
      const loaded = state.matches("loaded");
      const error = state.matches("error");
      skeletonEl.hidden = loaded || error;
      skeletonEl.setAttribute("data-state", loaded || error ? "hidden" : "visible");
    }
  }
}
