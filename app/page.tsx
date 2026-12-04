import Link from "next/link";
import { chapters, content } from "@/content";

const BRANCH: Record<string, string> = {
  maths: "Maths toolkit",
  physical: "Physical chemistry",
  inorganic: "Inorganic chemistry",
  organic: "Organic chemistry",
};

export default function Home() {
  const live = chapters.filter((c) => content[c.id] && c.branch !== "maths");
  const total = chapters.filter((c) => c.branch !== "maths").length;
  return (
    <main className="wrap">
      <section className="hero">
        <h1>Stuck on a topic? Let's find where it actually broke.</h1>
        <p>
          Pick the topic that isn't making sense. We'll check one concept at a time, step back until we find solid ground, rebuild from there, and finish
          with recall.
        </p>
      </section>

      <section className="live">
        <h2>Pick your topic</h2>
        <div className="chapters">
          {live.map((ch) => (
            <div key={ch.id} className="chapter">
              <h3>{ch.name}</h3>
              <ul className="topics">
                {ch.concepts.map((c) => (
                  <li key={c.id}>
                    <Link href={`/learn?topic=${encodeURIComponent(c.id)}`}>{c.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="soon">
        <h2>
          Full syllabus map <span className="muted">· {live.length} of {total} chapters live</span>
        </h2>
        {(["physical", "inorganic", "organic"] as const).map((b) => (
          <div key={b} className="branch">
            <h3>{BRANCH[b]}</h3>
            <ul className="pills">
              {chapters
                .filter((c) => c.branch === b)
                .map((c) => (
                  <li key={c.id} className={content[c.id] ? "pill live" : "pill"}>
                    {c.name}
                    <span>{content[c.id] ? "live" : `${c.concepts.length} concepts · coming soon`}</span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
