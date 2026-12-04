# Walk-back Chemistry

A JEE Chemistry tutor that finds **where** a student's understanding broke, rebuilds from there, then locks it in with recall.

## How it works
1. The student picks the topic they're stuck on.
2. **Walk back**: one diagnostic question per concept. A wrong answer queues that concept's prerequisites, until solid ground is found.
3. **Rebuild** from the deepest gap upwards: the idea, key expressions, a step-by-step worked example and common mistakes, then a quick check (two tries).
4. **Recall** on the original topic, then a report the student can copy for the teacher.

## Accuracy rules
- All teaching content is pre-written and reviewed by the teacher (`/review`). Nothing is generated on the fly.
- Answers are graded by code: numeric answers with a tolerance, MCQs by index. No AI grading.
- `npm test` recomputes **every numeric answer** independently, typesets **every formula** with KaTeX, and checks the concept map for unknown links and cycles.
- Hinglish (optional) is translated by Groq. Any translated field whose formulas don't match the English exactly falls back to English.
- Every screen has "Report an error". Stage 1 writes reports to the server log (Vercel → Logs → search `ERROR_REPORT`).

## Content
- `content/graph.ts`: the full JEE syllabus concept map (Main + Advanced) with cross-chapter prerequisites.
- `content/chapters/*.ts`: lessons and questions. Live: Maths toolkit, Mole concept, Chemical equilibrium, Ionic equilibrium.
- To add a chapter: write `content/chapters/<id>.ts`, add the recomputations to `tests/content.test.ts`, run `npm test`, and register it in `content/index.ts`.

## Environment variables (Vercel → Settings → Environment Variables)
- `GROQ_API_KEY`: enables Hinglish. Optional; without it the app works in English.
- `GROQ_MODEL`: optional, defaults to `openai/gpt-oss-120b`.

## Scripts
`npm run dev` · `npm test` · `npm run build`
