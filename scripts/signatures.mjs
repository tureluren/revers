// Reads the signatures in the code: every `// Name :: type` above a
// declaration, with the lines above it as its description and the `-- notes`
// in a record as the description of a field.  HinMil checks the same comments.
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import ts from "typescript";

// ── The type language ───────────────────────────────────────────────────────

// Stands for a note among the tokens: a character that no signature has.
const NOTE = "¶";
const TOKEN = /\s*(::|->|\.\.\.|[[\](){},|]|"[^"]*"|[A-Za-z_$][\w$]*|\d+(?:\.\d+)?|¶\d+¶)/y;

/** Notes become a token of their own, so that they stay with their field. */
const tokenize = lines => {
  const notes = [];
  const text = lines.map(line => {
    const at = line.search(/(^|\s)-- /);
    if (at < 0) return line;
    notes.push(line.slice(at).trim().slice(3).trim());
    return `${line.slice(0, at)} ${NOTE}${notes.length - 1}${NOTE}`;
  }).join("\n").trim();
  const tokens = [];
  TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < text.length) {
    const from = TOKEN.lastIndex;
    const match = TOKEN.exec(text);
    if (!match) throw new Error(`Cannot read "${text.slice(from, from + 40)}"`);
    tokens.push(match[1]);
  }
  return { tokens, notes };
};

