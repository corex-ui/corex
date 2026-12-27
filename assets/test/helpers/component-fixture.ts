export type PartSpec = {
  part: string;
  attrs?: Record<string, string>;
  children?: PartSpec[];
  text?: string;
};

const partRenames: Record<string, Record<string, string>> = {
  pagination: { "prev-trigger": "previous-trigger" },
  carousel: { "prev-trigger": "previous-trigger" },
  "date-picker": { "prev-trigger": "previous-trigger" },
};

export function scopeTree(scope: string, parts: PartSpec[]): HTMLElement {
  const root = document.createElement("div");
  root.setAttribute(`data-${scope}-root`, "");

  const append = (parent: HTMLElement, spec: PartSpec) => {
    const part = partRenames[scope]?.[spec.part] ?? spec.part;
    const el = document.createElement("div");
    el.setAttribute(`data-${scope}-${part}`, "");
    if (spec.attrs) {
      for (const [key, value] of Object.entries(spec.attrs)) {
        el.setAttribute(key, value);
      }
    }
    if (spec.text) el.textContent = spec.text;
    parent.appendChild(el);
    for (const child of spec.children ?? []) {
      append(el, child);
    }
  };

  for (const spec of parts) {
    append(root, spec);
  }

  return root;
}
