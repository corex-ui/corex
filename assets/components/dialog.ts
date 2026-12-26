import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/dialog";
import { Component, partSelector, type SchemaOf, withSpecIds } from "../lib/core";
import { stripHiddenFromProps } from "../lib/animation";
import { getString } from "../lib/util";

export function dialogInitialAriaLabel(rootEl: HTMLElement): string | undefined {
  const titleEl = rootEl.querySelector<HTMLElement>(partSelector(parts.title));
  if (titleEl?.textContent?.trim()) return undefined;
  const fromDataset = getString(rootEl, "dialogDefaultLabel")?.trim();
  if (fromDataset) return fromDataset;
  return "Dialog";
}

function syncDialogContentAriaRefs(rootEl: HTMLElement, contentEl: HTMLElement): void {
  const titleEl = rootEl.querySelector<HTMLElement>(partSelector(parts.title));
  if (!titleEl?.textContent?.trim()) {
    contentEl.removeAttribute("aria-labelledby");
    const label = dialogInitialAriaLabel(rootEl);
    if (label) {
      contentEl.setAttribute("aria-label", label);
    } else {
      contentEl.removeAttribute("aria-label");
    }
  } else {
    contentEl.removeAttribute("aria-label");
  }

  const descriptionEl = rootEl.querySelector<HTMLElement>(partSelector(parts.description));
  if (!descriptionEl?.textContent?.trim()) {
    contentEl.removeAttribute("aria-describedby");
  }
}

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Dialog extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("dialog", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render(): void {
    const rootEl = this.el;
    const animation = rootEl.dataset.animation ?? "instant";

    const triggerEl = this.queryPart(parts.trigger, { root: rootEl });
    if (triggerEl) this.spreadProps(triggerEl, this.api.getTriggerProps());

    const backdropEl = this.queryPart(parts.backdrop, { root: rootEl });
    if (backdropEl) {
      const rawBackdrop = this.api.getBackdropProps() as Record<string, unknown>;
      if (animation === "instant") {
        this.spreadProps(backdropEl, rawBackdrop);
      } else if (animation === "js" || animation === "custom") {
        this.spreadProps(backdropEl, stripHiddenFromProps(rawBackdrop));
        backdropEl.removeAttribute("hidden");
      }
    }

    const positionerEl = this.queryPart(parts.positioner, { root: rootEl });
    if (positionerEl) this.spreadProps(positionerEl, this.api.getPositionerProps());

    const contentEl = this.queryPart(parts.content, { root: rootEl });
    if (contentEl) {
      const rawContent = this.api.getContentProps() as Record<string, unknown>;
      if (animation === "instant") {
        this.spreadProps(contentEl, rawContent);
      } else if (animation === "js" || animation === "custom") {
        this.spreadProps(contentEl, stripHiddenFromProps(rawContent));
        contentEl.removeAttribute("hidden");
        if (!this.api.open) {
          contentEl.style.removeProperty("pointer-events");
        }
      }
      syncDialogContentAriaRefs(rootEl, contentEl);
    }

    const titleEl = this.queryPart(parts.title, { root: rootEl });
    if (titleEl) this.spreadProps(titleEl, this.api.getTitleProps());

    const descriptionEl = this.queryPart(parts.description, { root: rootEl });
    if (descriptionEl) this.spreadProps(descriptionEl, this.api.getDescriptionProps());

    const closeTriggerEl = this.queryPart(parts.closeTrigger, { root: rootEl });
    if (closeTriggerEl) this.spreadProps(closeTriggerEl, this.api.getCloseTriggerProps());
  }
}
