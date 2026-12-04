import Link from "next/link";
import { chapters, content } from "@/content";

export default function ReviewIndex() {
  return (
    <main className="wrap">
      <section className="hero">
        <h1>Teacher review</h1>
        <p>Every lesson, question, answer and solution, chapter by chapter. Read through, and use “Report an error” on anything that needs fixing.</p>
      </section>
      <ul className="review-list">
        {chapters
          .filter((c) => content[c.id])
          .map((c) => (
            <li key={c.id}>
              <Link href={`/review/${c.id}`}>{c.name}</Link>
              <span className="muted"> · {c.concepts.length} concepts</span>
            </li>
          ))}
      </ul>
    </main>
  );
}
