// Parses a student's numeric answer. Accepts forms like:
// 2.87 · -3 · 1.34e-3 · 1.34E-3 · 1.34 x 10^-3 · 1.34×10⁻³ · 1.34*10^(-3) · 10^-3 · 10⁻⁵ · 0.5 M · "pH = 2.87"
const SUP: Record<string, string> = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "+",
};

export function parseNumber(raw: string): number | null {
  if (!raw) return null;
  let s = raw
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => "^" + [...m].map((ch) => SUP[ch]).join(""))
    .replace(/[−–—]/g, "-")
    .replace(/,/g, "")
    .replace(/\s+/g, " ")
    .trim();
  // drop a leading "pH =" / "x =" style label
  s = s.replace(/^[a-zA-Z\[\]()+\-⁺ ]{0,12}=\s*/, "");
  const num = String.raw`[+-]?(?:\d+\.?\d*|\.\d+)`;
  const exp = String.raw`\^?\s*\(?\s*([+-]?\d+)\s*\)?`;
  // a × 10^b
  let m = s.match(new RegExp(`^(${num})\\s*(?:x|X|×|\\*|·)\\s*10\\s*${exp}`));
  if (m) return parseFloat(m[1]) * Math.pow(10, parseInt(m[2], 10));
  // 10^b
  m = s.match(new RegExp(`^10\\s*\\^\\s*\\(?\\s*([+-]?\\d+)\\s*\\)?`));
  if (m) return Math.pow(10, parseInt(m[1], 10));
  // plain or e-notation
  m = s.match(new RegExp(`^(${num}(?:[eE][+-]?\\d+)?)`));
  if (m) return parseFloat(m[1]);
  return null;
}

export function numericCorrect(input: string, answer: number, tol: number): boolean {
  const v = parseNumber(input);
  if (v === null || !Number.isFinite(v)) return false;
  if (answer === 0) return Math.abs(v) < 1e-9;
  return Math.abs(v - answer) <= Math.abs(answer) * tol;
}