/** Text to a tree: { kind: "fn" | "union" | "record" | "list" | "tuple" | "name" | "var" | "literal" | "unit" }. */
export const parseType = lines => {
  const { tokens, notes } = tokenize(lines);
  let at = 0;
  const isNote = token => token?.startsWith(NOTE);
  const skipNotes = () => { while (isNote(tokens[at])) at += 1; };
  const peek = () => { skipNotes(); return tokens[at]; };
  const next = () => { skipNotes(); return tokens[at++]; };
  const expect = token => {
    const found = next();
    if (found !== token) throw new Error(`Expected ${token}, found ${found} in: ${lines.join(" ")}`);
  };
  const type = () => {
    const left = union();
    if (peek() !== "->") return left;
    next();
    return { kind: "fn", params: left.kind === "params" ? left.items : left.kind === "unit" ? [] : [left], result: type() };
  };
  const union = () => {
    const items = [application()];
    while (peek() === "|") { next(); items.push(application()); }
    return items.length === 1 ? items[0] : { kind: "union", items };
  };
  const startsAtom = token => token !== undefined && (/^["[({\w$]/.test(token));
  const application = () => {
    const head = atom();
    if (head.kind !== "name") return head;
    while (startsAtom(peek())) head.args.push(atom());
    return head;
  };
  const until = (close, read) => {
    const items = [];
    while (peek() !== close) {
      items.push(read());
      if (peek() === ",") next();
    }
    next();
    return items;
  };
  const atom = () => {
    const token = next();
    if (token === undefined) throw new Error("A type ends too early: " + lines.join(" "));
    if (token === "(") {
      // `(X, ...) -> Y` takes any number of X.
      const items = until(")", () => (peek() === "..." ? { kind: "rest", text: next() } : type()));
      return items.length === 0 ? { kind: "unit" } : items.length === 1 ? items[0] : { kind: "params", items };
    }
    if (token === "[") {
      const items = until("]", type);
      return items.length === 1 ? { kind: "list", item: items[0] } : { kind: "tuple", items };
    }
    if (token === "{") return record();
    if (token.startsWith("\"") || /^\d/.test(token)) return { kind: "literal", text: token };
    if (/^[A-Z]/.test(token)) return { kind: "name", name: token, args: [] };
    if (/^[a-z]/.test(token)) return { kind: "var", name: token };
    throw new Error(`Unexpected ${token} in: ${lines.join(" ")}`);
  };
  const record = () => {
    const fields = [];
    const spreads = [];
    let about = [];
    for (;;) {
      if (isNote(tokens[at])) about.push(notes[Number(tokens[at++].slice(1, -1))]);
      else if (tokens[at] === "}") { at += 1; return { kind: "record", spreads, fields }; }
      else if (tokens[at] === ",") {
        at += 1;
        // `name :: String, -- a note at the end of its own line`
      } else if (tokens[at] === "...") {
        at += 1;
        spreads.push(application());
        about = [];
      } else {
        const name = tokens[at++]?.replace(/^"|"$/g, "");
        expect("::");
        fields.push({ name, type: type(), about: about.join(" ") });
        about = [];
      }
    }
  };
  const tree = type();
  if (peek() !== undefined) throw new Error(`Unexpected ${peek()} in: ${lines.join(" ")}`);
  return tree;
};

// ── From files to declarations ──────────────────────────────────────────────

const HEAD = /^([A-Za-z_$][\w$]*) ::(?: (.*))?$/;
const balance = text => [...text.replace(/"[^"]*"/g, "").replace(/(^|\s)-- .*/, "")].reduce((n, c) => n + ("([{".includes(c) ? 1 : ")]}".includes(c) ? -1 : 0), 0);

/** Runs of lines that belong together: comments in code, or a whole .hm file. */
const commentRuns = (text, isHm) => {
  const runs = [[]];
  for (const line of text.split("\n")) {
    if (isHm ? line.trim() !== "" : /^\/\/( |$)/.test(line)) runs.at(-1).push(isHm ? line : line.slice(3));
    else if (runs.at(-1).length > 0) runs.push([]);
  }
  return runs;
};

const readDeclarations = (file, isHm) => {
  const found = [];
  for (const run of commentRuns(readFileSync(file, "utf8"), isHm)) {
    let about = [];
    for (let i = 0; i < run.length; i += 1) {
      const line = isHm ? run[i].replace(/^\/\/ ?/, "") : run[i];
      const head = isHm && run[i].startsWith("//") ? null : HEAD.exec(line);
      if (!head) { if (!line.startsWith("::")) about.push(line.trim()); continue; }
      const body = [head[2] ?? ""];
      let depth = balance(body[0]);
      while (i + 1 < run.length && (depth > 0 || /^\s*(\||->)/.test(run[i + 1]))) {
        i += 1;
        body.push(run[i]);
        depth += balance(run[i]);
      }
      try {
        found.push({ name: head[1], file, about: about.join(" "), type: parseType(body) });
      } catch (error) {
        throw new Error(`${file}, ${head[1]}: ${error.message}`, { cause: error });
      }
      about = [];
    }
  }
  return found;
};

/** What index.js exports: name, file and the names of the parameters. */
const readExports = entry => {
  const folder = dirname(entry);
  const parse = file => ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.ES2022, true, ts.ScriptKind.JSX);
  const constants = file => parse(file).statements
    .filter(s => ts.isVariableStatement(s) && s.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword))
    .flatMap(s => s.declarationList.declarations)
    .map(d => ({
      name: d.name.getText(), file,
      params: d.initializer && ts.isArrowFunction(d.initializer) ? d.initializer.parameters.map(p => (ts.isIdentifier(p.name) ? p.name.text : null)) : []
    }));
  return parse(entry).statements.filter(ts.isExportDeclaration).flatMap(s => {
    const all = constants(resolve(folder, s.moduleSpecifier.text));
    if (!s.exportClause) return all;
    return s.exportClause.elements.map(e => {
      const found = all.find(c => c.name === e.name.text);
      if (!found) throw new Error(`${s.moduleSpecifier.text} does not export ${e.name.text}`);
      return found;
    });
  });
};

/** Names of types in a tree, in order. */
export const namesIn = tree => {
  switch (tree.kind) {
    case "name": return [tree.name, ...tree.args.flatMap(namesIn)];
    case "fn": return [...tree.params, tree.result].flatMap(namesIn);
    case "record": return [...tree.spreads, ...tree.fields.map(f => f.type)].flatMap(namesIn);
    case "list": return namesIn(tree.item);
    case "union": case "tuple": case "params": return tree.items.flatMap(namesIn);
    default: return [];
  }
};

/**
 * The public face of the library: every exported value with its signature,
 * and the types that those signatures use.
 */
export const readLibrary = ({ entry, shared, files, known }) => {
  const declarations = [...readDeclarations(shared, true), ...files.flatMap(f => readDeclarations(f, false))];
  const isType = d => /^[A-Z]/.test(d.name) && !(d.type.kind === "fn" && valueNames.has(`${d.file} ${d.name}`));
  const exported = readExports(entry);
  const valueNames = new Set(exported.map(e => `${e.file} ${e.name}`));
  const typeFor = (name, file) => {
    const all = declarations.filter(d => d.name === name && isType(d));
    const found = all.find(d => d.file === file) ?? all[0];
    if (!found) throw new Error(`${file}: the type ${name} is not declared anywhere`);
    if (all.length > 1 && found.file !== file) throw new Error(`${file}: there are ${all.length} types called ${name}`);
    return found;
  };
  const types = [];
  const visit = (tree, file) => {
    for (const name of namesIn(tree)) {
      if (known.has(name)) continue;
      const type = typeFor(name, file);
      if (types.includes(type)) continue;
      const other = types.find(t => t.name === name);
      if (other) throw new Error(`Two public types are called ${name}: in ${other.file} and ${type.file}`);
      types.push(type);
      visit(type.type, type.file);
    }
  };
  const values = exported.map(e => {
    const found = declarations.find(d => d.name === e.name && d.file === e.file);
    if (!found) throw new Error(`${e.file}: ${e.name} is exported without a signature`);
    visit(found.type, e.file);
    return { ...found, params: e.params };
  });
  const order = new Map(declarations.map((d, i) => [d, i]));
  return { values, types: types.sort((a, b) => order.get(a) - order.get(b)) };
};
