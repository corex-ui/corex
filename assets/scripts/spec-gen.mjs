import { Window } from "happy-dom";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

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
const BASE_PROPS = {
  carousel: { count: 3, slideCount: 3, page: 0 },
  "date-picker": { locale: "en-US" },
  "date-input": { locale: "en-US" },
};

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

async function probe(pkg) {
  const mod = await import(`@zag-js/${pkg}`);
  const { VanillaMachine, normalizeProps } = await import("@zag-js/vanilla");
  const baseProps = BASE_PROPS[pkg] ?? {};

  /**
   * Zag drops attributes whose value is `undefined` (`dataAttr(false)`), so a
   * single probe misses conditional attributes like `data-disabled`. Each part
   * is read across several prop permutations and the keys are unioned.
   */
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

  for (const name of Object.keys(mod.anatomy.build())) {
    parts[name] = { attrs: {} };
  }

  for (const extra of permutations) {
    const el = document.createElement("div");
    el.id = `probe-${pkg}`;
    document.body.appendChild(el);

    let machine;
    try {
      machine = new VanillaMachine(mod.machine, { id: el.id, ...baseProps, ...extra });
      machine.start();
    } catch {
      // A machine that refuses these props still contributes the parts it
      // declared; skip the permutation rather than the whole package.
      el.remove();
      continue;
    }
    const api = mod.connect(machine.service, normalizeProps);

    for (const name of Object.keys(mod.anatomy.build())) {
      const getter = "get" + name.charAt(0).toUpperCase() + name.slice(1) + "Props";
      if (typeof api[getter] !== "function") {
        parts[name].note = `no ${getter}`;
        continue;
      }
      const getterArgs = [
        { index: 0, type: "expanded" },
        { value: "a" },
        { value: "a", index: 0 },
        { index: 0 },
      ];
      for (const args of getterArgs) {
        let raw;
        try {
          raw = api[getter](args);
        } catch {
          continue;
        }
        for (const key of Object.keys(raw ?? {})) {
          if (isEvent(key) || isPartMarker(key)) continue;
          parts[name].attrs[key] = classify(key);
        }
      }
    }

    machine.stop();
    el.remove();
  }

  for (const name of Object.keys(parts)) {
    parts[name].attrs = Object.fromEntries(
      Object.entries(parts[name].attrs).sort(([a], [b]) => a.localeCompare(b))
    );
  }

  return parts;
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

if (!check) mkdirSync(outDir, { recursive: true });

const collected = {};
const drift = [];

for (const pkg of targets) {
  const parts = await probe(pkg);
  const spec = {
    $schema: "../spec.schema.json",
    scope: pkg,
    package: `@zag-js/${pkg}`,
    generated: true,
    parts,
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
        return `      ${elixirString(part)} => %{${attrs}}`;
      })
      .join(",\n");

    return `    ${elixirString(scope)} => %{
      package: ${elixirString(spec.package)},
      parts: %{
${parts}
      }
    }`;
  })
  .join(",\n");

const module = `defmodule Corex.Spec.Data do
  @moduledoc """
  Generated component specs.

  Do not edit. Regenerate with:

      node assets/scripts/spec-gen.mjs

  Each entry maps a Zag part to the ownership class of every attribute the
  machine writes. See \`Corex.Spec\` for what the classes mean.
  """

  @specs %{
${entries}
  }

  @doc "Every generated spec, keyed by scope."
  @spec all() :: map()
  def all, do: @specs
end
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

  if (drift.length > 0) {
    console.error("Component specs are out of date with the installed Zag packages:\n");
    for (const entry of drift) console.error(`  ${entry}`);
    console.error("\nRegenerate with:\n\n    node assets/scripts/spec-gen.mjs\n");
    process.exit(1);
  }

  console.log(`specs match installed Zag packages (${targets.length} components)`);
} else {
  writeFileSync(elixirOut, module);
  console.log(`wrote ${elixirOut}`);
}
