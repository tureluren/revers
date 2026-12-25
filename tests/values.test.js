import { describe, expect, it } from "vitest";
import { extent, nearestIndex, niceDomain, ticksOf, timeTicks } from "../src/charts/scale.js";
import { shortName } from "../src/sport/Pitch.jsx";
import { formationLines, formationPlaces, formatNumber, nextSort, sortRows } from "../src/index.js";

describe("formation", () => {
  it("reads the lines", () => {
    expect(formationLines("4-2-3-1")).toEqual([4, 2, 3, 1]);
    expect(formationLines("unknown")).toEqual([]);
  });
  it("starts with the goalkeeper and goes forward", () => {
    const places = formationPlaces("4-4-2");
    expect(places).toHaveLength(11);
    expect(places[0]).toEqual({ x: 8, y: 50 });
    const depths = places.map(p => p.x);
    expect(depths).toEqual([...depths].sort((a, b) => a - b));
  });
  it("gives everybody a place when the formation does not fit", () => {
    expect(formationPlaces("4-4-2", 10)).toHaveLength(10);
    expect(formationPlaces(undefined, 11)).toHaveLength(11);
    expect(formationPlaces("4-3-3", 0)).toEqual([]);
    expect(formationPlaces("4-3-3", 1)).toHaveLength(1);
  });
  it("puts no two players in the same place", () => {
    for (const f of ["4-3-3", "3-5-2", "4-2-3-1", "5-4-1", "4-1-2-1-2"]) {
      expect(new Set(formationPlaces(f).map(p => `${p.x},${p.y}`)).size).toBe(11);
    }
  });
});

describe("names on the field", () => {
  it("become as much of the last name as fits", () => {
    expect(shortName("Jan Peeters", 14)).toBe("Jan Peeters");
    expect(shortName("Noah Verhoeven", 10)).toBe("Verhoeven");
    expect(shortName("Arda Okan Kurtulan", 10)).toBe("Kurtulan");
    expect(shortName("Jan Vandenbroucke", 10)).toBe("Vandenbro…");
    expect(shortName("Ronaldinhozinho", 10)).toBe("Ronaldinh…");
  });
});

describe("numbers", () => {
  it("writes them in the language", () => {
    expect(formatNumber(4182.7, "nl-BE", { digits: 1 })).toBe("4.182,7");
    expect(formatNumber(0.544, "en", { percent: true })).toBe("54%");
  });
  it("has a real minus, no signed zero, and a dash for nothing", () => {
    expect(formatNumber(-2, "en")).toBe("−2");
    expect(formatNumber(2, "en", { signed: true })).toBe("+2");
    expect(formatNumber(-0.001, "en", { digits: 1, signed: true })).toBe("0.0");
    expect(formatNumber(null, "en")).toBe("–");
    expect(formatNumber(NaN, "en")).toBe("–");
  });
});

describe("scales", () => {
  it("has round ticks inside the domain", () => {
    expect(ticksOf([0, 1], 5)).toEqual([0, 0.2, 0.4, 0.6, 0.8, 1]);
    expect(ticksOf([1487, 1523], 4)).toEqual([1490, 1500, 1510, 1520]);
  });
  it("copes with no values and one value", () => {
    expect(extent([null, undefined, NaN])).toEqual([0, 1]);
    expect(niceDomain([5, 5], 4)).toEqual([4.5, 5.5]);
    expect(niceDomain([0, 0], 4)).toEqual([0, 1]);
  });
  it("puts time ticks at midnight, over the change of the clock too", () => {
    const ticks = timeTicks([new Date(2026, 2, 26).getTime(), new Date(2026, 3, 1).getTime()], 8);
    expect(ticks).toHaveLength(7);
    expect(ticks.every(t => new Date(t).getHours() === 0)).toBe(true);
  });
  it("finds the nearest point", () => {
    expect(nearestIndex([0, 10, 20], 14)).toBe(1);
    expect(nearestIndex([0, 10, 20], 99)).toBe(2);
    expect(nearestIndex([7], 0)).toBe(0);
  });
});

describe("sorting", () => {
  const columns = [{ key: "n", label: "N", sortValue: r => r.n, render: () => null }];
  const rows = [{ n: 2 }, { n: null }, { n: 10 }, { n: 1 }];
  it("keeps missing values at the end in both directions", () => {
    expect(sortRows(rows, columns, { key: "n", descending: false }, "en").map(r => r.n)).toEqual([1, 2, 10, null]);
    expect(sortRows(rows, columns, { key: "n", descending: true }, "en").map(r => r.n)).toEqual([10, 2, 1, null]);
  });
  it("goes up, down, off", () => {
    const up = nextSort(null, "n");
    const down = nextSort(up, "n");
    expect(up).toEqual({ key: "n", descending: false });
    expect(down).toEqual({ key: "n", descending: true });
    expect(nextSort(down, "n")).toBeNull();
  });
});
