import { titrationPH } from "@/lib/titration";
// Hand-built, data-driven diagrams. Every curve is computed from the chemistry, not drawn by eye.

const ink = "var(--ink)";
const soft = "var(--soft)";
const line = "var(--line)";

function Frame({ title, children, h = 260 }: { title: string; children: React.ReactNode; h?: number }) {
  return (
    <figure className="diagram">
      <svg viewBox={`0 0 640 ${h}`} role="img" aria-label={title}>
        {children}
      </svg>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

/** Mass, particles and gas volume all connect through moles. */
function MoleBridge() {
  const cx = 320, cy = 130;
  const spoke = (x: number, y: number, label: string, out: string, back: string, lx: number, ly: number) => (
    <g>
      <line x1={cx} y1={cy} x2={x} y2={y} stroke={soft} strokeWidth={1.5} />
      <rect x={x - 78} y={y - 22} width={156} height={44} rx={10} fill="var(--card)" stroke={line} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill={ink}>{label}</text>
      <text x={lx} y={ly} textAnchor="middle" fontSize={13} fill={soft}>{out} / {back}</text>
    </g>
  );
  return (
    <Frame title="Everything goes through moles: convert to n first, then out to what is asked." h={250}>
      {spoke(110, 130, "Mass (g)", "÷ M", "× M", 215, 118)}
      {spoke(530, 130, "Particles (N)", "÷ Nₐ", "× Nₐ", 425, 118)}
      {spoke(320, 225, "Gas volume (L, STP)", "÷ 22.4", "× 22.4", 370, 186)}
      {spoke(320, 32, "Solution (M, L)", "n = M × V", "V = n / M", 380, 80)}
      <circle cx={cx} cy={cy} r={42} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={2} />
      <text x={cx} y={cy - 2} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink}>moles</text>
      <text x={cx} y={cy + 17} textAnchor="middle" fontSize={14} fill={ink}>n</text>
    </Frame>
  );
}

/** N₂O₄ ⇌ 2NO₂ starting from 1 M N₂O₄: concentrations level off, but not at equal values. */
function ApproachEq() {
  const X = (t: number) => 70 + t * 52;
  const Y = (c: number) => 220 - c * 170;
  const xt = (t: number) => 0.3 * (1 - Math.exp(-t / 1.6));
  const ts = Array.from({ length: 101 }, (_, i) => i / 10);
  const path = (f: (t: number) => number) => ts.map((t, i) => `${i ? "L" : "M"}${X(t).toFixed(1)},${Y(f(t)).toFixed(1)}`).join(" ");
  return (
    <Frame title="Concentrations stop changing at equilibrium. They become constant, not equal." h={262}>
      <line x1={70} y1={220} x2={600} y2={220} stroke={soft} />
      <line x1={70} y1={220} x2={70} y2={30} stroke={soft} />
      <text x={600} y={244} textAnchor="end" fontSize={13} fill={soft}>time →</text>
      <text x={60} y={34} textAnchor="end" fontSize={13} fill={soft}>conc.</text>
      <line x1={X(6)} y1={34} x2={X(6)} y2={220} stroke={soft} strokeDasharray="5 5" />
      <text x={X(6) + 8} y={46} fontSize={13} fill={soft}>equilibrium reached</text>
      <path d={path((t) => 1 - xt(t))} fill="none" stroke="var(--gap)" strokeWidth={3} />
      <path d={path((t) => 2 * xt(t))} fill="none" stroke="var(--rebuilt)" strokeWidth={3} />
      <text x={X(10) - 4} y={Y(0.7) - 10} textAnchor="end" fontSize={14} fontWeight={600} fill="var(--gap)">[N₂O₄] → 0.70 M</text>
      <text x={X(10) - 4} y={Y(0.6) + 24} textAnchor="end" fontSize={14} fontWeight={600} fill="var(--rebuilt)">[NO₂] → 0.60 M</text>
    </Frame>
  );
}

/** Where Q sits relative to K decides the direction. */
function QVsK() {
  return (
    <Frame title="Compare Q with K: the reaction always moves Q towards K." h={190}>
      <line x1={40} y1={95} x2={600} y2={95} stroke={soft} strokeWidth={2} />
      <polygon points="600,95 590,89 590,101" fill={soft} />
      <line x1={320} y1={70} x2={320} y2={120} stroke="var(--accent)" strokeWidth={3} />
      <text x={320} y={60} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink}>Q = K</text>
      <text x={320} y={142} textAnchor="middle" fontSize={13} fill={soft}>at equilibrium</text>
      <text x={170} y={78} textAnchor="middle" fontSize={15} fontWeight={600} fill={ink}>Q &lt; K</text>
      <text x={170} y={124} textAnchor="middle" fontSize={13} fill={soft}>too little product</text>
      <text x={170} y={164} textAnchor="middle" fontSize={14} fontWeight={600} fill="var(--solid)">goes forward →</text>
      <text x={470} y={78} textAnchor="middle" fontSize={15} fontWeight={600} fill={ink}>Q &gt; K</text>
      <text x={470} y={124} textAnchor="middle" fontSize={13} fill={soft}>too much product</text>
      <text x={470} y={164} textAnchor="middle" fontSize={14} fontWeight={600} fill="var(--gap)">← goes backward</text>
    </Frame>
  );
}

