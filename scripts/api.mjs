// The signatures in the code are the source; this script writes from them:
//  - index.d.ts: the same types for TypeScript;
//  - site/generated/api.json: the props on the website.
// With `--check` it only tells whether the files in the repository are right.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { namesIn, readLibrary } from "./signatures.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));

// What the browser and React give, in TypeScript.
const FROM_REACT = { Node: "ReactNode", Style: "CSSProperties", ReactElement: "ReactElement", MouseEvent: "MouseEvent", KeyboardEvent: "KeyboardEvent", PointerEvent: "PointerEvent", FocusEvent: "FocusEvent" };
const BASIC = { String: "string", Number: "number", Boolean: "boolean", Null: "null", Undefined: "undefined", Any: "unknown", Element: "HTMLElement", Date: "Date" };
const known = new Set([...Object.keys(FROM_REACT), ...Object.keys(BASIC), "Object", "Partial"]);

const files = readdirSync(root + "src", { recursive: true }).filter(f => /\.jsx?$/.test(f) && !f.includes(".stories.") && !f.startsWith("demo/")).sort().map(f => root + "src/" + f);
const { types, values } = readLibrary({ entry: root + "src/index.js", shared: root + "src/core/types.hm", files, known });
const typeOf = name => types.find(t => t.name === name);

/** The record behind a name, also when it is another name for one: `RadioProps :: ToggleProps`. */
const recordOf = name => {
  const type = typeOf(name)?.type;
  return type?.kind === "name" ? recordOf(type.name) : type;
};

const isMissing = tree => tree.kind === "name" && tree.name === "Undefined";
const isOptional = tree => tree.kind === "union" && tree.items.some(isMissing);
const withoutUndefined = tree => {
  const items = tree.items.filter(i => !isMissing(i));
  return items.length === 1 ? items[0] : { kind: "union", items };
};
const isComponent = value => /^[A-Z][a-z]/.test(value.name);

// ── Type variables ──────────────────────────────────────────────────────────

/** The variables of a type, also those that it gets from the types it uses: `[Column a]` has `a`. */
const varsOf = (tree, seen = []) => {
  const all = {
    var: () => [tree.name],
    name: () => [...tree.args.flatMap(a => varsOf(a, seen)), ...(tree.args.length === 0 && typeOf(tree.name) && !seen.includes(tree.name) ? varsOf(typeOf(tree.name).type, [...seen, tree.name]) : [])],
    fn: () => [...tree.params, tree.result].flatMap(t => varsOf(t, seen)),
    record: () => [...tree.spreads, ...tree.fields.map(f => f.type)].flatMap(t => varsOf(t, seen)),
    list: () => varsOf(tree.item, seen),
    union: () => tree.items.flatMap(t => varsOf(t, seen)),
    tuple: () => tree.items.flatMap(t => varsOf(t, seen))
  }[tree.kind]?.() ?? [];
  return [...new Set(all)];
};

// ── TypeScript ──────────────────────────────────────────────────────────────

const VARIABLES = { a: "Row", b: "Other" };
const generic = tree => (varsOf(tree).length > 0 ? `<${varsOf(tree).map(v => VARIABLES[v] ?? v.toUpperCase()).join(", ")}>` : "");
const key = name => (/^[\w$]+$/.test(name) ? name : `"${name}"`);
const jsdoc = (about, indent = "") => (about ? `${indent}/** ${about.replaceAll("*/", "*")} */\n` : "");

const toTs = (tree, names = []) => {
  switch (tree.kind) {
    case "unit": return "void";
    case "literal": return tree.text;
    case "var": return VARIABLES[tree.name] ?? tree.name.toUpperCase();
    case "list": return `${["union", "fn"].includes(tree.item.kind) ? `(${toTs(tree.item)})` : toTs(tree.item)}[]`;
    case "tuple": return `[${tree.items.map(t => toTs(t)).join(", ")}]`;
    case "union": return tree.items.map(t => (t.kind === "fn" ? `(${toTs(t)})` : toTs(t))).join(" | ");
    case "record": return `{ ${[...tree.spreads.map(s => `/* ${toTs(s)} */`), ...tree.fields.map(field)].join("; ")} }`;
    case "fn": return `(${params(tree, names)}) => ${toTs(tree.result)}`;
    case "name": {
      if (tree.name === "Object") return `Record<string, ${tree.args.length > 1 ? toTs(tree.args[1]) : "unknown"}>`;
      if (tree.name === "Partial") return `Partial<${toTs(tree.args[0])}>`;
      const name = FROM_REACT[tree.name] ?? BASIC[tree.name] ?? tree.name;
      if (tree.args.length > 0) return `${name}<${tree.args.map(t => toTs(t)).join(", ")}>`;
      return name + (typeOf(tree.name) ? generic(typeOf(tree.name).type) : "");
    }
    default: throw new Error("No TypeScript for " + tree.kind);
  }
};
const field = f => `${key(f.name)}${isOptional(f.type) ? "?" : ""}: ${toTs(isOptional(f.type) ? withoutUndefined(f.type) : f.type)}`;
const params = (tree, names) => {
  // Only the last ones can be left out in a call.
  const required = tree.params.findLastIndex(p => p.kind !== "rest" && !isOptional(p));
  return tree.params.flatMap((p, i) => {
    if (p.kind === "rest") return [];
    if (tree.params[i + 1]?.kind === "rest") return [`...${names[i] ?? "rest"}: (${toTs(p)})[]`];
    const name = names[i] ?? (tree.params.length === 1 ? (p.kind === "name" && p.name.endsWith("Props") ? "props" : p.kind === "name" && p.name.endsWith("Event") ? "event" : "value") : "value" + (i + 1));
    return isOptional(p) && i > required ? `${name}?: ${toTs(withoutUndefined(p))}` : `${name}: ${toTs(p)}`;
  }).join(", ");
};

