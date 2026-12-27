import { Window } from "happy-dom";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { commandsFor } from "./spec-commands.mjs";
import { extractProps } from "./spec-props.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..", "..");

const win = new Window({ url: "http://localhost/" });
globalThis.window = win;
globalThis.document = win.document;
globalThis.HTMLElement = win.HTMLElement;
globalThis.Element = win.Element;
globalThis.Node = win.Node;
globalThis.CSS = win.CSS;
globalThis.getComputedStyle = win.getComputedStyle.bind(win);
globalThis.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 0);
globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
globalThis.ResizeObserver =
  win.ResizeObserver ??
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
globalThis.IntersectionObserver =
  win.IntersectionObserver ??
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
Object.defineProperty(globalThis, "navigator", { value: win.navigator, configurable: true });

/**
 * Props a machine refuses to start without. The probe only needs the machine to
 * reach a stable state so `get*Props()` can be read.
 */
const LIST_ITEMS = [
  { label: "A", value: "a" },
  { label: "B", value: "b" },
];

const TREE_ROOT = {
  value: "ROOT",
  name: "",
  children: [
    { value: "a", name: "A", children: [{ value: "a1", name: "A1" }] },
    { value: "b", name: "B" },
  ],
};

async function listCollection() {
  const { createListCollection } = await import("@zag-js/collection");
  return createListCollection({ items: LIST_ITEMS });
}

async function treeCollection() {
  const { collection } = await import("@zag-js/tree-view");
  return collection({
    nodeToValue: (node) => node.value,
    nodeToString: (node) => node.name,
    rootNode: TREE_ROOT,
  });
}

/**
 * Props a machine refuses to start without. The probe only needs the machine to
 * reach a stable state so `get*Props()` can be read.
 */
async function baseProps(pkg) {
  switch (pkg) {
    case "carousel":
      return { count: 3, slideCount: 3, page: 0 };
    case "date-picker":
    case "date-input":
      return { locale: "en-US" };
    case "pin-input":
      return { count: 4 };
    case "listbox":
    case "select":
    case "combobox":
      return { collection: await listCollection() };
    case "tree-view":
      return { collection: await treeCollection() };
    default:
      return {};
  }
}

/**
 * Attributes Zag writes from machine state. The server renders these once for
 * first paint; the machine owns them afterwards, so the server must not
 * overwrite them on a later patch.
 */
const STATE_PATTERNS = [
  /^data-state$/,
  /^data-disabled$/,
  /^data-readonly$/,
  /^data-invalid$/,
  /^data-required$/,
  /^data-focus$/,
  /^data-focus-visible$/,
  /^data-active$/,
  /^data-hover$/,
  /^data-selected$/,
  /^data-highlighted$/,
  /^data-checked$/,
  /^data-indeterminate$/,
  /^data-pressed$/,
  /^data-loading$/,
  /^data-placement$/,
  /^data-expanded$/,
  /^data-dragging$/,
  /^data-current$/,
  /^aria-(?!label|labelledby|describedby|hidden|orientation|controls|haspopup|label)/,
  /^hidden$/,
  /^style$/,
  /^tabindex$/,
  /^draggable$/,
];

/** Attributes the server and the machine both legitimately set. */
const STRUCTURE_PATTERNS = [
  /^id$/,
  /^dir$/,
  /^role$/,
  /^type$/,
  /^for$/,
  /^htmlFor$/,
  /^value$/,
  /^name$/,
  /^disabled$/,
  /^required$/,
  /^placeholder$/,
  /^min$/,
  /^max$/,
  /^step$/,
  /^autocomplete$/,
  /^inputmode$/,
  /^pattern$/,
];

function classify(attr) {
  if (STATE_PATTERNS.some((re) => re.test(attr))) return "state";
  if (STRUCTURE_PATTERNS.some((re) => re.test(attr))) return "structure";
  if (attr.startsWith("data-")) return "props";
  return "structure";
}

/** `data-scope`/`data-part` are the v1 part marker; the spec names the part instead. */
function isPartMarker(attr) {
  return attr === "data-scope" || attr === "data-part";
}

