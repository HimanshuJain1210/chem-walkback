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
  const pow = String.raw`\s*\^\s*\(?\s*(${num})\s*\)?`; // ^b, ^-b, ^(b), ^(-b)
  const times = String.raw`\s*(?:x|X|×|\*|·)\s*`;
  // a × b^c   (e.g. 1.34 x 10^-3, 2 × 3^2)
  let m = s.match(new RegExp(`^(${num})${times}(${num})${pow}`));
  if (m) return parseFloat(m[1]) * Math.pow(parseFloat(m[2]), parseFloat(m[3]));
  // b^c   (e.g. 10^-5, 12^5, 2^(-1))
  m = s.match(new RegExp(`^(${num})${pow}`));
  if (m) {
    const base = parseFloat(m[1]);
    const e = parseFloat(m[2]);
    // a negative base with a fractional power has no real value
    if (base < 0 && !Number.isInteger(e)) return null;
    return Math.pow(base, e);
  }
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
