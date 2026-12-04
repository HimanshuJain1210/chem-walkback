import type { Question } from "@/lib/types";

export const r = String.raw;

export const num = (id: string, prompt: string, answer: number, tol: number, solution: string, unit?: string): Question => ({
  id, type: "numeric", prompt, answer, tol, unit, solution,
});

export const mcq = (id: string, prompt: string, options: string[], correct: number, solution: string): Question => ({
  id, type: "mcq", prompt, options, correct, solution,
});
