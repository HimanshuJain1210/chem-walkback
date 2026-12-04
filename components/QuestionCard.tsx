"use client";
import { useEffect, useRef, useState } from "react";
import type { Question } from "@/lib/types";
import { numericCorrect } from "@/lib/numeric";
import { Inline, Rich } from "./Rich";
import { ReportError } from "./ReportError";

type Props = {
  q: Question;
  conceptId: string;
  eyebrow: string;
  title: string;
  hinglish: boolean;
  onDone: (correct: boolean) => void;
};

export function QuestionCard({ q, conceptId, eyebrow, title, hinglish, onDone }: Props) {
  const [value, setValue] = useState("");
  const [choice, setChoice] = useState<number | null>(null);
  const [result, setResult] = useState<null | { correct: boolean; skipped: boolean }>(null);
  const [error, setError] = useState("");
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setValue("");
    setChoice(null);
    setResult(null);
    setError("");
  }, [q.id]);
  useEffect(() => {
    if (result) nextRef.current?.focus();
  }, [result]);

  function check() {
    if (q.type === "numeric") {
      if (!value.trim()) return setError("Type an answer, or tap \"I don't know\".");
      if (!/\d/.test(value)) return setError("Please enter a number, for example 2.87 or 1.3e-5.");
      setResult({ correct: numericCorrect(value, q.answer, q.tol), skipped: false });
    } else if (q.type === "mcq") {
      if (choice === null) return setError("Pick an option, or tap \"I don't know\".");
      setResult({ correct: choice === q.correct, skipped: false });
    }
  }

  const answerText =
    q.type === "numeric" ? `${formatNum(q.answer)}${q.unit ? " " + q.unit : ""}` : q.type === "mcq" ? q.options[q.correct] : q.answer;

  return (
    <section className="card" aria-live="polite">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <div className="q">
        <Inline text={q.prompt} />
      </div>

      {q.type === "numeric" && (
        <div className="answer-row">
          <input
            inputMode="decimal"
            autoComplete="off"
            aria-label="Your answer"
            placeholder="Your answer, e.g. 2.87 or 1.3e-5"
            value={value}
            disabled={!!result}
            onChange={(e) => {
              setValue(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && !result && check()}
          />
          {q.unit && <span className="unit">{q.unit}</span>}
        </div>
      )}

      {q.type === "mcq" && (
        <div className="options" role="radiogroup">
          {q.options.map((o, i) => {
            const state = result ? (i === q.correct ? "right" : i === choice ? "wrong" : "") : choice === i ? "picked" : "";
            return (
              <button
                key={i}
                role="radio"
                aria-checked={choice === i}
                className={`option ${state}`}
                disabled={!!result}
                onClick={() => {
                  setChoice(i);
                  setError("");
                }}
              >
                <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                <Inline text={o} />
              </button>
            );
          })}
        </div>
      )}

      {error && <p className="error">{error}</p>}

      {!result ? (
        <div className="row">
          <button className="btn primary" onClick={check}>Check</button>
          <button className="btn" onClick={() => setResult({ correct: false, skipped: true })}>
            {hinglish ? "Pata nahi" : "I don't know"}
          </button>
        </div>
      ) : (
        <>
          <div className={`feedback ${result.correct ? "good" : "bad"}`}>
            <p className="verdict">
              {result.correct
                ? hinglish ? "Sahi! Ye concept pakka hai." : "Correct. This one is solid."
                : result.skipped
                  ? hinglish ? "Koi baat nahi, isi liye toh hum yahan hain." : "That's fine. Finding gaps is exactly why we're here."
                  : hinglish ? "Abhi nahi hua. Koi baat nahi." : "Not quite. That's useful to know."}
            </p>
            <p className="answer-line">
              Answer: <Inline text={answerText} />
            </p>
            <Rich text={q.solution} className="rich small" />
          </div>
          <div className="row">
            <button ref={nextRef} className="btn primary" onClick={() => onDone(result.correct)}>Next</button>
            <ReportError conceptId={conceptId} questionId={q.id} />
          </div>
        </>
      )}
    </section>
  );
}

function formatNum(n: number) {
  if (n === 0) return "0";
  const a = Math.abs(n);
  if (a >= 1e-3 && a < 1e5) return String(Number(n.toPrecision(4)));
  const [m, e] = n.toExponential(3).split("e");
  return `$${Number(m)} \\times 10^{${Number(e)}}$`;
}
