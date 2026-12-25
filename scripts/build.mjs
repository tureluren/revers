// Makes build/: the code without JSX, for bundlers and browsers that cannot
// read it, and one style sheet with its fonts.  scripts/api.mjs adds the types.
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = path => readFileSync(root + path, "utf8");
const write = (path, text) => {
  mkdirSync(dirname(root + path), { recursive: true });
  writeFileSync(root + path, text);
};

const options = { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 };
readdirSync(root + "src", { recursive: true })
  .filter(file => /\.jsx?$/.test(file) && !file.includes(".stories.") && !file.startsWith("demo/"))
  .forEach(file => {
    const { outputText } = ts.transpileModule(read("src/" + file), { compilerOptions: options, fileName: file });
    write("build/" + file.replace(/\.jsx$/, ".js"), outputText.replace(/(from "\.[^"]*)\.jsx"/g, "$1.js\""));
  });

// The parts of the style sheet, joined.
const parts = [...read("src/styles/index.css").matchAll(/@import "(.+?)"/g)]
  .map(m => readFileSync(new URL(m[1], new URL("../src/styles/", import.meta.url)), "utf8").trim().replaceAll("../fonts/", "./fonts/"));
write("build/revers.css", parts.join("\n\n") + "\n");
// The types that the signatures share, for HinMil.
cpSync(root + "src/core/types.hm", root + "build/core/types.hm");
cpSync(root + "src/fonts", root + "build/fonts", { recursive: true });
