import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";

const files = readdirSync("src", { recursive: true }).map(String).filter(f => f.endsWith(".css"));
const rules = files.flatMap(f => readFileSync("src/" + f, "utf8").split("\n").map(line => ({ f, line })));

describe("the scale of the styles", () => {
  test("the space between things is one of six", () => {
    const wrong = rules.flatMap(({ f, line }) => Array.from(line.matchAll(/(?<![\w-])gap: ((?:\d+px ?)+)/g))
      .flatMap(m => (m[1] ?? "").trim().split(" "))
      .filter(g => !["4px", "8px", "12px", "16px", "24px", "32px"].includes(g)).map(g => `${f} ${g}`));
    expect(wrong).toEqual([]);
  });

  test("the size of words comes from the tokens", () => {
    // The numbers around a dartboard grow with the drawing.
    const wrong = rules.filter(({ line }) => /font-size: \d+px/.test(line) && !line.includes(".rv-dartboard text")).map(({ f, line }) => `${f} ${line.trim()}`);
    expect(wrong).toEqual([]);
  });
});
