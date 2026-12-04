import { describe, it, expect } from "vitest";
import katex from "katex";
import "katex/contrib/mhchem";
import { chapters, content, allContent } from "@/content";
import { validateGraph } from "@/lib/engine";
import { splitMath } from "@/lib/markup";
import type { Question } from "@/lib/types";

const log10 = Math.log10;
const sqrt = Math.sqrt;
const pH = (h: number) => -log10(h);

// Every numeric answer, recomputed independently from the question data.
const expected: Record<string, number> = {
  "math.sci.d1": 2e-3 * 3e5,
  "math.sci.c1": 6e-8 / 2e-3,
  "math.sci.r1": sqrt(1.6e-9),
  "math.sci.r2": (4e-2) ** 2,
  "math.ratio.d1": (30 / 250) * 100,
  "math.ratio.c1": 18 / 3,
  "math.ratio.r1": (3 / 5) * 45,
  "math.ratio.r2": ((50 - 40) / 40) * 100,
  "math.log.d1": log10(1e-5),
  "math.log.c1": 0.3 - 3,
  "math.log.r1": 10 ** -4.3,
  "math.log.r2": 0.477 - 6,
  "math.approx.d1": sqrt(4e-6),
  "math.approx.c1": sqrt(1e-6 * 0.01),
  "math.approx.r2": (-0.01 + sqrt(0.01 ** 2 + 4 * 0.01 * 0.1)) / 2,

  "mole.mass.d1": 2 * 1 + 32 + 4 * 16,
  "mole.mass.c1": 0.2 * 10 + 0.8 * 11,
  "mole.mass.r1": 2 * 23 + 12 + 3 * 16,
  "mole.mole.d1": 36 / 18,
  "mole.mole.c1": 0.5 * 6.022e23,
  "mole.mole.r1": (3.011e23 / 6.022e23) * 32,
  "mole.mole.r2": (1.7 / 17) * 3 * 6.022e23,
  "mole.gas.d1": (2 / 2) * 22.4,
  "mole.gas.c1": 5.6 / 22.4,
  "mole.gas.r1": (0.5 * 0.0821 * 400) / 10,
  "mole.gas.r2": (11.2 / 22.4) * 32,
  "mole.formula.d1": (16 / 18) * 100,
  "mole.formula.r1": (28 / 60) * 100,
  "mole.stoich.d1": 3 * 2,
  "mole.stoich.c1": (50 / 100) * 56,
  "mole.stoich.r1": (16 / 16) * 2 * 22.4,
  "mole.stoich.r2": (12 / 12) * 44,
  "mole.limiting.c1": 2 - 2 / 2,
  "mole.limiting.r1": (15 / 20) * 100,
  "mole.limiting.r2": Math.min(10 / 2 / 2, 64 / 32 / 1) * 2 * 18,
  "mole.conc.d1": 5.85 / 58.5 / 0.5,
  "mole.conc.c1": 9 / 180 / 0.25,
  "mole.conc.r1": (46 / 46) / (46 / 46 + 36 / 18),
  "mole.dilution.d1": (2 * 50) / 500,
  "mole.dilution.c1": (0.5 * 100) / 500,
  "mole.dilution.r1": (1 * 100) / 0.25 - 100,
  "mole.dilution.r2": (0.6 * 1000) / 12,

  "eq.dynamic.r2": 2 * 0.3,
  "eq.kc.c1": 0.04 ** 2 / 0.2,
  "eq.kc.r1": 0.4 ** 2 / (0.2 ** 2 * 0.1),
  "eq.kp.d1": 2 - 4,
  "eq.kp.r1": 1 ** 2 / 0.5,
  "eq.kp.r2": 0.5 * (0.0821 * 500) ** -2,
  "eq.manip.d1": 1 / 4,
  "eq.manip.c1": sqrt(4),
  "eq.manip.r1": 10 * 0.2,
  "eq.manip.r2": 3 ** 2,
  "eq.qk.r1": 0.2 ** 2 / (0.1 ** 2 * 0.5),
  "eq.ice.d1": 4 / 5, // x/(1-x)=4
  "eq.ice.c1": 2 * (1 / 4), // 2x/(0.5-x)=2 → x=0.25
  "eq.ice.r1": 3 / 4, // x/(1-x)=3
  "eq.ice.r2": (-0.01 + sqrt(0.01 ** 2 + 4 * 0.01 * 0.1)) / 2,
  "eq.alpha.d1": 1 + 0.4,
  "eq.alpha.c1": (0.2 ** 2 * 1) / (1 - 0.2 ** 2),
  "eq.alpha.r1": (46 - 30) / 30,
  "eq.alpha.r2": (4 * 0.5 ** 2 * 1) / (1 - 0.5 ** 2),
  "eq.temp.r2": 10 * 10 ** (3000 * (1 / 300 - 1 / 400)),

  "ion.kw.d1": 1e-14 / 1e-4,
  "ion.kw.r1": 1e-14 / 4e-5,
  "ion.kw.r2": sqrt(4e-14),
  "ion.ph.d1": pH(1e-3),
  "ion.ph.c1": 14 - pH(1e-4),
  "ion.ph.r1": 10 ** -4.7,
  "ion.ph.r2": 1e-3 / 1e-5,
  "ion.strong.d1": pH(0.001),
  "ion.strong.c1": 14 - pH(2 * 0.005),
  "ion.strong.r1": pH((100 * 0.2 - 100 * 0.1) / 200),
  "ion.strong.r2": pH(1e-8 / 2 + sqrt(1e-16 / 4 + 1e-14)),
  "ion.ka.c1": sqrt(1e-6 / 0.01),
  "ion.ka.r1": -log10(1e-5),
  "ion.weak.d1": pH(sqrt(1e-6 * 0.01)),
  "ion.weak.c1": 14 - pH(sqrt(1.8e-5 * 0.1)),
  "ion.weak.r1": 0.5 * (5 - log10(0.1)),
  "ion.weak.r2": sqrt(1e-6 * 0.04),
  "ion.conj.d1": 14 - 4.75,
  "ion.conj.c1": 1e-14 / 1.8e-5,
  "ion.conj.r2": 1e-14 / 1e-4,
  "ion.common.c1": (1e-5 * 0.1 / 0.1) / 0.1,
  "ion.common.r1": (2e-5 * 0.2) / 0.1,
  "ion.buffer.d1": 4.74 + log10(1),
  "ion.buffer.c1": 5 + log10(0.01 / 0.1),
  "ion.buffer.r1": 14 - (4.74 + log10(0.2 / 0.2)),
  "ion.buffer.r2": 10 ** (6 - 5),
  "ion.hydrolysis.c1": 7 + 0.5 * (6 + log10(0.01)),
  "ion.hydrolysis.r1": 7 - 0.5 * (4.74 + log10(0.1)),
  "ion.hydrolysis.r2": 7 + 0.5 * (4.76 - 4.75),
  "ion.titration.c1": 4.2,
  "ion.titration.r2": (0.15 * 20) / 0.1,
  "ion.ksp.c1": sqrt(1e-10),
  "ion.ksp.r1": 4 * (1e-3) ** 3,
  "ion.ksp.r2": Math.cbrt(3.2e-8 / 4),
  "ion.precip.c1": 1e-10 / 1e-2,
  "ion.precip.r2": 1e-11 / (1e-3) ** 2,
};

