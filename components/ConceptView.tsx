import type { ConceptContent } from "@/lib/types";
import { Inline, Rich, TeX } from "./Rich";
import { diagrams } from "./diagrams";

/** A full lesson for one concept: idea, key expressions, worked example, common mistakes. */
export function ConceptView({ c, name }: { c: ConceptContent; name: string }) {
  const Diagram = c.diagram ? diagrams[c.diagram] : null;
  return (
    <article className="lesson">
      <h2>{name}</h2>
      <p className="summary">
        <Inline text={c.summary} />
      </p>

      <h3>The idea</h3>
      <Rich text={c.idea} />
      {Diagram && <Diagram />}

      <h3>Key expressions</h3>
      <div className="equations">
        {c.equations.map((e, i) => (
          <div key={i} className="equation">
            <TeX src={e.tex} display />
            <p className="meaning">
              <Inline text={e.meaning} />
            </p>
          </div>
        ))}
      </div>

      <h3>Worked example</h3>
      <div className="example">
        <p className="problem">
          <Inline text={c.example.problem} />
        </p>
        <ol className="steps">
          {c.example.steps.map((s, i) => (
            <li key={i}>
              <p className="why">
                <span className="step-n">Step {i + 1}.</span> <Inline text={s.why} />
              </p>
              {s.work && <TeX src={s.work} display />}
            </li>
          ))}
        </ol>
        <p className="final">
          <span>Answer:</span> <Inline text={c.example.answer} />
        </p>
      </div>

      <h3>Common mistakes</h3>
      <ul className="mistakes">
        {c.mistakes.map((m, i) => (
          <li key={i}>
            <Inline text={m} />
          </li>
        ))}
      </ul>
    </article>
  );
}
