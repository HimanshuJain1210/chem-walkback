import katex from "katex";
import "katex/contrib/mhchem";
import { Fragment } from "react";
import { splitMath, splitBold, toBlocks } from "@/lib/markup";

function tex(src: string, display: boolean) {
  try {
    return katex.renderToString(src, { displayMode: display, throwOnError: false, strict: "ignore" });
  } catch {
    return src;
  }
}

export function TeX({ src, display = false }: { src: string; display?: boolean }) {
  return display ? (
    <div className="eq" dangerouslySetInnerHTML={{ __html: tex(src, true) }} />
  ) : (
    <span dangerouslySetInnerHTML={{ __html: tex(src, false) }} />
  );
}

/** Inline content: text, **bold** and $math$. */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {splitMath(text).map((p, i) =>
        p.kind === "text" ? (
          <Fragment key={i}>
            {splitBold(p.value).map((b, j) => (b.bold ? <strong key={j}>{b.value}</strong> : <Fragment key={j}>{b.value}</Fragment>))}
          </Fragment>
        ) : (
          <TeX key={i} src={p.value} display={p.kind === "display"} />
        )
      )}
    </>
  );
}

/** Block content: paragraphs, bullet lists and display equations. */
export function Rich({ text, className }: { text: string; className?: string }) {
  return (
    <div className={className ?? "rich"}>
      {toBlocks(text).map((b, i) =>
        b.kind === "p" ? (
          <p key={i}>
            <Inline text={b.text} />
          </p>
        ) : b.kind === "ul" ? (
          <ul key={i}>
            {b.items.map((it, j) => (
              <li key={j}>
                <Inline text={it} />
              </li>
            ))}
          </ul>
        ) : (
          <TeX key={i} src={b.tex} display />
        )
      )}
    </div>
  );
}
