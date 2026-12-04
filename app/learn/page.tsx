import Link from "next/link";
import { hasContent, conceptName } from "@/content";
import { Session } from "@/components/Session";

export default async function Learn({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  if (!topic || !hasContent(topic)) {
    return (
      <main className="wrap">
        <section className="card">
          <h2>That topic isn't available yet.</h2>
          <p>
            <Link href="/">Pick a topic</Link> from the live chapters.
          </p>
        </section>
      </main>
    );
  }
  return (
    <main className="wrap">
      <p className="crumb">
        <Link href="/">Topics</Link> / {conceptName(topic)}
      </p>
      <Session key={topic} target={topic} />
    </main>
  );
}