/** The 0–14 pH scale at 25 °C, with each step a factor of ten. */
function PhScale() {
  const X = (p: number) => 40 + p * 40;
  return (
    <Frame title="Each pH unit is a tenfold change in [H⁺]. Neutral is pH 7 at 25 °C." h={190}>
      <defs>
        <linearGradient id="phg" x1="0" x2="1">
          <stop offset="0" stopColor="#d9483b" />
          <stop offset="0.5" stopColor="#7ab648" />
          <stop offset="1" stopColor="#4a4fd6" />
        </linearGradient>
      </defs>
      <rect x={X(0)} y={60} width={X(14) - X(0)} height={34} rx={8} fill="url(#phg)" />
      {Array.from({ length: 15 }, (_, p) => (
        <g key={p}>
          <line x1={X(p)} y1={94} x2={X(p)} y2={102} stroke={soft} />
          <text x={X(p)} y={118} textAnchor="middle" fontSize={13} fill={ink}>{p}</text>
        </g>
      ))}
      <text x={X(3)} y={46} textAnchor="middle" fontSize={14} fontWeight={600} fill={ink}>acidic</text>
      <text x={X(7)} y={46} textAnchor="middle" fontSize={14} fontWeight={600} fill={ink}>neutral</text>
      <text x={X(11)} y={46} textAnchor="middle" fontSize={14} fontWeight={600} fill={ink}>basic</text>
      <text x={X(0)} y={148} fontSize={13} fill={soft}>[H⁺] = 1 M</text>
      <text x={X(7)} y={148} textAnchor="middle" fontSize={13} fill={soft}>[H⁺] = 10⁻⁷ M</text>
      <text x={X(14)} y={148} textAnchor="end" fontSize={13} fill={soft}>[H⁺] = 10⁻¹⁴ M</text>
      <text x={X(7)} y={172} textAnchor="middle" fontSize={13} fill={soft}>pH 3 has 10 000× more H⁺ than pH 7</text>
    </Frame>
  );
}

function TitrationCurve() {
  const X = (v: number) => 70 + v * 5.2;
  const Y = (p: number) => 250 - p * 16;
  const vs = Array.from({ length: 401 }, (_, i) => i / 4);
  const d = vs.map((v, i) => `${i ? "L" : "M"}${X(v).toFixed(1)},${Y(titrationPH(v)).toFixed(1)}`).join(" ");
  const eqPH = titrationPH(50);
  return (
    <Frame title="Weak acid (pKa 4.74) titrated with NaOH: pH = pKa at half-equivalence, basic at equivalence." h={300}>
      <rect x={X(0)} y={Y(10)} width={X(100) - X(0)} height={Y(8.3) - Y(10)} fill="var(--accent-soft)" />
      <text x={X(0) + 8} y={Y(10) + 16} fontSize={12} fill={soft}>phenolphthalein 8.3–10</text>
      <rect x={X(0)} y={Y(4.4)} width={X(100) - X(0)} height={Y(3.1) - Y(4.4)} fill="rgba(217,72,59,0.10)" />
      <text x={X(100) - 6} y={Y(3.1) - 6} textAnchor="end" fontSize={12} fill={soft}>methyl orange 3.1–4.4</text>
      <line x1={X(0)} y1={Y(0)} x2={X(100)} y2={Y(0)} stroke={soft} />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(14)} stroke={soft} />
      {[0, 2, 4, 6, 8, 10, 12, 14].map((p) => (
        <text key={p} x={X(0) - 8} y={Y(p) + 4} textAnchor="end" fontSize={12} fill={soft}>{p}</text>
      ))}
      {[0, 25, 50, 75, 100].map((v) => (
        <text key={v} x={X(v)} y={Y(0) + 18} textAnchor="middle" fontSize={12} fill={soft}>{v}</text>
      ))}
      <text x={X(100)} y={Y(0) + 36} textAnchor="end" fontSize={12} fill={soft}>mL of 0.10 M NaOH added</text>
      <text x={X(0) - 40} y={Y(14) + 4} fontSize={12} fill={soft}>pH</text>
      <path d={d} fill="none" stroke="var(--rebuilt)" strokeWidth={3} />
      <circle cx={X(25)} cy={Y(4.74)} r={5} fill="var(--solid)" />
      <text x={X(25) + 10} y={Y(4.74) + 22} fontSize={13} fontWeight={600} fill={ink}>half-equivalence: pH = pKa = 4.74</text>
      <circle cx={X(50)} cy={Y(eqPH)} r={5} fill="var(--gap)" />
      <text x={X(50) + 10} y={Y(eqPH) + 4} fontSize={13} fontWeight={600} fill={ink}>equivalence: pH ≈ {eqPH.toFixed(2)}</text>
    </Frame>
  );
}

export const diagrams: Record<string, () => React.ReactElement> = {
  moleBridge: MoleBridge,
  approachEq: ApproachEq,
  qVsK: QVsK,
  phScale: PhScale,
  titrationCurve: TitrationCurve,
};