function isEvent(attr) {
  return attr.startsWith("on");
}

function pascal(name) {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function resolveGetter(api, part) {
  const candidates = [
    `get${pascal(part)}Props`,
    `getNode${pascal(part)}Props`,
    `getItem${pascal(part)}Props`,
  ];
  return candidates.find((name) => typeof api[name] === "function") ?? null;
}

const ID_TOKEN = "cxid";
const VALUE_TOKEN = "a";
const INDEX_TOKEN = 0;
const GROUP_TOKEN = "cxgrp";

function kebab(part) {
  return part.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function fallbackId(part) {
  return part === "root" ? "{{id}}:root" : `{{id}}:${kebab(part)}`;
}

function fallbackGroupId(part) {
  if (part === "itemGroup" || part === "itemGroupLabel") {
    return `{{id}}:${kebab(part)}:{{group_id}}`;
  }
  return null;
}

function corexIdOverride(pkg, part, id) {
  if (pkg === "slider" && part === "thumb") return "{{id}}:thumb:{{index}}";
  if (pkg === "tags-input" && ["item", "itemText", "itemRemoveTrigger"].includes(part)) {
    return `{{id}}:${kebab(part)}:{{index}}`;
  }
  if (pkg === "timer" && ["item", "itemValue", "itemLabel"].includes(part)) {
    return `{{id}}:${kebab(part)}:{{type}}`;
  }
  if (pkg === "color-picker" && part === "swatch") {
    return "{{id}}:swatch:{{variant}}:{{value}}";
  }
  if (pkg === "color-picker" && part === "swatchTrigger") {
    return "{{id}}:swatch-trigger:{{value}}";
  }
  if (pkg === "color-picker" && part === "swatchIndicator") {
    return "{{id}}:swatch-indicator:{{value}}";
  }
  if ((pkg === "slider" || pkg === "angle-slider") && part === "marker") {
    return "{{id}}:marker:{{value}}";
  }
  if (pkg === "carousel" && part === "indicator") {
    return "{{id}}:indicator:{{index}}";
  }
  if (pkg === "color-picker" && part === "transparencyGrid") {
    return "{{id}}:transparency-grid:{{variant}}";
  }
  if (pkg === "color-picker" && part === "channelInput") {
    return "{{id}}:channel-input:{{channel}}:{{qualifier}}";
  }
  if (
    pkg === "color-picker" &&
    ["channelSlider", "channelSliderTrack", "channelSliderLabel", "channelSliderValueText"].includes(
      part
    )
  ) {
    return `{{id}}:${kebab(part)}:{{channel}}`;
  }
  if (pkg === "pagination" && part === "ellipsis") {
    return "{{id}}:ellipsis:{{index}}";
  }
  if (pkg === "tooltip" && (part === "trigger" || part === "content")) {
    return `{{id}}:${kebab(part)}`;
  }
  if (pkg === "menu" && ["trigger", "content", "list", "contextTrigger"].includes(part)) {
    return `{{id}}:${kebab(part)}`;
  }
  if (pkg === "dialog" && part === "trigger") return "{{id}}:trigger";
  if (pkg === "radio-group" && part === "itemText") {
    return "{{id}}:radio-label:{{value}}";
  }
  if (pkg === "radio-group" && part === "itemControl") {
    return "{{id}}:item-control:{{value}}";
  }
  if (
    part === "itemText" &&
    ["listbox", "combobox", "select", "menu"].includes(pkg)
  ) {
    return "{{id}}:item-text:{{value}}";
  }
  if (
    pkg === "tree-view" &&
    ["cell", "indentGuide", "nodeGroup", "nodeGroupContent", "nodeIndicator", "nodeText", "nodeCheckbox", "nodeExpandTrigger"].includes(part)
  ) {
    return `{{id}}:${kebab(part)}:{{value}}`;
  }
  return id;
}

function templatizeId(raw) {
  if (typeof raw !== "string" || raw.length === 0) return null;
  return raw
    .replaceAll(ID_TOKEN, "{{id}}")
    .replaceAll(GROUP_TOKEN, "{{group_id}}")
    .replace(/:a(?=:|$)/g, ":{{value}}")
    .replace(/:0(?=:|-|$)/g, ":{{index}}")
    .replace(/:(day|month|year)(?=:|$)/g, ":{{value}}")
    .replace(/:(hue|hex|alpha|red|green|blue|saturation|lightness)(?=:|$)/g, ":{{channel}}");
}

function paintValue(value) {
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return value;
  return null;
}

const PAINT_ATTRS = new Set([
  "role",
  "type",
  "aria-expanded",
  "aria-haspopup",
  "aria-selected",
  "aria-orientation",
]);

async function getterArgSets(pkg) {
  const item = LIST_ITEMS[0];
  const file = { name: "a.png", type: "image/png", size: 1 };
  const sets = [
    undefined,
    { index: 0 },
    { value: "a" },
    { value: "a", index: 0 },
    { index: 0, type: "expanded" },
    { item },
    { file },
    { channel: "hue" },
    { channel: "hex" },
    { value: "#ffffff" },
    { placement: "se" },
    { stage: "minimized" },
    { action: "start" },
    { axis: "n" },
  ];

  if (pkg === "tree-view") {
    const collection = await treeCollection();
    const node = collection.findNode("a") ?? TREE_ROOT.children[0];
    sets.push({ node, indexPath: [0] }, { node, indexPath: [0], type: "expanded" });
  }

  if (pkg === "date-picker") {
    sets.push({ value: "thisMonth" });
  }

  return sets;
}

async function probeMachine(machine, connect, anatomy, pkg, props) {
  const { VanillaMachine, normalizeProps } = await import("@zag-js/vanilla");
  const permutations = [
    {},
    { disabled: true },
    { readOnly: true, invalid: true, required: true },
    { open: true },
    { pressed: true },
    { checked: true },
    { value: ["a"] },
    { orientation: "vertical" },
    { dir: "rtl", name: "probe", form: "probe-form" },
    { getAriaValueText: () => "1", "aria-label": "probe" },
  ];

  const parts = {};
  for (const name of Object.keys(anatomy.build())) {
    parts[name] = { attrs: {}, paint: {} };
  }
  // Form controls such as Select's hiddenSelect are Zag APIs, not anatomy parts.
  for (const name of ["hiddenSelect", "hiddenInput"]) {
    if (!parts[name]) parts[name] = { attrs: {}, paint: {} };
  }

  const argSets = await getterArgSets(pkg);

  for (const extra of permutations) {
    const el = document.createElement("div");
    el.id = `probe-${pkg}`;
    document.body.appendChild(el);

    let instance;
    try {
      instance = new VanillaMachine(machine, { id: el.id, ...props, ...extra });
      instance.start();
    } catch {
      el.remove();
      continue;
    }

    const api = connect(instance.service, normalizeProps);

    for (const name of Object.keys(parts)) {
      const getter = resolveGetter(api, name);
      if (!getter) {
        parts[name].note = `no get${pascal(name)}Props`;
        continue;
      }

      for (const args of argSets) {
        let raw;
        try {
          raw = args === undefined ? api[getter]() : api[getter](args);
        } catch {
          continue;
        }
        for (const key of Object.keys(raw ?? {})) {
          if (isEvent(key) || isPartMarker(key)) continue;
          parts[name].attrs[key] = classify(key);
        }
        if (raw && typeof raw === "object") {
          if (typeof raw.id === "string" && !parts[name].id) {
            parts[name].id = templatizeId(raw.id.replaceAll(el.id, "{{id}}")) ?? undefined;
          }
          for (const key of PAINT_ATTRS) {
            if (parts[name].paint[key] != null) continue;
            const painted = paintValue(raw[key]);
            if (painted != null) parts[name].paint[key] = painted;
          }
        }
      }

      if (pkg === "menu" && name === "triggerItem") {
        try {
          const child = new VanillaMachine(machine, { id: `${el.id}-child`, ...props });
          child.start();
          const childApi = connect(child.service, normalizeProps);
          const raw = api.getTriggerItemProps(childApi);
          for (const key of Object.keys(raw ?? {})) {
            if (isEvent(key) || isPartMarker(key)) continue;
            parts[name].attrs[key] = classify(key);
          }
          child.stop();
        } catch {
          // Nested menu APIs are optional; keep any attrs already collected.
        }
      }
    }

    instance.stop();
    el.remove();
  }

  await captureIds(machine, connect, anatomy, pkg, props, parts);

  for (const name of Object.keys(parts)) {
    parts[name].attrs = Object.fromEntries(
      Object.entries(parts[name].attrs).sort(([a], [b]) => a.localeCompare(b))
    );
    parts[name].paint = Object.fromEntries(
      Object.entries(parts[name].paint).sort(([a], [b]) => a.localeCompare(b))
    );
    if (name === "root") {
      parts[name].id = "{{id}}:root";
    } else if (pkg === "toast" && name === "group") {
      parts[name].id = "{{id}}:group";
    } else if (pkg === "marquee" && name === "content") {
      parts[name].id = "{{id}}:content:{{index}}";
    } else if (!parts[name].id || parts[name].id.includes("undefined")) {
      parts[name].id = fallbackGroupId(name) ?? fallbackId(name);
    } else {
      parts[name].id = parts[name].id.replaceAll("undefined", "{{group_id}}");
    }
    if (
      ["itemHeader", "itemIndicator"].includes(name) &&
      parts[name].id &&
      !String(parts[name].id).includes("{{value}}")
    ) {
      parts[name].id = `${parts[name].id}:{{value}}`;
    }
    parts[name].id = corexIdOverride(pkg, name, parts[name].id);
    if (Object.keys(parts[name].paint).length === 0) delete parts[name].paint;
    if (Object.keys(parts[name].attrs).length > 0) delete parts[name].note;
    if (
      (name === "hiddenSelect" || name === "hiddenInput") &&
      Object.keys(parts[name].attrs).length === 0
    ) {
      delete parts[name];
    }
  }

  return parts;
}

async function captureIds(machine, connect, anatomy, pkg, props, parts) {
  const { VanillaMachine, normalizeProps } = await import("@zag-js/vanilla");
  const el = document.createElement("div");
  el.id = ID_TOKEN;
  document.body.appendChild(el);

  let instance;
  try {
    instance = new VanillaMachine(machine, { id: ID_TOKEN, ...props });
    instance.start();
  } catch {
    el.remove();
    return;
  }

  const api = connect(instance.service, normalizeProps);
  const argSets = [
    undefined,
    { index: INDEX_TOKEN },
    { value: VALUE_TOKEN },
    { value: VALUE_TOKEN, index: INDEX_TOKEN },
    { item: { value: VALUE_TOKEN, label: "A" } },
    { value: VALUE_TOKEN, disabled: false },
    { id: GROUP_TOKEN },
    { htmlFor: GROUP_TOKEN },
    { groupId: GROUP_TOKEN },
    { value: VALUE_TOKEN, index: INDEX_TOKEN, type: "expanded" },
  ];

  if (pkg === "tree-view") {
    const collection = await treeCollection();
    const node = collection.findNode("a") ?? TREE_ROOT.children[0];
    argSets.push({ node, indexPath: [INDEX_TOKEN] });
  }

  for (const name of Object.keys(anatomy.build())) {
    const getter = resolveGetter(api, name);
    if (!getter) continue;

    for (const args of argSets) {
      let raw;
      try {
        raw = args === undefined ? api[getter]() : api[getter](args);
      } catch {
        continue;
      }
      if (typeof raw?.id === "string" && !raw.id.includes("undefined")) {
        const next = templatizeId(raw.id);
        if (!next) continue;
        const current = parts[name].id;
        const nextScore = (next.match(/\{\{/g) ?? []).length;
        const currentScore = current ? (String(current).match(/\{\{/g) ?? []).length : -1;
        if (!current || nextScore > currentScore) {
          parts[name].id = next;
        }
      }
    }
  }

  instance.stop();
  el.remove();
}

async function probe(pkg) {
  const mod = await import(`@zag-js/${pkg}`);
  const props = await baseProps(pkg);

  if (pkg === "toast") {
    const toast = await import("@zag-js/toast");
    const store = toast.createStore({ placement: "bottom-end" });
    const groupParts = await probeMachine(
      toast.group.machine,
      toast.group.connect,
      { build: () => ({ group: true }) },
      pkg,
      { store }
    );

    const { VanillaMachine } = await import("@zag-js/vanilla");
    const group = new VanillaMachine(toast.group.machine, { id: "probe-toast-group", store });
    group.start();
    const toastParts = await probeMachine(toast.machine, toast.connect, mod.anatomy, pkg, {
      type: "info",
      parent: group.service,
      removeDelay: 200,
      title: "Probe",
    });
    group.stop();
    return { ...toastParts, group: groupParts.group };
  }

  return probeMachine(mod.machine, mod.connect, mod.anatomy, pkg, props);
}

const PACKAGES = [
  "accordion",
  "angle-slider",
  "avatar",
  "carousel",
  "checkbox",
  "clipboard",
  "collapsible",
  "color-picker",
  "combobox",
  "date-picker",
  "dialog",
  "editable",
  "file-upload",
  "floating-panel",
  "listbox",
  "marquee",
  "menu",
  "number-input",
  "pagination",
  "password-input",
  "pin-input",
  "radio-group",
  "select",
  "signature-pad",
  "slider",
  "switch",
  "tabs",
  "tags-input",
  "timer",
  "toast",
  "toggle",
  "toggle-group",
  "tooltip",
  "tree-view",
];

const check = process.argv.includes("--check");
const only = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const targets = check || only.length === 0 ? PACKAGES : only;
const outDir = resolve(ROOT, "priv", "spec");
const elixirOut = resolve(ROOT, "lib", "corex", "spec", "data.ex");
const elixirPropsOut = resolve(ROOT, "lib", "corex", "spec", "props.generated.ex");
const jsIdsOut = resolve(ROOT, "assets", "lib", "spec-ids.generated.ts");
const jsBindingsOut = resolve(ROOT, "assets", "lib", "spec-bindings.generated.ts");

if (!check) mkdirSync(outDir, { recursive: true });

const collected = {};
const drift = [];

for (const pkg of targets) {
  const parts = await probe(pkg);
  const emptyGetters = Object.entries(parts)
    .filter(([, data]) => Object.keys(data.attrs ?? {}).length === 0 && !data.note)
    .map(([name]) => name);
  if (emptyGetters.length > 0) {
    throw new Error(
      `${pkg} spec probe produced no attributes for parts with getters: ${emptyGetters.join(", ")}`
    );
  }
  const spec = {
    $schema: "../spec.schema.json",
    scope: pkg,
    package: `@zag-js/${pkg}`,
    generated: true,
    parts,
    props: extractProps(ROOT, pkg),
    commands: commandsFor(pkg),
  };
  const out = resolve(outDir, `${pkg}.json`);
  const json = `${JSON.stringify(spec, null, 2)}\n`;
  collected[pkg] = spec;

  if (check) {
    let current;
    try {
      current = readFileSync(out, "utf8");
    } catch {
      drift.push(`missing ${out}`);
      continue;
    }
    if (current !== json) drift.push(`stale ${out}`);
  } else {
    writeFileSync(out, json);
    console.log(`wrote ${out} (${Object.keys(parts).length} parts)`);
  }
}

/**
 * The specs are also emitted as an Elixir module so the library reads them
 * without touching the filesystem. That keeps `Corex.Spec` free of runtime
 * file I/O and makes the data available in a release unchanged.
 */
function elixirString(value) {
  return JSON.stringify(value);
}

function elixirLiteral(value) {
  if (value === null || value === undefined) return "nil";
  if (typeof value === "boolean" || typeof value === "number") return String(value);
  if (typeof value === "string") return elixirString(value);
  if (Array.isArray(value)) return `[${value.map(elixirLiteral).join(", ")}]`;
  return elixirString(JSON.stringify(value));
}

function camelToModule(scope) {
  return scope
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function elixirDefault(prop) {
  if (prop.default !== undefined) return elixirLiteral(prop.default);
  if (prop.kind === "boolean" || prop.kind === "checked") return "false";
  if (prop.kind === "number") return "0";
  if (prop.kind === "numberList" || prop.kind === "stringList") return "[]";
  return "nil";
}

const entries = Object.entries(collected)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([scope, spec]) => {
    const parts = Object.entries(spec.parts)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([part, data]) => {
        const attrs = Object.entries(data.attrs ?? {})
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([attr, cls]) => `${elixirString(attr)} => ${elixirString(cls)}`)
          .join(", ");
        const paint = Object.entries(data.paint ?? {})
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([attr, value]) => `${elixirString(attr)} => ${elixirString(value)}`)
          .join(", ");
        const paintEntry = paint ? `, paint: %{${paint}}` : "";
        return `      ${elixirString(part)} => %{attrs: %{${attrs}}, id: ${elixirString(data.id ?? fallbackId(part))}${paintEntry}}`;
      })
      .join(",\n");

    const props = Object.entries(spec.props ?? {})
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, data]) => {
        const fields = [
          `attr: ${elixirString(data.attr)}`,
          `kind: ${elixirString(data.kind)}`,
          `assign: ${elixirString(data.assign)}`,
        ];
        if (data.defaultAttr) fields.push(`default_attr: ${elixirString(data.defaultAttr)}`);
        if (data.control) fields.push("control: true");
        if (data.default !== undefined) fields.push(`default: ${elixirLiteral(data.default)}`);
        return `      ${elixirString(name)} => %{${fields.join(", ")}}`;
      })
      .join(",\n");

    const commands = Object.entries(spec.commands ?? {})
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, data]) => {
        const fields = [];
        if (data.api) fields.push(`api: ${elixirString(data.api)}`);
        if (data.payload) fields.push(`payload: [${data.payload.map(elixirString).join(", ")}]`);
        if (data.query) fields.push(`query: [${data.query.map(elixirString).join(", ")}]`);
        return `      ${elixirString(name)} => %{${fields.join(", ")}}`;
      })
      .join(",\n");

    return `    ${elixirString(scope)} => %{
      package: ${elixirString(spec.package)},
      parts: %{
${parts}
      },
      props: %{
${props}
      },
      commands: %{
${commands}
      }
    }`;
  })
  .join(",\n");

