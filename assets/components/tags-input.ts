import { VanillaMachine } from "@zag-js/vanilla";
import { connect, machine, type Props, anatomy, type Api } from "@zag-js/tags-input";
import { Component, corexPart, type SchemaOf, withSpecIds } from "../lib/core";
import { getString, templatesContentRoot } from "../lib/util";
type ZagTagsInputTranslations = NonNullable<Props["translations"]>;

export type TagsInputMessageMap = {
  removeTagTriggerLabel?: string;
  tagEdited?: string;
};

const TAG_PLACEHOLDER = "%{tag}";

const DEFAULT_DELETE_TEMPLATE = "Delete tag %{tag}";
const DEFAULT_TAG_EDITED_TEMPLATE = "Editing tag %{tag}. Press enter to save or escape to cancel.";

function formatTagTemplate(template: string, tag: string): string {
  return template.split(TAG_PLACEHOLDER).join(tag);
}

export function buildZagTagsInputTranslations(m: TagsInputMessageMap): ZagTagsInputTranslations {
  const deleteTemplate = m.removeTagTriggerLabel ?? DEFAULT_DELETE_TEMPLATE;
  const editTemplate = m.tagEdited ?? DEFAULT_TAG_EDITED_TEMPLATE;
  return {
    removeTagTriggerLabel: (value: string) => formatTagTemplate(deleteTemplate, value),
    tagEdited: (value: string) => formatTagTemplate(editTemplate, value),
  } as ZagTagsInputTranslations;
}

export function resolveZagTagsInputTranslations(el: HTMLElement): {
  translations: ZagTagsInputTranslations;
} {
  const raw = el.dataset.translation;
  if (!raw) {
    return { translations: buildZagTagsInputTranslations({}) };
  }
  try {
    const m = JSON.parse(raw) as TagsInputMessageMap;
    return { translations: buildZagTagsInputTranslations(m) };
  } catch {
    return { translations: buildZagTagsInputTranslations({}) };
  }
}

function directItemElements(controlEl: HTMLElement): HTMLElement[] {
  return Array.from(controlEl.querySelectorAll<HTMLElement>(":scope > [data-tags-input-item]"));
}

function itemInputIsEditing(input: HTMLElement | null): boolean {
  if (!input) return false;
  return !input.hidden;
}

export function stripLiveViewDomAttrs(root: HTMLElement): void {
  const walk = (node: Element) => {
    for (const attr of Array.from(node.attributes)) {
      if (attr.name.startsWith("data-phx-")) {
        node.removeAttribute(attr.name);
      }
    }
    for (const child of Array.from(node.children)) {
      walk(child);
    }
  };
  walk(root);
}

export function normalizeDeleteTriggerContent(delEl: HTMLElement): void {
  const keep =
    delEl.querySelector(':scope > [class^="hero-"], :scope > .icon, :scope > svg') ??
    delEl.firstElementChild;
  if (!keep) return;
  for (const child of Array.from(delEl.children)) {
    if (child !== keep) delEl.removeChild(child);
  }
}

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class TagsInput extends Component<Props, Api, Schema> {
  initMachine(props: Props): VanillaMachine<Schema> {
    return new VanillaMachine(machine, withSpecIds("tags-input", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  private spreadItemParts(itemEl: HTMLElement, index: number, value: string): void {
    this.spreadProps(itemEl, this.api.getItemProps({ index, value }));
    const previewEl = this.queryPart(parts.itemPreview, { root: itemEl });
    if (previewEl) this.spreadProps(previewEl, this.api.getItemPreviewProps({ index, value }));
    const textEl = this.queryPart(parts.itemText, { root: itemEl });
    if (textEl) this.spreadProps(textEl, this.api.getItemTextProps({ index, value }));
    const delEl = this.queryPart(parts.itemRemoveTrigger, { root: itemEl });
    if (delEl) {
      normalizeDeleteTriggerContent(delEl);
      const deleteProps = this.api.getItemRemoveTriggerProps({ index, value });
      const onPointerDown = deleteProps.onPointerDown;
      deleteProps.onPointerDown = (event: PointerEvent) => {
        event.stopPropagation();
        if (typeof onPointerDown === "function") {
          onPointerDown(event);
        }
      };
      this.spreadProps(delEl, deleteProps);
    }
    const itemInputEl = this.queryPart(parts.itemInput, { root: itemEl });
    if (itemInputEl) this.spreadProps(itemInputEl, this.api.getItemInputProps({ index, value }));
    if (textEl && !itemInputIsEditing(itemInputEl)) {
      textEl.textContent = value;
    }
  }

  private renderItems(): void {
    const controlEl = this.queryPart(parts.control);
    if (!controlEl) return;

    const mainInputEl = this.queryPart(parts.input, { root: controlEl, direct: true });
    if (!mainInputEl) return;

    const templatesRoot = templatesContentRoot(this.el, "tags-input");
    if (!templatesRoot) return;

    const template = templatesRoot.querySelector<HTMLElement>(
      "[data-tags-input-item][data-template]"
    );
    if (!template) return;

    const values = this.api.value ?? [];

    let items = directItemElements(controlEl);
    while (items.length > values.length) {
      items[items.length - 1]!.remove();
      items = directItemElements(controlEl);
    }

    for (let index = 0; index < values.length; index++) {
      const value = values[index]!;
      items = directItemElements(controlEl);
      let itemEl = items[index];
      const isItem = itemEl?.hasAttribute("data-tags-input-item");

      if (!itemEl || !isItem) {
        const fresh = template.cloneNode(true) as HTMLElement;
        fresh.removeAttribute("data-template");
        stripLiveViewDomAttrs(fresh);
        const ref = items[index] ?? mainInputEl;
        controlEl.insertBefore(fresh, ref);
        items = directItemElements(controlEl);
        itemEl = items[index]!;
      }

      const itemInputEl = this.queryPart(parts.itemInput, { root: itemEl });
      const editing = itemInputIsEditing(itemInputEl);

      if (!editing && itemEl.dataset.value !== value) {
        itemEl.dataset.value = value;
      }

      this.spreadItemParts(itemEl, index, value);
    }
  }

  render(): void {
    const rootEl = this.queryPart(parts.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());

    const labelEl = this.queryPart(parts.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());

    const controlEl = this.queryPart(parts.control);
    if (controlEl) this.spreadProps(controlEl, this.api.getControlProps());

    this.renderItems();

    const inputEl = this.queryPart(parts.input);
    if (inputEl) {
      this.spreadProps(inputEl, this.api.getInputProps());
      if (getString(this.el, "submitName")) {
        inputEl.removeAttribute("name");
        inputEl.removeAttribute("form");
      }
    }

    const hiddenEl = this.queryPart<HTMLInputElement>(corexPart("tags-input", "hidden-input"));
    if (hiddenEl) {
      this.spreadProps(hiddenEl, this.api.getHiddenInputProps());
      hiddenEl.removeAttribute("name");
      hiddenEl.removeAttribute("form");
    }
  }
}
