import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, anatomy, type Props, type Api } from "@zag-js/marquee";
import { Component, corexPart, partSelector, type SchemaOf, withSpecIds } from "../lib/core";

const PHX_ATTR_PREFIX = "phx-";

function sanitizeClone(source: Element): HTMLElement {
  const clone = source.cloneNode(true) as HTMLElement;
  const nodes = [clone, ...Array.from(clone.querySelectorAll("*"))];

  for (const node of nodes) {
    if (!(node instanceof HTMLElement)) continue;

    if (node.hasAttribute("id")) node.removeAttribute("id");
    if (node.hasAttribute("phx-hook")) node.removeAttribute("phx-hook");
    if (node.hasAttribute("name")) node.removeAttribute("name");

    for (const attr of Array.from(node.attributes)) {
      if (attr.name.startsWith(PHX_ATTR_PREFIX)) {
        node.removeAttribute(attr.name);
      }
    }

    // Keep clones hoverable for native title tooltips, but out of the tab order.
    if (
      node instanceof HTMLButtonElement ||
      node instanceof HTMLInputElement ||
      node instanceof HTMLSelectElement ||
      node instanceof HTMLTextAreaElement
    ) {
      node.disabled = true;
      node.tabIndex = -1;
    } else if (node instanceof HTMLAnchorElement) {
      node.removeAttribute("href");
      node.tabIndex = -1;
    } else if (node.hasAttribute("tabindex")) {
      node.tabIndex = -1;
    }
  }

  return clone;
}

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class Marquee extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("marquee", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  private items: HTMLElement[] | null = null;
  private contentResizeObserver: ResizeObserver | null = null;
  private resizeRaf = 0;
  private settleGeneration = 0;

  init = () => {
    try {
      this.machine.start();
      this.api = this.initApi();
      this.render();
      this.unsubscribe = this.machine.subscribe(() => {
        this.api = this.initApi();
        this.render();
      });
      void this.settleAndSyncClones();
    } finally {
      this.el.removeAttribute("data-loading");
    }
  };

  destroy = () => {
    this.settleGeneration += 1;
    this.teardownContentObserver();
    this.el.removeAttribute("data-loading");
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.clearSpreadPropsCleanups();
    this.machine.stop();
  };

  buildDom(): void {
    const templateEl = this.el.querySelector<HTMLTemplateElement>(
      `template${partSelector(corexPart("marquee", "items-template"))}`
    );
    if (templateEl) {
      this.items = Array.from(templateEl.content.children).map((el) => sanitizeClone(el));
      templateEl.remove();
    }
    if (!this.items) return;

    const existingRoot = this.el.querySelector("[data-marquee-root]");
    if (existingRoot) existingRoot.remove();

    const root = document.createElement("div");
    root.setAttribute(parts.root.attr, this.machine.scope.id ?? "");
    root.id = `marquee:${this.el.id}`;
    this.el.appendChild(root);

    const edgeStart = document.createElement("div");
    root.appendChild(edgeStart);
    this.spreadProps(edgeStart, this.api.getEdgeProps({ side: "start" }));

    const viewport = document.createElement("div");
    viewport.setAttribute(parts.viewport.attr, this.machine.scope.id ?? "");
    viewport.id = `marquee:${this.el.id}:viewport`;
    root.appendChild(viewport);

    const content = document.createElement("div");
    content.setAttribute(parts.content.attr, this.machine.scope.id ?? "");
    content.setAttribute("data-index", "0");
    content.id = `${this.el.id}:content:0`;
    viewport.appendChild(content);
    this.fillPrimaryContent(content);

    const edgeEnd = document.createElement("div");
    root.appendChild(edgeEnd);
    this.spreadProps(edgeEnd, this.api.getEdgeProps({ side: "end" }));

    const ssrPreview = this.el.querySelector(
      `${partSelector(corexPart("marquee", "ssr-preview"))}`
    );
    if (ssrPreview) ssrPreview.remove();
  }

  ensureDom(): void {
    if (!this.items) return;
    if (!this.el.querySelector("[data-marquee-root]")) {
      this.buildDom();
    }
    this.render();
    void this.settleAndSyncClones();
  }

  render(): void {
    if (!this.items) return;

    const root = this.queryPart(parts.root);
    if (!root) return;
    this.spreadProps(root, this.api.getRootProps());
    this.applyExplicitDuration(root);

    const edgeStart = root.querySelector<HTMLElement>(
      `${partSelector(parts.edge)}[data-side="start"]`
    );
    if (edgeStart) this.spreadProps(edgeStart, this.api.getEdgeProps({ side: "start" }));

    const viewport = root.querySelector<HTMLElement>(`${partSelector(parts.viewport)}`);
    if (!viewport) return;
    this.spreadProps(viewport, this.api.getViewportProps());

    const existingContents = Array.from(
      viewport.querySelectorAll<HTMLElement>(`:scope > ${partSelector(parts.content)}`)
    );

    while (existingContents.length > this.api.contentCount) {
      const el = existingContents.pop();
      if (el) viewport.removeChild(el);
    }

    Array.from({ length: this.api.contentCount }).forEach((_, i) => {
      let contentEl = existingContents[i];
      if (!contentEl) {
        contentEl = document.createElement("div");
        viewport.appendChild(contentEl);
        if (i === 0) {
          this.fillPrimaryContent(contentEl);
        } else {
          this.fillCloneContent(contentEl);
        }
      } else if (contentEl.querySelectorAll(`${partSelector(parts.item)}`).length === 0) {
        if (i === 0) {
          this.fillPrimaryContent(contentEl);
        } else {
          this.fillCloneContent(contentEl);
        }
      }

      this.spreadProps(contentEl, this.api.getContentProps({ index: i }));
      // Do not set inert on clones: it blocks native title tooltips on the
      // duplicate strip users actually hover. Clones stay aria-hidden via
      // content props; sanitizeClone strips ids/hooks and disables controls.
      contentEl.inert = false;

      contentEl.querySelectorAll<HTMLElement>(`${partSelector(parts.item)}`).forEach((itemEl) => {
        this.spreadProps(itemEl, this.api.getItemProps());
      });
    });

    const edgeEnd = root.querySelector<HTMLElement>(`${partSelector(parts.edge)}[data-side="end"]`);
    if (edgeEnd) this.spreadProps(edgeEnd, this.api.getEdgeProps({ side: "end" }));
  }

  /** Rebuild clone tracks from the live primary items after layout/media settle. */
  syncClonesFromPrimary(): void {
    const primary = this.primaryContent();
    if (!primary) return;

    const liveItems = Array.from(
      primary.querySelectorAll<HTMLElement>(`:scope > ${partSelector(parts.item)}`)
    );
    if (liveItems.length === 0) return;

    this.items = liveItems.map((el) => sanitizeClone(el));

    const viewport = this.el.querySelector<HTMLElement>(`${partSelector(parts.viewport)}`);
    if (!viewport) return;

    const clones = Array.from(
      viewport.querySelectorAll<HTMLElement>(
        `:scope > ${partSelector(parts.content)}:not([data-index="0"])`
      )
    );

    for (const clone of clones) {
      while (clone.firstChild) clone.removeChild(clone.firstChild);
      this.fillCloneContent(clone);
    }
  }

  private async settleAndSyncClones(): Promise<void> {
    const generation = ++this.settleGeneration;
    await this.waitForMedia();
    if (generation !== this.settleGeneration) return;

    this.syncClonesFromPrimary();
    this.render();
    this.observePrimaryContent();
  }

  private async waitForMedia(): Promise<void> {
    const primary = this.primaryContent();
    if (!primary) return;

    const imgs = Array.from(primary.querySelectorAll("img"));
    await Promise.all(
      imgs.map((img) => {
        if (typeof img.decode === "function") {
          return img.decode().catch(() => undefined);
        }
        if (img.complete) return Promise.resolve();
        return new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        });
      })
    );

    const fonts = document.fonts;
    if (fonts?.ready) {
      await fonts.ready.catch(() => undefined);
    }
  }

  private observePrimaryContent(): void {
    this.teardownContentObserver();

    const primary = this.primaryContent();
    if (!primary || typeof ResizeObserver === "undefined") return;

    this.contentResizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(this.resizeRaf);
      this.resizeRaf = requestAnimationFrame(() => {
        this.syncClonesFromPrimary();
        this.render();
      });
    });
    this.contentResizeObserver.observe(primary);
  }

  private teardownContentObserver(): void {
    this.contentResizeObserver?.disconnect();
    this.contentResizeObserver = null;
    cancelAnimationFrame(this.resizeRaf);
    this.resizeRaf = 0;
  }

  private primaryContent(): HTMLElement | null {
    return this.el.querySelector<HTMLElement>(`${partSelector(parts.content)}[data-index="0"]`);
  }

  private fillPrimaryContent(contentEl: HTMLElement): void {
    if (!this.items) return;

    const ssrPreview = this.el.querySelector(
      `${partSelector(corexPart("marquee", "ssr-preview"))}`
    );
    if (ssrPreview) {
      const liveItems = Array.from(
        ssrPreview.querySelectorAll<HTMLElement>(`:scope > ${partSelector(parts.item)}`)
      );
      if (liveItems.length > 0) {
        liveItems.forEach((itemEl) => contentEl.appendChild(itemEl));
        return;
      }
    }

    this.fillCloneContent(contentEl);
  }

  private fillCloneContent(contentEl: HTMLElement): void {
    if (!this.items) return;
    this.items.forEach((itemEl) => {
      contentEl.appendChild(itemEl.cloneNode(true) as HTMLElement);
    });
  }

  private applyExplicitDuration(root: HTMLElement): void {
    const explicit = this.el.dataset.duration;
    if (explicit !== undefined && explicit !== "") {
      root.style.setProperty("--marquee-duration", `${explicit}s`);
    }
  }
}
