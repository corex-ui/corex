import { existsSync } from "node:fs";
import { resolve } from "node:path";
import ts from "typescript";

const SKIP_PROPS = new Set([
  "id",
  "ids",
  "getRootNode",
  "field",
  "translations",
  "collection",
  "navigate",
  "scrollToIndexFn",
  "isItemDisabled",
]);

const ATTR_OVERRIDES = {
  readOnly: "readonly",
  closeOnEscape: "closeOnEscapeKeyDown",
};

const KIND_OVERRIDES = {
  "date-picker": { value: "stringList" },
};

const DEFAULT_OVERRIDES = {
  "tree-view": { typeahead: true },
  "toggle-group": { loopFocus: true, rovingFocus: true },
};

const ASSIGN_OVERRIDES = {
  readOnly: "read_only",
  closeOnEscape: "close_on_escape",
  closeOnInteractOutside: "close_on_interact_outside",
  preventScroll: "prevent_scroll",
  restoreFocus: "restore_focus",
  initialFocusEl: "initial_focus",
  finalFocusEl: "final_focus",
  pageSize: "page_size",
  expandedValue: "expanded_value",
  selectedValue: "value",
  loopFocus: "loopFocus",
  rovingFocus: "rovingFocus",
  focusedValue: "focused_value",
  inputValue: "input_value",
  defaultValue: "value",
  defaultChecked: "checked",
  defaultOpen: "open",
  defaultPressed: "pressed",
  defaultPage: "page",
  defaultPageSize: "page_size",
};

function pascal(pkg) {
  return pkg
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function snake(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/-/g, "_")
    .toLowerCase();
}

function camelAttr(name) {
  if (ATTR_OVERRIDES[name]) return ATTR_OVERRIDES[name];
  return name;
}

function typesPath(root, pkg) {
  const candidates = [
    resolve(root, "node_modules", "@zag-js", pkg, "dist", `${pkg}.types.d.ts`),
    resolve(root, "node_modules", "@zag-js", pkg, "dist", `${pkg.replace(/-/g, ".")}.types.d.ts`),
  ];
  return candidates.find((path) => existsSync(path));
}

function definedParts(type) {
  if (!type?.isUnion?.()) return type ? [type] : [];
  return type.types.filter(
    (part) => !(part.flags & ts.TypeFlags.Undefined) && !(part.flags & ts.TypeFlags.Null)
  );
}

function unwrap(checker, type) {
  if (!type?.isUnion?.()) return type;
  const parts = definedParts(type);
  if (parts.length === 1) return unwrap(checker, parts[0]);
  return type;
}

function typeText(checker, type) {
  return checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation);
}

function isCallback(checker, type) {
  const inner = unwrap(checker, type);
  if (!inner) return false;
  const signatures = inner.getCallSignatures?.() ?? [];
  return signatures.length > 0;
}

function kindOf(checker, type, name) {
  const text = typeText(checker, type);
  const inner = unwrap(checker, type);
  const innerText = typeText(checker, inner);

  if (name === "checked" || name === "defaultChecked" || /\bCheckedState\b/.test(text)) {
    return "checked";
  }

  const parts = definedParts(inner.isUnion?.() ? inner : type);
  const texts = parts.map((part) => typeText(checker, part));
  if (texts.some((part) => part === '"indeterminate"')) return "checked";

  const booleanish = parts.every(
    (part) =>
      part.flags & ts.TypeFlags.Boolean ||
      part.flags & ts.TypeFlags.BooleanLiteral ||
      typeText(checker, part) === "true" ||
      typeText(checker, part) === "false"
  );
  if (parts.length > 0 && booleanish) return "boolean";

  if (inner?.flags & ts.TypeFlags.Number || innerText === "number") return "number";
  if (innerText === "string[]" || innerText === "Array<string>") return "stringList";
  if (innerText === "number[]" || innerText === "Array<number>") return "numberList";
  if (inner?.flags & ts.TypeFlags.String || innerText === "string") return "string";

  if (text === "any" || /\bColor\b/.test(text) || /\bDateValue\b/.test(text)) {
    if (name.toLowerCase().includes("value") || name.toLowerCase().includes("format")) return "string";
  }

  if (parts.length > 0) {
    if (
      parts.every(
        (part) =>
          part.flags & ts.TypeFlags.StringLiteral ||
          part.flags & ts.TypeFlags.String ||
          part.flags & ts.TypeFlags.Number ||
          part.flags & ts.TypeFlags.BooleanLiteral ||
          part.flags & ts.TypeFlags.Boolean
      )
    ) {
      return "string";
    }
    if (parts.every((part) => part.flags & ts.TypeFlags.NumberLiteral || part.flags & ts.TypeFlags.Number)) {
      return "number";
    }
  }
  return null;
}

