"use client";
import { useEffect, useRef, useState } from "react";
import type { Question } from "@/lib/types";
import { numericCorrect, parseNumber } from "@/lib/numeric";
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
      {q.type === "numeric" && !result && <NumberPreview value={value} />}
      {q.type === "numeric" && !result && <HowToType />}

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

/** Live read-back of what the app understood, so typing slips are caught before Check. */
function NumberPreview({ value }: { value: string }) {
  if (!value.trim()) return null;
  const n = parseNumber(value);
  if (n === null || !Number.isFinite(n))
    return (
      <p className="preview warn" aria-live="polite">
        Can't read this as a number yet. Try a form like <code>1.8e-5</code> or <code>1.8 x 10^-5</code>.
      </p>
    );
  return (
    <p className="preview" aria-live="polite">
      Reading this as <Inline text={formatNum(n, true)} />
    </p>
  );
}

function HowToType() {
  return (
    <details className="howto">
      <summary>How to type numbers and powers of ten</summary>
      <table>
        <thead>
          <tr>
            <th>To write</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><Inline text={"$6.022 \\times 10^{23}$"} /></td>
            <td><code>6.022e23</code> or <code>6.022 x 10^23</code></td>
          </tr>
          <tr>
            <td><Inline text={"$1.8 \\times 10^{-5}$"} /></td>
            <td><code>1.8e-5</code> or <code>1.8 x 10^-5</code></td>
          </tr>
          <tr>
            <td><Inline text={"$10^{-7}$"} /></td>
            <td><code>1e-7</code> or <code>10^-7</code></td>
          </tr>
          <tr>
            <td><Inline text={"$12^{5}$"} /></td>
            <td><code>12^5</code> (any number to any power)</td>
          </tr>
          <tr>
            <td>A decimal or negative</td>
            <td><code>2.87</code> · <code>0.05</code> · <code>-2</code></td>
          </tr>
        </tbody>
      </table>
      <p>
        On a phone, <code>e</code> is quickest: it means “× 10 to the power”. No spaces needed, and you can leave out units. Also fine: <code>*</code> or <code>×</code>{" "}
        instead of <code>x</code>, and brackets like <code>10^(-5)</code>.
      </p>
    </details>
  );
}

function formatNum(n: number, exact = false) {
  if (exact) {
    const a = Math.abs(n);
    if (n === 0 || (a >= 1e-3 && a < 1e5)) return String(Number(n.toPrecision(10)));
    const [m, e] = n.toExponential().split("e");
    return `$${Number(Number(m).toPrecision(10))} \\times 10^{${Number(e)}}$`;
  }
  if (n === 0) return "0";
  const a = Math.abs(n);
  if (a >= 1e-3 && a < 1e5) return String(Number(n.toPrecision(4)));
  const [m, e] = n.toExponential(3).split("e");
  return `$${Number(m)} \\times 10^{${Number(e)}}$`;
}
