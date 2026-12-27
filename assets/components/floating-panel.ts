import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/floating-panel";
import type { StageTriggerProps } from "@zag-js/floating-panel";
import { Component, type SchemaOf, withSpecIds } from "../lib/core";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class FloatingPanel extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("floating-panel", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const triggerEl = this.queryPart(parts.trigger);
    if (triggerEl) this.spreadProps(triggerEl, this.api.getTriggerProps());

    const positionerEl = this.queryPart(parts.positioner);
    if (positionerEl) this.spreadProps(positionerEl, this.api.getPositionerProps());

    const contentEl = this.queryPart(parts.content);
    if (contentEl) this.spreadProps(contentEl, this.api.getContentProps());

    const titleEl = this.queryPart(parts.title);
    if (titleEl) this.spreadProps(titleEl, this.api.getTitleProps());

    const headerEl = this.queryPart(parts.header);
    if (headerEl) this.spreadProps(headerEl, this.api.getHeaderProps());

    const bodyEl = this.queryPart(parts.body);
    if (bodyEl) this.spreadProps(bodyEl, this.api.getBodyProps());

    const dragTriggerEl = this.queryPart(parts.dragTrigger);
    if (dragTriggerEl) this.spreadProps(dragTriggerEl, this.api.getDragTriggerProps());

    const resizeAxes = ["s", "w", "e", "n", "sw", "nw", "se", "ne"] as const;
    resizeAxes.forEach((axis) => {
      const resizeEl = this.el.querySelector<HTMLElement>(
        `[${parts.resizeTrigger.attr}][data-placement="${axis}"]`
      );
      if (resizeEl) this.spreadProps(resizeEl, this.api.getResizeTriggerProps({ placement: axis }));
    });

    const closeTriggerEl = this.queryPart(parts.closeTrigger);
    if (closeTriggerEl) this.spreadProps(closeTriggerEl, this.api.getCloseTriggerProps());

    const controlEl = this.queryPart(parts.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());

    const stages = ["minimized", "maximized", "default"] as const;
    stages.forEach((stage) => {
      const stageTriggerEl = this.el.querySelector<HTMLElement>(
        `[data-floating-panel-stage-trigger][data-stage="${stage}"]`
      );
      if (stageTriggerEl)
        this.spreadProps(
          stageTriggerEl,
          this.api.getStageTriggerProps({ stage } as StageTriggerProps)
        );
    });
  }
}
