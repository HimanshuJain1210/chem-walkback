// Core content types for the walk-back tutor.
// Text fields use a small markdown subset: paragraphs, "- " bullets, "**bold**",
// inline math $...$ and display math $$...$$ (KaTeX + mhchem, so \ce{...} works).

export type Branch = "physical" | "inorganic" | "organic" | "maths";

export interface ConceptNode {
  id: string; // globally unique, e.g. "ion.buffer"
  name: string;
  prereqs: string[]; // ids of concepts this one depends on (may be in other chapters)
}

export interface ChapterNode {
  id: string; // e.g. "ion"
  name: string;
  branch: Branch;
  exams: ("main" | "adv")[];
  concepts: ConceptNode[];
}

export type Question =
  | {
      id: string;
      type: "numeric";
      prompt: string;
      answer: number;
      /** relative tolerance, e.g. 0.02 = ±2 % */
      tol: number;
      unit?: string;
      solution: string;
    }
  | {
      id: string;
      type: "mcq";
      prompt: string;
      options: string[];
      correct: number;
      solution: string;
    }
  | {
      id: string;
      type: "short";
      prompt: string;
      /** model answer the grader compares against */
      answer: string;
      /** the ideas a correct answer must contain */
      keyPoints: string[];
      solution: string;
    };

export interface WorkedStep {
  why: string; // reasoning in words
  work?: string; // the calculation, usually display math
}

export interface ConceptContent {
  /** one-line summary shown on the ladder and in reports */
  summary: string;
  idea: string;
  equations: { tex: string; meaning: string }[];
  example: { problem: string; steps: WorkedStep[]; answer: string };
  mistakes: string[];
  diagram?: string; // key into components/diagrams
  diagnostic: Question; // asked during the walk-back
  check: Question; // asked right after the rebuild
  recall: Question[]; // used when this concept is the student's target
}

export type ChapterContent = Record<string, ConceptContent>;

export type ConceptState = "untested" | "solid" | "gap" | "rebuilt" | "shaky";
