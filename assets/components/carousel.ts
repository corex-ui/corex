import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, type Props, anatomy, type Api } from "@zag-js/carousel";
import type { ItemProps, IndicatorProps } from "@zag-js/carousel";
import { Component, type SchemaOf, withSpecIds } from "../lib/core";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Carousel extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("carousel", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  updateProps(props: Partial<Props>): boolean {
    const applied = super.updateProps(props);
    this.machine.service.send({ type: "SNAP.REFRESH" });
    return applied;
  }

  render(): void {
    const rootEl = this.queryPart(parts.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());

    const controlEl = this.queryPart(parts.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());

    const viewportEl = this.queryPart(parts.viewport);
    if (viewportEl) this.spreadProps(viewportEl, this.api.getViewportProps());

    const slideCount = Number(this.el.dataset.slideCount) || 0;
    for (let i = 0; i < slideCount; i++) {
      const itemEl = this.el.querySelector<HTMLElement>(`[data-carousel-item][data-index="${i}"]`);
      if (itemEl) {
        this.spreadProps(itemEl, this.api.getItemProps({ index: i } as ItemProps));
        this.syncSlideInert(itemEl);
      }
    }

    const previousTriggerEl = this.queryPart(parts.previousTrigger);
    if (previousTriggerEl) this.spreadProps(previousTriggerEl, this.api.getPreviousTriggerProps());

    const nextTriggerEl = this.queryPart(parts.nextTrigger);
    if (nextTriggerEl) this.spreadProps(nextTriggerEl, this.api.getNextTriggerProps());

    const autoplayTriggerEl = this.queryPart(parts.autoplayTrigger);
    if (autoplayTriggerEl) this.spreadProps(autoplayTriggerEl, this.api.getAutoplayTriggerProps());

    const indicatorGroupEl = this.queryPart(parts.indicatorGroup);
    if (indicatorGroupEl) this.spreadProps(indicatorGroupEl, this.api.getIndicatorGroupProps());

    const indicatorCount = this.api.pageSnapPoints.length;
    for (let i = 0; i < indicatorCount; i++) {
      const indicatorEl = this.el.querySelector<HTMLElement>(
        `[data-carousel-indicator][data-index="${i}"]`
      );
      if (indicatorEl)
        this.spreadProps(indicatorEl, this.api.getIndicatorProps({ index: i } as IndicatorProps));
    }

    const progressTextEl = this.queryPart(parts.progressText);
    if (progressTextEl) this.spreadProps(progressTextEl, this.api.getProgressTextProps());
  }

  private syncSlideInert(itemEl: HTMLElement): void {
    itemEl.inert = itemEl.getAttribute("aria-hidden") === "true";
  }
}