const questions: Question[] = Object.values(allContent).flatMap((c) => [c.diagnostic, c.check, ...c.recall]);

function renderAll(text: string, where: string) {
  for (const part of splitMath(text)) {
    if (part.kind === "text") continue;
    try {
      katex.renderToString(part.value, { displayMode: part.kind === "display", throwOnError: true, strict: "ignore" });
    } catch (e) {
      throw new Error(`KaTeX failed in ${where}: ${part.value}\n${(e as Error).message}`);
    }
  }
}

describe("concept map", () => {
  it("has no unknown prerequisites, duplicate ids or cycles", () => {
    expect(validateGraph(chapters)).toEqual([]);
  });
  it("every content entry belongs to a mapped concept", () => {
    const ids = new Set(chapters.flatMap((c) => c.concepts.map((x) => x.id)));
    for (const id of Object.keys(allContent)) expect(ids.has(id), id).toBe(true);
  });
  it("every concept of a content chapter has content", () => {
    for (const chId of Object.keys(content)) {
      const ch = chapters.find((c) => c.id === chId)!;
      for (const c of ch.concepts) expect(allContent[c.id], c.id).toBeDefined();
    }
  });
});

describe("questions", () => {
  it("ids are unique and prefixed by their concept", () => {
    const seen = new Set<string>();
    for (const [cid, c] of Object.entries(allContent))
      for (const q of [c.diagnostic, c.check, ...c.recall]) {
        expect(seen.has(q.id), q.id).toBe(false);
        seen.add(q.id);
        expect(q.id.startsWith(cid + "."), q.id).toBe(true);
      }
  });
  it("every concept has at least one recall question", () => {
    for (const [id, c] of Object.entries(allContent)) expect(c.recall.length, id).toBeGreaterThan(0);
  });
  it("MCQ answers point at a real option", () => {
    for (const q of questions)
      if (q.type === "mcq") {
        expect(q.correct, q.id).toBeGreaterThanOrEqual(0);
        expect(q.correct, q.id).toBeLessThan(q.options.length);
        expect(new Set(q.options).size, q.id + " has duplicate options").toBe(q.options.length);
      }
  });
  it("every numeric answer matches an independent recomputation", () => {
    for (const q of questions)
      if (q.type === "numeric") {
        expect(expected[q.id], `no recomputation for ${q.id}`).toBeDefined();
        const e = expected[q.id];
        const err = e === 0 ? Math.abs(q.answer) : Math.abs(q.answer - e) / Math.abs(e);
        expect(err, `${q.id}: stored ${q.answer}, recomputed ${e}`).toBeLessThanOrEqual(Math.min(q.tol, 0.01) / 2 + 1e-9);
        expect(q.tol, q.id).toBeGreaterThan(0);
        expect(q.tol, q.id).toBeLessThanOrEqual(0.03);
      }
  });
  it("no recomputation entry is orphaned", () => {
    const ids = new Set(questions.map((q) => q.id));
    for (const id of Object.keys(expected)) expect(ids.has(id), id).toBe(true);
  });
});

