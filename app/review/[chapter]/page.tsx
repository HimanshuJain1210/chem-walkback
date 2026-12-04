import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, content, conceptName } from "@/content";
import { ConceptView } from "@/components/ConceptView";
import { Inline, Rich } from "@/components/Rich";
import { ReportError } from "@/components/ReportError";
import type { Question } from "@/lib/types";

export function generateStaticParams() {
  return Object.keys(content).map((chapter) => ({ chapter }));
}

function Q({ q, label }: { q: Question; label: string }) {
  return (
    <div className="review-q">
      <p className="eyebrow">
        {label} · {q.type} · {q.id}
      </p>
      <p>
        <Inline text={q.prompt} />
      </p>
      {q.type === "mcq" && (
        <ol type="A">
          {q.options.map((o, i) => (
            <li key={i} className={i === q.correct ? "correct" : ""}>
              <Inline text={o} /> {i === q.correct && <strong> ✓</strong>}
            </li>
          ))}
        </ol>
      )}
      {q.type === "numeric" && (
        <p>
          <strong>Answer:</strong> {q.answer} {q.unit} <span className="muted">(accepted within ±{(q.tol * 100).toFixed(1)}%)</span>
        </p>
      )}
      <Rich text={q.solution} className="rich small" />
    </div>
  );
}

export default async function ReviewChapter({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter } = await params;
  const ch = chapters.find((c) => c.id === chapter);
  const cc = content[chapter];
  if (!ch || !cc) notFound();
  return (
    <main className="wrap narrow">
      <p className="crumb">
        <Link href="/review">Teacher review</Link> / {ch.name}
      </p>
      <h1>{ch.name}</h1>
      {ch.concepts.map((node) => {
        const c = cc[node.id];
        return (
          <section key={node.id} className="card review" id={node.id}>
            <p className="eyebrow">
              {node.id} · needs: {node.prereqs.length ? node.prereqs.map(conceptName).join(", ") : "nothing"}
            </p>
            <ConceptView c={c} name={node.name} />
            <h3>Questions</h3>
            <Q q={c.diagnostic} label="Walk-back check" />
            <Q q={c.check} label="After rebuild" />
            {c.recall.map((q, i) => (
              <Q key={q.id} q={q} label={`Recall ${i + 1}`} />
            ))}
            <ReportError conceptId={node.id} />
          </section>
        );
      })}
    </main>
  );
}