const module = `defmodule Corex.Spec.Data do
  @moduledoc """
  Generated component specs.

  Do not edit. Regenerate with:

      node assets/scripts/spec-gen.mjs

  Each entry maps a Zag part to attribute ownership, the default id template,
  and first-paint structure values. Props and commands are generated from the
  Zag TypeScript types and the command table. See \`Corex.Spec\` for what the
  classes mean.
  """

  @specs %{
${entries}
  }

  @doc "Every generated spec, keyed by scope."
  @spec all() :: map()
  def all, do: @specs
end
`;

const jsIds =
  `/** Generated by assets/scripts/spec-gen.mjs. Do not edit. */\n` +
  `export const SPEC_IDS: Record<string, Record<string, string>> = ${JSON.stringify(
    Object.fromEntries(
      Object.entries(collected)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([scope, spec]) => [
          scope,
          Object.fromEntries(
            Object.entries(spec.parts)
              .sort(([a], [b]) => a.localeCompare(b))
              .map(([part, data]) => [part, data.id])
          ),
        ])
    ),
    null,
    2
  )} as const;\n`;

const bindings = Object.fromEntries(
  Object.entries(collected)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([scope, spec]) => [
      scope,
      {
        bindings: Object.entries(spec.props ?? {})
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([prop, data]) => {
            const binding = { prop, attr: data.attr, kind: data.kind };
            if (data.defaultAttr) binding.defaultAttr = data.defaultAttr;
            return binding;
          }),
      },
    ])
);

