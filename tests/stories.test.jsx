import { execFileSync } from "node:child_process";
import { describe, expect, it, vi } from "vitest";
import * as revers from "../src/index.js";
import { show } from "./helpers.jsx";

// modules :: Object String Any
const modules = import.meta.glob("../src/**/*.stories.jsx", { eager: true });

// An example that breaks would also break the website and Storybook.
describe("examples", () => {
  for (const [path, module] of Object.entries(modules)) {
    const { component: Component } = module.default;
    for (const [name, value] of Object.entries(module)) {
      if (name === "default") continue;
      it(`${path.replace(/.*\/(.*)\.stories\.jsx/, "$1")}: ${name}`, () => {
        const errors = vi.spyOn(console, "error").mockImplementation(() => undefined);
        const story = value;
        const { container } = show(<>{story.render ? story.render() : <Component {...story.args} />}</>);
        expect(container.textContent !== "" || container.querySelector("svg, input, [role]")).toBeTruthy();
        expect(errors.mock.calls).toEqual([]);
        errors.mockRestore();
      });
    }
  }
});

describe("signatures", () => {
  it("index.d.ts belongs to the signatures", () => {
    expect(() => execFileSync("node", ["scripts/api.mjs", "--check"], { stdio: "pipe" })).not.toThrow();
  }, 30000);
  it("has a line for every export", async () => {
    const { readFileSync } = await import("node:fs");
    const types = readFileSync("index.d.ts", "utf8");
    const missing = Object.keys(revers).filter(name => !new RegExp(`^export declare const ${name}:`, "m").test(types));
    expect(missing).toEqual([]);
  });
});
