"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { chapters, getContent, hasContent, conceptName } from "@/content";
import type { ConceptContent, ConceptState } from "@/lib/types";
import {
  ancestors, breakPoints, buildGraph, depthOf, nextToCheck, rebuildOrder, recordCheck, setState, startWalk, type WalkState,
} from "@/lib/engine";
import { QuestionCard } from "./QuestionCard";
import { ConceptView } from "./ConceptView";
import { ReportError } from "./ReportError";

const graph = buildGraph(chapters);

type Phase =
  | { kind: "walk" }
  | { kind: "diagnosis" }
  | { kind: "teach"; i: number }
  | { kind: "teachCheck"; i: number; attempt: 1 | 2 }
  | { kind: "recall"; i: number; correct: number }
  | { kind: "report"; recallScore: number; recallTotal: number };

const LABEL: Record<ConceptState, string> = { untested: "", solid: "solid", gap: "gap", rebuilt: "rebuilt", shaky: "still shaky" };

export function Session({ target }: { target: string }) {
  const [walk, setWalk] = useState<WalkState>(() => startWalk(target));
  const [phase, setPhase] = useState<Phase>({ kind: "walk" });
  const [order, setOrder] = useState<string[]>([]);
  const [hinglish, setHinglish] = useState(false);
  const [translated, setTranslated] = useState<Record<string, ConceptContent>>({});
  const [translating, setTranslating] = useState(false);
  const [note, setNote] = useState("");

  const ladder = useMemo(() => {
    const memo = new Map<string, number>();
    return ancestors(graph, target, hasContent).sort((a, b) => depthOf(graph, b, hasContent, memo) - depthOf(graph, a, hasContent, memo) || a.localeCompare(b));
  }, [target]);

  const current =
    phase.kind === "walk" ? nextToCheck(walk) : phase.kind === "teach" || phase.kind === "teachCheck" ? order[phase.i] : phase.kind === "recall" ? target : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [phase, current]);

  // Finish the walk-back once nothing is left to check.
  useEffect(() => {
    if (phase.kind === "walk" && nextToCheck(walk) === null) setPhase({ kind: "diagnosis" });
  }, [phase, walk]);

  // Fetch a Hinglish version of a lesson on demand. Formulas are checked server-side and never change.
  useEffect(() => {
    if (!hinglish || phase.kind !== "teach") return;
    const id = order[phase.i];
    if (translated[id]) return;
    let cancelled = false;
    setTranslating(true);
    setNote("");
    fetch("/api/translate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ conceptId: id }) })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { content: ConceptContent; partial?: boolean }) => {
        if (cancelled) return;
        setTranslated((t) => ({ ...t, [id]: data.content }));
        if (data.partial) setNote("Some parts are shown in English, because the Hinglish version didn't keep every formula exactly.");
      })
      .catch(() => !cancelled && setNote("Hinglish isn't available right now, so this lesson is shown in English."))
      .finally(() => !cancelled && setTranslating(false));
    return () => {
      cancelled = true;
    };
  }, [hinglish, phase, order, translated]);

  const c = current ? getContent(current) : undefined;

  function afterRebuild(i: number) {
    if (i + 1 < order.length) setPhase({ kind: "teach", i: i + 1 });
    else setPhase({ kind: "recall", i: 0, correct: 0 });
  }

  const recallQs = getContent(target)?.recall ?? [];
  const breaks = breakPoints(graph, walk, hasContent);

  return (
    <div className="session">
      <aside className="ladder" aria-label="Concept ladder">
        <div className="ladder-head">
          <h2>Concept ladder</h2>
          <label className="toggle">
            <input type="checkbox" checked={hinglish} onChange={(e) => setHinglish(e.target.checked)} /> Hinglish
          </label>
        </div>
        <ol className="rungs">
          {ladder.map((id) => {
            const st = walk.states[id] ?? "untested";
            return (
              <li key={id} className={`rung ${st}${id === current ? " now" : ""}${id === target ? " target" : ""}`}>
                <span className="dot" aria-hidden />
                <span className="nm">{conceptName(id)}</span>
                {LABEL[st] && <span className="st">{LABEL[st]}</span>}
              </li>
            );
          })}
        </ol>
        <div className="legend">
          <span style={{ ["--c" as string]: "var(--idle)" }}>not checked</span>
          <span style={{ ["--c" as string]: "var(--solid)" }}>solid</span>
          <span style={{ ["--c" as string]: "var(--gap)" }}>gap</span>
          <span style={{ ["--c" as string]: "var(--rebuilt)" }}>rebuilt</span>
          <span style={{ ["--c" as string]: "var(--shaky)" }}>still shaky</span>
        </div>
      </aside>

      <main className="stage">
        {phase.kind === "walk" && current && c && (
          <QuestionCard
            key={c.diagnostic.id}
            q={c.diagnostic}
            conceptId={current}
            eyebrow="Step 1 of 4 · Finding where it broke"
            title={`Checking: ${conceptName(current)}`}
            hinglish={hinglish}
            onDone={(ok) => setWalk((w) => recordCheck(graph, w, current, ok, hasContent))}
          />
        )}

        {phase.kind === "diagnosis" && (
          <section className="card">
            {order.length === 0 && Object.values(walk.states).every((s) => s === "solid") ? (
              <>
                <p className="eyebrow">Good news</p>
                <h2>You're on solid ground with {conceptName(target)}.</h2>
                <p>No walk-back needed. Let's lock it in with recall.</p>
                <div className="row">
                  <button className="btn primary" onClick={() => setPhase({ kind: "recall", i: 0, correct: 0 })}>Start recall</button>
                </div>
              </>
            ) : (
              <>
                <p className="eyebrow">Step 2 of 4 · What we found</p>
                <h2>It broke at {breaks.map(conceptName).join(" and ")}.</h2>
                <p>
                  That's why {conceptName(target)} didn't click. It isn't about effort: one earlier piece was missing. We'll rebuild these, from the bottom up:
                </p>
                <ol className="plan">
                  {rebuildOrder(graph, walk, hasContent).map((id) => (
                    <li key={id}>{conceptName(id)}</li>
                  ))}
                </ol>
                <div className="row">
                  <button
                    className="btn primary"
                    onClick={() => {
                      setOrder(rebuildOrder(graph, walk, hasContent));
                      setPhase({ kind: "teach", i: 0 });
                    }}
                  >
                    Start rebuilding
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        {phase.kind === "teach" && current && c && (
          <section className="card">
            <p className="eyebrow">
              Step 3 of 4 · Rebuilding {phase.i + 1} of {order.length}
            </p>
            {translating && <p className="muted">Preparing the Hinglish version…</p>}
            {note && <p className="muted">{note}</p>}
            <ConceptView c={hinglish && translated[current] ? translated[current] : c} name={conceptName(current)} />
            <div className="row">
              <button className="btn primary" onClick={() => setPhase({ kind: "teachCheck", i: phase.i, attempt: 1 })}>
                Got it, check me
              </button>
              <ReportError conceptId={current} />
            </div>
          </section>
        )}

        {phase.kind === "teachCheck" && current && c && (
          <QuestionCard
            key={`${current}-${phase.attempt}`}
            q={phase.attempt === 1 ? c.check : c.recall[0]}
            conceptId={current}
            eyebrow={`Step 3 of 4 · Quick check${phase.attempt === 2 ? ", one more try" : ""}`}
            title={conceptName(current)}
            hinglish={hinglish}
            onDone={(ok) => {
              if (ok) {
                setWalk((w) => setState(w, current, "rebuilt"));
                afterRebuild(phase.i);
              } else if (phase.attempt === 1) {
                setPhase({ kind: "teachCheck", i: phase.i, attempt: 2 });
              } else {
                setWalk((w) => setState(w, current, "shaky"));
                afterRebuild(phase.i);
              }
            }}
          />
        )}

        {phase.kind === "recall" && recallQs[phase.i] && (
          <QuestionCard
            key={recallQs[phase.i].id}
            q={recallQs[phase.i]}
            conceptId={target}
            eyebrow={`Step 4 of 4 · Recall ${phase.i + 1} of ${recallQs.length}`}
            title={`Now pull out ${conceptName(target)} from memory`}
            hinglish={hinglish}
            onDone={(ok) => {
              const correct = phase.correct + (ok ? 1 : 0);
              if (phase.i + 1 < recallQs.length) setPhase({ kind: "recall", i: phase.i + 1, correct });
              else setPhase({ kind: "report", recallScore: correct, recallTotal: recallQs.length });
            }}
          />
        )}

        {phase.kind === "report" && <Report walk={walk} target={target} breaks={breaks} score={phase.recallScore} total={phase.recallTotal} />}
      </main>
    </div>
  );
}

function Report({ walk, target, breaks, score, total }: { walk: WalkState; target: string; breaks: string[]; score: number; total: number }) {
  const [copied, setCopied] = useState(false);
  const by = (s: ConceptState) => Object.keys(walk.states).filter((k) => walk.states[k] === s).map(conceptName);
  const rebuilt = by("rebuilt");
  const shaky = by("shaky");
  const text = [
    `Walk-back report: ${conceptName(target)}`,
    `Date: ${new Date().toLocaleDateString("en-IN")}`,
    `Broke at: ${breaks.length ? breaks.map(conceptName).join(", ") : "no break found"}`,
    `Rebuilt: ${rebuilt.join(", ") || "none"}`,
    `Still shaky: ${shaky.join(", ") || "none"}`,
    `Solid: ${by("solid").join(", ") || "none"}`,
    `Recall: ${score}/${total}`,
  ].join("\n");
  return (
    <section className="card">
      <p className="eyebrow">Done</p>
      <h2>
        Recall: {score} of {total} on {conceptName(target)}
      </h2>
      <p>
        {rebuilt.length + shaky.length
          ? `You rebuilt ${rebuilt.length + shaky.length} concept${rebuilt.length + shaky.length > 1 ? "s" : ""} today. That's real progress, even if it doesn't show on a test yet.`
          : "You were already on solid ground. Keep it fresh with recall every few days."}
      </p>
      {shaky.length > 0 && <p className="muted">Still shaky: {shaky.join(", ")}. Try these again tomorrow, or ask your teacher.</p>}
      <p className="label">Report for your teacher</p>
      <pre className="report">{text}</pre>
      <div className="row">
        <button
          className="btn primary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? "Copied" : "Copy report"}
        </button>
        <Link className="btn" href="/">Pick another topic</Link>
      </div>
    </section>
  );
}