const commandsTable = Object.fromEntries(
  Object.entries(collected)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([scope, spec]) => [
      scope,
      Object.entries(spec.commands ?? {})
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, data]) => ({ name, ...data })),
    ])
);

const jsBindings =
  `/** Generated by assets/scripts/spec-gen.mjs. Do not edit. */\n` +
  `import type { SpecBindings } from "./prop-bindings";\n\n` +
  `export type CommandSpec = {\n` +
  `  name: string;\n` +
  `  api?: string;\n` +
  `  payload?: string[];\n` +
  `  query?: string[];\n` +
  `};\n\n` +
  `export const SPEC_BINDINGS: Record<string, SpecBindings> = ${JSON.stringify(bindings, null, 2)};\n\n` +
  `export const SPEC_COMMANDS: Record<string, CommandSpec[]> = ${JSON.stringify(commandsTable, null, 2)};\n`;

const propsModules = Object.entries(collected)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([scope, spec]) => {
    const fields = Object.entries(spec.props ?? {})
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, data]) => `${data.assign}: ${elixirDefault(data)}`);
    const unique = [];
    const seen = new Set(["id"]);
    unique.push("id: nil");
    for (const field of fields) {
      const key = field.split(":")[0];
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(field);
    }
    unique.push("present: MapSet.new()");
    return `defmodule Corex.${camelToModule(scope)}.Props do
  @moduledoc false
  @enforce_keys [:id]
  defstruct ${unique.join(", ")}
  @type t :: %__MODULE__{}
end`;
  })
  .join("\n\n");

