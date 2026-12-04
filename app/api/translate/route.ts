import { NextResponse } from "next/server";
import { getContent } from "@/content";
import { mathSegments } from "@/lib/markup";
import type { ConceptContent } from "@/lib/types";

// Translates a lesson's prose into Hinglish with Groq. Formulas are never trusted to the model:
// every translated field must contain exactly the same $...$ segments as the English, or that
// field falls back to English.

const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
const cache = new Map<string, { content: ConceptContent; partial: boolean }>();

type Fields = { idea: string; problem: string; answer: string; why: string[]; meanings: string[]; mistakes: string[]; summary: string };

export async function POST(req: Request) {
  const { conceptId } = (await req.json().catch(() => ({}))) as { conceptId?: string };
  const c = conceptId ? getContent(conceptId) : undefined;
  if (!c || !conceptId) return NextResponse.json({ error: "unknown concept" }, { status: 400 });
  if (cache.has(conceptId)) return NextResponse.json(cache.get(conceptId));
  const key = process.env.GROQ_API_KEY;
  if (!key) return NextResponse.json({ error: "translation not configured" }, { status: 503 });

  const src: Fields = {
    summary: c.summary,
    idea: c.idea,
    problem: c.example.problem,
    answer: c.example.answer,
    why: c.example.steps.map((s) => s.why),
    meanings: c.equations.map((e) => e.meaning),
    mistakes: c.mistakes,
  };

  const system =
    "You translate JEE chemistry lessons from English into natural Hinglish (Hindi in Roman script, mixed with English the way Indian teachers speak in class). " +
    "Keep all chemistry terms in English. Copy every $...$ and $$...$$ segment EXACTLY, character for character, in the same order. Never add, remove or change a formula, number or unit. " +
    "Keep **bold** markers, blank lines between paragraphs and '- ' bullets. Return only JSON with the same keys and the same array lengths.";

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: JSON.stringify(src) },
        ],
      }),
    });
    if (!res.ok) return NextResponse.json({ error: "translation failed" }, { status: 502 });
    const data = await res.json();
    const out = JSON.parse(data.choices?.[0]?.message?.content ?? "{}") as Partial<Fields>;

    let partial = false;
    const keep = (en: string, hi: unknown): string => {
      if (typeof hi !== "string" || !hi.trim()) return (partial = true), en;
      const a = mathSegments(en), b = mathSegments(hi);
      if (a.length !== b.length || a.some((x, i) => x !== b[i])) return (partial = true), en;
      return hi;
    };
    const keepArr = (en: string[], hi: unknown) => en.map((e, i) => keep(e, Array.isArray(hi) ? hi[i] : undefined));

    const why = keepArr(src.why, out.why);
    const meanings = keepArr(src.meanings, out.meanings);
    const translated: ConceptContent = {
      ...c,
      summary: keep(src.summary, out.summary),
      idea: keep(src.idea, out.idea),
      equations: c.equations.map((e, i) => ({ ...e, meaning: meanings[i] })),
      example: { problem: keep(src.problem, out.problem), steps: c.example.steps.map((s, i) => ({ ...s, why: why[i] })), answer: keep(src.answer, out.answer) },
      mistakes: keepArr(src.mistakes, out.mistakes),
    };
    const result = { content: translated, partial };
    cache.set(conceptId, result);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "translation failed" }, { status: 502 });
  }
}
