import type { ChapterContent, ConceptContent } from "@/lib/types";
import { chapters } from "./graph";
import { math } from "./chapters/math";
import { mole } from "./chapters/mole";
import { eq } from "./chapters/eq";
import { ion } from "./chapters/ion";

export { chapters };

/** Chapters that have teaching content. Add a chapter here once its content is approved. */
export const content: Record<string, ChapterContent> = { math, mole, eq, ion };

const all: Record<string, ConceptContent> = Object.assign({}, ...Object.values(content));

export const hasContent = (id: string) => id in all;
export const getContent = (id: string): ConceptContent | undefined => all[id];
export const allContent = all;

export const conceptName = (id: string): string => {
  for (const ch of chapters) for (const c of ch.concepts) if (c.id === id) return c.name;
  return id;
};