const propsModule = `# Generated by assets/scripts/spec-gen.mjs. Do not edit.
${propsModules}
`;

if (check) {
  let current;
  try {
    current = readFileSync(elixirOut, "utf8");
  } catch {
    drift.push(`missing ${elixirOut}`);
  }
  if (current && current.replace(/\s+/g, "") !== module.replace(/\s+/g, "")) {
    drift.push(`stale ${elixirOut}`);
  }
  try {
    const currentJs = readFileSync(jsIdsOut, "utf8");
    if (formatGenerated(currentJs, "assets/lib/spec-ids.generated.ts") !== formatGenerated(jsIds, "assets/lib/spec-ids.generated.ts")) {
      drift.push(`stale ${jsIdsOut}`);
    }
  } catch {
    drift.push(`missing ${jsIdsOut}`);
  }
  try {
    const currentBindings = readFileSync(jsBindingsOut, "utf8");
    if (
      formatGenerated(currentBindings, "assets/lib/spec-bindings.generated.ts") !==
      formatGenerated(jsBindings, "assets/lib/spec-bindings.generated.ts")
    ) {
      drift.push(`stale ${jsBindingsOut}`);
    }
  } catch {
    drift.push(`missing ${jsBindingsOut}`);
  }
  try {
    const currentProps = readFileSync(elixirPropsOut, "utf8");
    if (currentProps.replace(/\s+/g, "") !== propsModule.replace(/\s+/g, "")) {
      drift.push(`stale ${elixirPropsOut}`);
    }
  } catch {
    drift.push(`missing ${elixirPropsOut}`);
  }

  if (drift.length > 0) {
    console.error("Component specs are out of date with the installed Zag packages:\n");
    for (const entry of drift) console.error(`  ${entry}`);
    console.error("\nRegenerate with:\n\n    node assets/scripts/spec-gen.mjs\n");
    process.exit(1);
  }

  console.log(`specs match installed Zag packages (${targets.length} components)`);
} else {
  writeFileSync(elixirOut, module);
  writeFileSync(elixirPropsOut, propsModule);
  writeFileSync(jsIdsOut, formatGenerated(jsIds, "assets/lib/spec-ids.generated.ts"));
  writeFileSync(jsBindingsOut, formatGenerated(jsBindings, "assets/lib/spec-bindings.generated.ts"));
  console.log(`wrote ${elixirOut}`);
  console.log(`wrote ${elixirPropsOut}`);
  console.log(`wrote ${jsIdsOut}`);
  console.log(`wrote ${jsBindingsOut}`);
}

function formatGenerated(source, filepath) {
  return execFileSync("pnpm", ["exec", "prettier", "--stdin-filepath", filepath], {
    cwd: ROOT,
    input: source,
    encoding: "utf8",
  });
}
