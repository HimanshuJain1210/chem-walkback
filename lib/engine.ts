import type { ChapterNode, ConceptNode, ConceptState } from "./types";

export interface Graph {
  byId: Map<string, ConceptNode & { chapter: string }>;
}

export function buildGraph(chapters: ChapterNode[]): Graph {
  const byId = new Map<string, ConceptNode & { chapter: string }>();
  for (const ch of chapters) for (const c of ch.concepts) byId.set(c.id, { ...c, chapter: ch.id });
  return { byId };
}

/** All concepts the target depends on (including itself), limited to concepts that have content. */
export function ancestors(g: Graph, id: string, has: (id: string) => boolean): string[] {
  const seen = new Set<string>();
  const go = (k: string) => {
    if (seen.has(k) || !has(k)) return;
    seen.add(k);
    for (const p of g.byId.get(k)?.prereqs ?? []) go(p);
  };
  go(id);
  return [...seen];
}

/** Depth from the foundations: 0 = no prerequisites with content. */
export function depthOf(g: Graph, id: string, has: (id: string) => boolean, memo = new Map<string, number>()): number {
  if (memo.has(id)) return memo.get(id)!;
  const ps = (g.byId.get(id)?.prereqs ?? []).filter(has);
  const d = ps.length ? 1 + Math.max(...ps.map((p) => depthOf(g, p, has, memo))) : 0;
  memo.set(id, d);
  return d;
}

export interface WalkState {
  target: string;
  states: Record<string, ConceptState>;
  queue: string[];
  /** order in which concepts were checked, for the report */
  checked: string[];
}

export function startWalk(target: string): WalkState {
  return { target, states: {}, queue: [target], checked: [] };
}

/** Next concept to check, or null when the walk-back is finished. */
export function nextToCheck(s: WalkState): string | null {
  for (const id of s.queue) if (!s.states[id] || s.states[id] === "untested") return id;
  return null;
}

/** Record the result of a diagnostic question. Wrong answers queue the concept's prerequisites. */
export function recordCheck(g: Graph, s: WalkState, id: string, correct: boolean, has: (id: string) => boolean): WalkState {
  const states = { ...s.states, [id]: (correct ? "solid" : "gap") as ConceptState };
  const queue = s.queue.filter((q) => q !== id);
  if (!correct) {
    for (const p of g.byId.get(id)?.prereqs ?? []) {
      if (has(p) && !states[p] && !queue.includes(p)) queue.push(p);
    }
  }
  return { ...s, states, queue, checked: [...s.checked, id] };
}

export function gaps(s: WalkState): string[] {
  return Object.keys(s.states).filter((k) => s.states[k] === "gap");
}

/** Gaps in teaching order: every gap comes after the gaps it depends on. */
export function rebuildOrder(g: Graph, s: WalkState, has: (id: string) => boolean): string[] {
  const gs = new Set(gaps(s));
  const out: string[] = [];
  const done = new Set<string>();
  const visit = (id: string, stack: Set<string>) => {
    if (done.has(id) || stack.has(id)) return;
    stack.add(id);
    for (const p of g.byId.get(id)?.prereqs ?? []) if (gs.has(p) && has(p)) visit(p, stack);
    stack.delete(id);
    done.add(id);
    out.push(id);
  };
  // stable order: deepest foundations first, then by id
  const memo = new Map<string, number>();
  [...gs].sort((a, b) => depthOf(g, a, has, memo) - depthOf(g, b, has, memo) || a.localeCompare(b)).forEach((id) => visit(id, new Set()));
  return out;
}

/** Where the chain actually broke: gaps whose own prerequisites were all fine. */
export function breakPoints(g: Graph, s: WalkState, has: (id: string) => boolean): string[] {
  return gaps(s).filter((id) =>
    (g.byId.get(id)?.prereqs ?? []).filter(has).every((p) => s.states[p] === "solid" || !s.states[p])
  );
}

export function setState(s: WalkState, id: string, st: ConceptState): WalkState {
  return { ...s, states: { ...s.states, [id]: st } };
}

/** Graph sanity: unknown prerequisite ids and cycles. Used by the verification tests. */
export function validateGraph(chapters: ChapterNode[]): string[] {
  const errors: string[] = [];
  const g = buildGraph(chapters);
  const ids = new Set<string>();
  for (const ch of chapters)
    for (const c of ch.concepts) {
      if (ids.has(c.id)) errors.push(`duplicate concept id ${c.id}`);
      ids.add(c.id);
      if (!c.id.startsWith(ch.id + ".")) errors.push(`${c.id} should start with "${ch.id}."`);
    }
  for (const [id, c] of g.byId) for (const p of c.prereqs) if (!g.byId.has(p)) errors.push(`${id} → unknown prereq ${p}`);
  const state = new Map<string, number>();
  const dfs = (id: string, path: string[]) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) {
      errors.push(`cycle: ${[...path, id].join(" → ")}`);
      return;
    }
    state.set(id, 1);
    for (const p of g.byId.get(id)?.prereqs ?? []) if (g.byId.has(p)) dfs(p, [...path, id]);
    state.set(id, 2);
  };
  for (const id of g.byId.keys()) dfs(id, []);
  return errors;
}