function defaultOf(kind, name) {
  if (kind === "boolean") return false;
  if (kind === "numberList") return name === "value" ? [0] : [];
  if (kind === "stringList") return [];
  if (kind === "checked") return false;
  if (kind === "number") {
    if (name === "min") return 0;
    if (name === "max") return 100;
    if (name === "step") return 1;
    if (name === "page") return 1;
    return 0;
  }
  return undefined;
}

export function extractProps(root, pkg) {
  const file = typesPath(root, pkg);
  if (!file) {
    throw new Error(`missing types for @zag-js/${pkg}`);
  }

  const program = ts.createProgram({
    rootNames: [file],
    options: {
      strict: true,
      skipLibCheck: true,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(file);
  if (!source) throw new Error(`could not load ${file}`);

  const ifaceName = `${pascal(pkg)}Props`;
  let symbol;
  ts.forEachChild(source, (node) => {
    if (ts.isInterfaceDeclaration(node) && node.name.text === ifaceName) {
      symbol = checker.getSymbolAtLocation(node.name);
    }
  });

  if (!symbol) {
    const moduleSymbol = checker.getSymbolAtLocation(source);
    const exports = moduleSymbol ? checker.getExportsOfModule(moduleSymbol) : [];
    symbol = exports.find((entry) => entry.name === ifaceName);
  }

  if (!symbol) {
    throw new Error(`could not find ${ifaceName} in ${file}`);
  }

  const type = checker.getDeclaredTypeOfSymbol(symbol);
  const raw = {};

  for (const prop of type.getProperties()) {
    const name = prop.getName();
    if (SKIP_PROPS.has(name)) continue;
    if (name.startsWith("on") || name.startsWith("get")) continue;

    const decl = prop.valueDeclaration ?? prop.declarations?.[0];
    const propType = decl ? checker.getTypeOfSymbolAtLocation(prop, decl) : checker.getTypeOfSymbol(prop);
    if (isCallback(checker, propType)) continue;

    const kind = KIND_OVERRIDES[pkg]?.[name] ?? kindOf(checker, propType, name);
    if (!kind) continue;
    raw[name] = { kind, propType };
  }

  const props = {};
  for (const [name, { kind }] of Object.entries(raw)) {
    if (name.startsWith("default") && raw[name.slice(7, 8).toLowerCase() + name.slice(8)]) {
      continue;
    }

    const defaultName = `default${name.charAt(0).toUpperCase()}${name.slice(1)}`;
    const control = Boolean(raw[defaultName]);
    const entry = {
      attr: camelAttr(name),
      kind,
      assign: ASSIGN_OVERRIDES[name] ?? snake(name),
    };
    if (control) {
      entry.defaultAttr = camelAttr(defaultName);
      entry.control = true;
    }
    const fallback = DEFAULT_OVERRIDES[pkg]?.[name] ?? defaultOf(kind, name);
    if (fallback !== undefined) entry.default = fallback;
    props[name] = entry;
  }

  return Object.fromEntries(Object.entries(props).sort(([a], [b]) => a.localeCompare(b)));
}
