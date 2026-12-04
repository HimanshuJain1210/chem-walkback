import { describe, it, expect } from "vitest";
import { chapters, hasContent } from "@/content";
import { buildGraph, startWalk, nextToCheck, recordCheck, rebuildOrder, breakPoints, ancestors } from "@/lib/engine";
import { parseNumber, numericCorrect } from "@/lib/numeric";

const g = buildGraph(chapters);

describe("walk-back engine", () => {
  it("a correct first answer ends the walk with no gaps", () => {
    let s = startWalk("ion.buffer");
    s = recordCheck(g, s, nextToCheck(s)!, true, hasContent);
    expect(nextToCheck(s)).toBeNull();
    expect(rebuildOrder(g, s, hasContent)).toEqual([]);
  });

  it("walks back to the break and rebuilds foundations first", () => {
    // Student is stuck on ion.ph. Only logarithms are actually broken.
    const truth: Record<string, boolean> = { "ion.ph": false, "ion.kw": true, "math.log": false, "mole.conc": true, "math.sci": true };
    let s = startWalk("ion.ph");
    let id: string | null;
    let guard = 0;
    while ((id = nextToCheck(s)) && guard++ < 50) s = recordCheck(g, s, id, truth[id] ?? true, hasContent);
    expect(s.states["ion.ph"]).toBe("gap");
    expect(s.states["math.log"]).toBe("gap");
    expect(s.states["math.sci"]).toBe("solid");
    expect(breakPoints(g, s, hasContent)).toEqual(["math.log"]);
    expect(rebuildOrder(g, s, hasContent)).toEqual(["math.log", "ion.ph"]);
  });

  it("never checks a concept twice and only visits ancestors of the target", () => {
    let s = startWalk("ion.titration");
    let id: string | null;
    while ((id = nextToCheck(s))) s = recordCheck(g, s, id, false, hasContent);
    expect(new Set(s.checked).size).toBe(s.checked.length);
    const anc = new Set(ancestors(g, "ion.titration", hasContent));
    for (const c of s.checked) expect(anc.has(c)).toBe(true);
    // with everything wrong, the rebuild order respects every prerequisite
    const order = rebuildOrder(g, s, hasContent);
    const pos = new Map(order.map((x, i) => [x, i]));
    for (const c of order) for (const p of g.byId.get(c)!.prereqs) if (pos.has(p)) expect(pos.get(p)!).toBeLessThan(pos.get(c)!);
    expect(order.at(-1)).toBe("ion.titration");
  });
});

describe("numeric answers", () => {
  it.each([
    ["2.87", 2.87], ["pH = 2.87", 2.87], ["1.34e-3", 1.34e-3], ["1.34 x 10^-3", 1.34e-3], ["1.34×10⁻³", 1.34e-3],
    ["1.34*10^(-3)", 1.34e-3], ["10^-5", 1e-5], ["10⁻⁵", 1e-5], ["0.5 M", 0.5], ["-2", -2], ["−2.7", -2.7], ["6.022 × 10²³", 6.022e23], [".25", 0.25],
    ["12^5", 248832], ["2^(-1)", 0.5], ["2 x 3^2", 18], ["10^(-5)", 1e-5], ["1.34 × 10^ -3", 1.34e-3], ["4^0.5", 2], ["12⁵", 248832],
  ])("parses %s", (input, value) => {
    const v = parseNumber(input as string)!;
    expect(Math.abs(v - (value as number)) / Math.abs(value as number)).toBeLessThan(1e-12);
  });
  it("rejects non-numbers", () => {
    expect(parseNumber("pata nahi")).toBeNull();
    expect(parseNumber("(-8)^0.5")).toBeNull();
    expect(numericCorrect("", 1, 0.01)).toBe(false);
  });
  it("applies relative tolerance", () => {
    expect(numericCorrect("2.86", 2.87, 0.005)).toBe(true);
    expect(numericCorrect("2.70", 2.87, 0.005)).toBe(false);
  });
});

import { titrationPH } from "@/lib/titration";
describe("titration diagram data", () => {
  it("half-equivalence pH ≈ pKa and equivalence pH ≈ 8.72", () => {
    expect(titrationPH(25)).toBeCloseTo(4.74, 1);
    expect(titrationPH(50)).toBeCloseTo(8.72, 1);
    expect(titrationPH(100)).toBeGreaterThan(12);
  });
});