const tsType = ({ name, about, type }) => {
  const head = name + generic(type);
  if (type.kind !== "record") {
    // A component that the app gives, also one with a class or `forwardRef`.
    const isComponentType = type.kind === "fn" && type.params.length === 1 && type.result.name === "ReactElement";
    return `${jsdoc(about)}export type ${head} = ${isComponentType ? `ComponentType<${toTs(type.params[0])}>` : toTs(type)};`;
  }
  const base = type.spreads.length > 0 ? ` extends ${type.spreads.map(s => toTs(s)).join(", ")}` : "";
  return `${jsdoc(about)}export interface ${head}${base} {\n${type.fields.map(f => `${jsdoc(f.about, "  ")}  ${field(f)};\n`).join("")}}`;
};
const tsValue = ({ name, about, type, params: names }) =>
  `${jsdoc(about)}export declare const ${name}: ${type.kind === "fn" ? generic(type) : ""}${toTs(type, names)};`;

const usedNames = new Set([...types, ...values].flatMap(d => namesIn(d.type)));
const declarations = [...types.map(tsType), ...values.map(tsValue)].join("\n\n");
const imports = [...Object.entries(FROM_REACT).filter(([hm]) => usedNames.has(hm)).map(([, name]) => name), ...(declarations.includes("ComponentType<") ? ["ComponentType"] : [])].sort();
const dts = `// Generated from the signatures in the code by scripts/api.mjs (npm run api): do not edit.
import type { ${imports.join(", ")} } from "react";

${declarations}
`;

// ── Hindley-Milner ──────────────────────────────────────────────────────────

const wrap = (tree, kinds) => (kinds.includes(tree.kind) ? `(${toHm(tree)})` : toHm(tree));
const toHm = tree => {
  switch (tree.kind) {
    case "unit": return "()";
    case "literal": return tree.text;
    case "var": return tree.name;
    case "rest": return tree.text;
    case "list": return `[${toHm(tree.item)}]`;
    case "tuple": return `[${tree.items.map(toHm).join(", ")}]`;
    case "union": return tree.items.map(t => wrap(t, ["fn"])).join(" | ");
    case "record": return `{ ${everyField(tree).map(hmField).join(", ")} }`;
    case "fn": return `${tree.params.length === 0 ? "()" : tree.params.length === 1 ? wrap(tree.params[0], ["fn"]) : `(${tree.params.map(toHm).join(", ")})`} -> ${toHm(tree.result)}`;
    case "name": return [tree.name, ...tree.args.map(a => wrap(a, ["fn", "union", "name"].filter(k => k !== "name" || a.args?.length > 0)))].join(" ");
    default: throw new Error("No signature for " + tree.kind);
  }
};
const hmField = f => `${key(f.name)} :: ${toHm(f.type)}`;
/** With the fields of the records that it takes over. */
const everyField = tree => {
  const own = new Set(tree.fields.map(f => f.name));
  return [...tree.spreads.flatMap(s => everyField(recordOf(s.name))).filter(f => !own.has(f.name)), ...tree.fields];
};
// ── The website ─────────────────────────────────────────────────────────────

const shown = new Set(["id", "className", "style"]);
/** An optional prop is shown without `| Undefined`: the table has a column for it. */
const propText = type => toHm(isOptional(type) ? withoutUndefined(type) : type);
const api = values.filter(v => isComponent(v) && v.type.kind === "fn").map(({ name, about, file, type }) => {
  const props = type.params[0];
  return {
    name, about, signature: `${name} :: ${toHm(type)}`, group: file.replace(root + "src/", "").split("/")[0], propsName: props?.name ?? "",
    props: (props ? everyField(recordOf(props.name)) : [])
      .filter(p => !shown.has(p.name)).map(p => ({ name: p.name, type: propText(p.type), required: !isOptional(p.type), about: p.about }))
  };
});

if (process.argv.includes("--check")) {
  if (!existsSync(root + "index.d.ts") || readFileSync(root + "index.d.ts", "utf8") !== dts) throw new Error("index.d.ts is behind the code: run `npm run api`.");
  console.log("index.d.ts is up to date");
} else {
  writeFileSync(root + "index.d.ts", dts);
  if (existsSync(root + "build")) copyFileSync(root + "index.d.ts", root + "build/index.d.ts");
  mkdirSync(root + "site/generated", { recursive: true });
  writeFileSync(root + "site/generated/api.json", JSON.stringify(api, null, 1));
  console.log(`${types.length} types, ${values.length} values; ${api.length} components`);
}
