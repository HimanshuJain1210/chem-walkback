// Tiny, predictable markup used by all content: paragraphs, "- " bullets, **bold**,
// inline math $...$ and display math $$...$$.

export type Part = { kind: "text" | "inline" | "display"; value: string };

export function splitMath(src: string): Part[] {
  const out: Part[] = [];
  let i = 0;
  let buf = "";
  const flush = () => {
    if (buf) out.push({ kind: "text", value: buf });
    buf = "";
  };
  while (i < src.length) {
    if (src.startsWith("$$", i)) {
      const end = src.indexOf("$$", i + 2);
      if (end === -1) {
        buf += src.slice(i);
        break;
      }
      flush();
      out.push({ kind: "display", value: src.slice(i + 2, end).trim() });
      i = end + 2;
    } else if (src[i] === "$") {
      const end = src.indexOf("$", i + 1);
      if (end === -1) {
        buf += src.slice(i);
        break;
      }
      flush();
      out.push({ kind: "inline", value: src.slice(i + 1, end) });
      i = end + 1;
    } else {
      buf += src[i++];
    }
  }
  flush();
  return out;
}

export type Block = { kind: "p"; text: string } | { kind: "ul"; items: string[] } | { kind: "display"; tex: string };

export function toBlocks(src: string): Block[] {
  const blocks: Block[] = [];
  const paras = src.replace(/\r/g, "").split(/\n\s*\n/);
  for (const para of paras) {
    const lines = para.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    if (lines.every((l) => /^[-•]\s+/.test(l))) {
      blocks.push({ kind: "ul", items: lines.map((l) => l.replace(/^[-•]\s+/, "")) });
      continue;
    }
    const joined = lines.join(" ");
    const m = joined.match(/^\$\$([\s\S]*)\$\$$/);
    if (m) blocks.push({ kind: "display", tex: m[1].trim() });
    else blocks.push({ kind: "p", text: joined });
  }
  return blocks;
}

/** Splits text into plain and **bold** runs. */
export function splitBold(text: string): { bold: boolean; value: string }[] {
  const out: { bold: boolean; value: string }[] = [];
  const re = /\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ bold: false, value: text.slice(last, m.index) });
    out.push({ bold: true, value: m[1] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ bold: false, value: text.slice(last) });
  return out;
}

/** Math segments in order, used to check that a translation kept every formula intact. */
export const mathSegments = (s: string) => splitMath(s).filter((p) => p.kind !== "text").map((p) => p.value);