describe("typesetting", () => {
  it("every formula in every concept renders without a KaTeX error", () => {
    for (const [id, c] of Object.entries(allContent)) {
      renderAll(c.summary, id + " summary");
      renderAll(c.idea, id + " idea");
      for (const e of c.equations) {
        katex.renderToString(e.tex, { displayMode: true, throwOnError: true, strict: "ignore" });
        renderAll(e.meaning, id + " equation meaning");
      }
      renderAll(c.example.problem, id + " example");
      for (const s of c.example.steps) {
        renderAll(s.why, id + " step");
        if (s.work) katex.renderToString(s.work, { displayMode: true, throwOnError: true, strict: "ignore" });
      }
      renderAll(c.example.answer, id + " answer");
      c.mistakes.forEach((m) => renderAll(m, id + " mistake"));
      for (const q of [c.diagnostic, c.check, ...c.recall]) {
        renderAll(q.prompt, q.id);
        renderAll(q.solution, q.id + " solution");
        if (q.type === "mcq") q.options.forEach((o) => renderAll(o, q.id + " option"));
      }
    }
  });
  it("no text has unbalanced $ signs", () => {
    for (const [id, c] of Object.entries(allContent)) {
      const texts = [c.idea, c.example.problem, c.example.answer, ...c.mistakes, ...c.example.steps.map((s) => s.why)];
      for (const t of texts) {
        const stripped = t.replace(/\$\$[\s\S]*?\$\$/g, "").replace(/\\\$/g, "");
        expect((stripped.match(/\$/g) || []).length % 2, `${id}: ${t.slice(0, 60)}`).toBe(0);
      }
    }
  });
});
