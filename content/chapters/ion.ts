import type { ChapterContent } from "@/lib/types";
import { r, num, mcq } from "../helpers";

export const ion: ChapterContent = {
  "ion.acidbase": {
    summary: "Arrhenius, Brønsted–Lowry and Lewis definitions; conjugate pairs differ by one H⁺.",
    idea: r`There are three definitions of acids and bases, each wider than the one before.

**Arrhenius**: an acid gives $\ce{H+}$ in water and a base gives $\ce{OH-}$. **Brønsted–Lowry**: an acid **donates** a proton ($\ce{H+}$) and a base **accepts** one. This works even without $\ce{OH-}$; for example, $\ce{NH3}$ is a base because it takes a proton. **Lewis**: an acid **accepts an electron pair** and a base donates one. So $\ce{BF3}$, which has no $\ce{H}$ at all, is a Lewis acid.

When a Brønsted acid loses a proton, what remains is its **conjugate base**. When a base gains a proton, it becomes its **conjugate acid**. A conjugate pair always differs by exactly one $\ce{H+}$. Species like $\ce{H2O}$ and $\ce{HCO3-}$ can do both, so they are **amphiprotic**.`,
    equations: [
      { tex: r`\underbrace{\ce{NH3}}_{\text{base}} + \underbrace{\ce{H2O}}_{\text{acid}} \ce{<=>} \underbrace{\ce{NH4+}}_{\text{conj. acid}} + \underbrace{\ce{OH-}}_{\text{conj. base}}`, meaning: r`Pairs: $\ce{NH3}/\ce{NH4+}$ and $\ce{H2O}/\ce{OH-}$.` },
    ],
    example: {
      problem: r`Identify the conjugate acid–base pairs in $\ce{HCO3- + H2O <=> CO3^2- + H3O+}$.`,
      steps: [
        { why: r`$\ce{HCO3-}$ gives away a proton and becomes $\ce{CO3^2-}$.`, work: r`\ce{HCO3-}\ (\text{acid}) \,/\, \ce{CO3^2-}\ (\text{conjugate base})` },
        { why: r`$\ce{H2O}$ accepts that proton and becomes $\ce{H3O+}$.`, work: r`\ce{H2O}\ (\text{base}) \,/\, \ce{H3O+}\ (\text{conjugate acid})` },
      ],
      answer: r`$\ce{HCO3-}/\ce{CO3^2-}$ and $\ce{H3O+}/\ce{H2O}$`,
    },
    mistakes: [
      r`Pairing species that differ by more than one $\ce{H+}$, such as $\ce{H2SO4}$ with $\ce{SO4^2-}$.`,
      "Forgetting that a Lewis acid needn't contain hydrogen.",
    ],
    diagnostic: mcq("ion.acidbase.d1", r`What is the conjugate base of $\ce{HSO4-}$?`,
      [r`$\ce{H2SO4}$`, r`$\ce{SO4^2-}$`, r`$\ce{HSO3-}$`, r`$\ce{OH-}$`], 1, r`Remove one $\ce{H+}$: $\ce{HSO4-} \to \ce{SO4^2-}$.`),
    check: mcq("ion.acidbase.c1", "Which of these is a Lewis acid but not a Brønsted acid?",
      [r`$\ce{HCl}$`, r`$\ce{BF3}$`, r`$\ce{NH4+}$`, r`$\ce{H2O}$`], 1,
      r`$\ce{BF3}$ has an empty orbital that accepts an electron pair, but it has no proton to donate.`),
    recall: [
      mcq("ion.acidbase.r1", r`What is the conjugate acid of $\ce{NH3}$?`, [r`$\ce{NH2-}$`, r`$\ce{NH4+}$`, r`$\ce{NH3+}$`, r`$\ce{N2H4}$`], 1, r`Add one $\ce{H+}$: $\ce{NH4+}$.`),
      mcq("ion.acidbase.r2", "Which species can act as both a Brønsted acid and a Brønsted base?",
        [r`$\ce{HCO3-}$`, r`$\ce{CO3^2-}$`, r`$\ce{Cl-}$`, r`$\ce{NH4+}$`], 0,
        r`$\ce{HCO3-}$ can lose a proton (giving $\ce{CO3^2-}$) or gain one (giving $\ce{H2CO3}$).`),
    ],
  },

  "ion.kw": {
    summary: "Water self-ionises: Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C; Kw rises with temperature.",
    idea: r`Even pure water contains a few ions, because water molecules occasionally pass a proton to one another: $\ce{2H2O <=> H3O+ + OH-}$. The product of the two ion concentrations is a constant, the **ionic product of water**.

At 25 °C, $K_w = 1.0 \times 10^{-14}$. In pure water both ions come from the same reaction, so they are equal: $10^{-7}$ M each. Water is **neutral** because $[\ce{H+}] = [\ce{OH-}]$, not because its pH is 7.

$K_w$ applies to **every** aqueous solution. If acid raises $[\ce{H+}]$, then $[\ce{OH-}]$ must fall to keep the product fixed. The self-ionisation is endothermic, so $K_w$ increases with temperature. At 60 °C pure water has pH below 7 but is still exactly neutral.`,
    equations: [
      { tex: r`K_w = [\ce{H+}][\ce{OH-}] = 1.0 \times 10^{-14}\ \text{at } 298\ \text{K}`, meaning: "Holds in any aqueous solution." },
      { tex: r`\text{pure water: } [\ce{H+}] = [\ce{OH-}] = \sqrt{K_w}`, meaning: r`$10^{-7}$ M at 25 °C.` },
    ],
    example: {
      problem: r`A solution has $[\ce{H+}] = 2.0 \times 10^{-3}$ M at 25 °C. Find $[\ce{OH-}]$.`,
      steps: [
        { why: r`$K_w$ links the two concentrations, so rearrange it.`, work: r`[\ce{OH-}] = \frac{K_w}{[\ce{H+}]}` },
        { why: "Substitute.", work: r`[\ce{OH-}] = \frac{1.0 \times 10^{-14}}{2.0 \times 10^{-3}} = 5.0 \times 10^{-12}\ \text{M}` },
      ],
      answer: r`$5.0 \times 10^{-12}$ M`,
    },
    mistakes: [
      "Thinking neutral always means pH 7. That's only true at 25 °C.",
      r`Assuming $[\ce{OH-}]$ is zero in an acidic solution.`,
    ],
    diagnostic: num("ion.kw.d1", r`At 25 °C, $[\ce{H+}] = 1 \times 10^{-4}$ M. What is $[\ce{OH-}]$?`, 1e-10, 0.002, r`$\frac{10^{-14}}{10^{-4}} = 10^{-10}$ M.`, "M"),
    check: mcq("ion.kw.c1", r`At 60 °C, $K_w$ is greater than $10^{-14}$. Pure water at 60 °C is:`,
      ["Acidic, because pH < 7", "Basic", "Neutral, with pH < 7", "Neutral, with pH > 7"], 2,
      r`$[\ce{H+}] = [\ce{OH-}]$, so it is neutral. Both are above $10^{-7}$ M, so the pH is below 7.`),
    recall: [
      num("ion.kw.r1", r`At 25 °C, $[\ce{OH-}] = 4.0 \times 10^{-5}$ M. Find $[\ce{H+}]$.`, 2.5e-10, 0.002, r`$\frac{10^{-14}}{4 \times 10^{-5}} = 2.5 \times 10^{-10}$ M.`, "M"),
      num("ion.kw.r2", r`At a certain temperature $K_w = 4.0 \times 10^{-14}$. Find $[\ce{H+}]$ in pure water.`, 2e-7, 0.002, r`$\sqrt{4 \times 10^{-14}} = 2 \times 10^{-7}$ M.`, "M"),
    ],
  },

  "ion.ph": {
    summary: "pH = −log[H⁺], pOH = −log[OH⁻], and pH + pOH = 14 at 25 °C.",
    idea: r`$[\ce{H+}]$ ranges from about 1 M down to $10^{-14}$ M, which is awkward to compare. Taking the negative log turns it into a simple 0–14 scale: **pH = −log[H⁺]**.

The minus sign is why **lower pH means more acidic**. Each unit is a factor of 10, so pH 3 has ten times more $\ce{H+}$ than pH 4, and a hundred times more than pH 5.

pOH works the same way for $\ce{OH-}$. Taking the log of $K_w = [\ce{H+}][\ce{OH-}]$ gives $\text{pH} + \text{pOH} = 14$ at 25 °C. So from either ion you can always get the other.`,
    diagram: "phScale",
    equations: [
      { tex: r`\text{pH} = -\log[\ce{H+}], \qquad [\ce{H+}] = 10^{-\text{pH}}`, meaning: "And the same for pOH with [OH⁻]." },
      { tex: r`\text{pH} + \text{pOH} = \text{p}K_w = 14\ \ (25\,^{\circ}\text{C})`, meaning: r`From $\log$ of $K_w$.` },
    ],
    example: {
      problem: r`Find the pH and pOH of a solution with $[\ce{H+}] = 2.0 \times 10^{-3}$ M.`,
      steps: [
        { why: "Apply the definition and split the log.", work: r`\text{pH} = -\left(\log 2 + \log 10^{-3}\right) = -(0.301 - 3) = 2.70` },
        { why: "Use pH + pOH = 14.", work: r`\text{pOH} = 14 - 2.70 = 11.30` },
      ],
      answer: "pH = 2.70, pOH = 11.30",
    },
    mistakes: [
      "Dropping the minus sign and getting a negative pH.",
      "Thinking a change of 1 pH unit is a small change. It's a tenfold change.",
    ],
    diagnostic: num("ion.ph.d1", r`What is the pH of a solution with $[\ce{H+}] = 10^{-3}$ M?`, 3, 0.002, r`$-\log 10^{-3} = 3$.`),
    check: num("ion.ph.c1", r`At 25 °C, $[\ce{OH-}] = 10^{-4}$ M. What is the pH?`, 10, 0.002, r`pOH = 4, so pH = 14 − 4 = 10.`),
    recall: [
      num("ion.ph.r1", r`What is $[\ce{H+}]$ at pH 4.7? (Use $10^{0.3} \approx 2$.)`, 2e-5, 0.02, r`$10^{-4.7} = 10^{0.3} \times 10^{-5} \approx 2 \times 10^{-5}$ M.`, "M"),
      num("ion.ph.r2", r`How many times greater is $[\ce{H+}]$ at pH 3 than at pH 5?`, 100, 0.002, r`$\frac{10^{-3}}{10^{-5}} = 100$.`),
    ],
  },

  "ion.strong": {
    summary: "Strong acids and bases ionise completely, so [H⁺] comes straight from concentration; handle excess on mixing and very dilute cases.",
    idea: r`A strong acid like $\ce{HCl}$ ionises **completely**, so $[\ce{H+}]$ is simply its concentration multiplied by the number of $\ce{H+}$ each formula unit releases. The same goes for strong bases and $\ce{OH-}$: 0.005 M $\ce{Ba(OH)2}$ gives 0.01 M $\ce{OH-}$.

When a strong acid and a strong base are **mixed**, they neutralise mole for mole. Work in millimoles (M × mL), subtract, and divide whatever is left over by the **total** volume.

There is one trap. For **very dilute** acid (around $10^{-6}$ M or less), the $\ce{H+}$ that water supplies on its own is no longer negligible. $10^{-8}$ M HCl does not have pH 8, which would make it basic. You must include water's contribution through $K_w$.`,
    equations: [
      { tex: r`[\ce{H+}] = n \times C_{\text{acid}}`, meaning: r`n = number of $\ce{H+}$ released (2 for $\ce{H2SO4}$ when both are taken as released).` },
      { tex: r`[\ce{H+}]_{\text{excess}} = \frac{(nMV)_{\text{acid}} - (nMV)_{\text{base}}}{V_{\text{total}}}`, meaning: "Mixing a strong acid and a strong base." },
      { tex: r`[\ce{H+}] = \frac{C}{2} + \sqrt{\frac{C^{2}}{4} + K_w}`, meaning: "Very dilute strong acid, including water's ions." },
    ],
    example: {
      problem: "50 mL of 0.10 M HCl is mixed with 50 mL of 0.08 M NaOH. Find the pH.",
      steps: [
        { why: "Find the millimoles of each.", work: r`\ce{H+}: 50 \times 0.10 = 5.0\ \text{mmol}, \qquad \ce{OH-}: 50 \times 0.08 = 4.0\ \text{mmol}` },
        { why: "They neutralise 1 : 1, leaving acid in excess. Divide by the total volume.", work: r`[\ce{H+}] = \frac{5.0 - 4.0}{100} = 0.010\ \text{M}` },
        { why: "Take the pH.", work: r`\text{pH} = -\log 0.010 = 2` },
      ],
      answer: "pH = 2",
    },
    mistakes: [
      "Dividing the excess by only one of the volumes instead of the total.",
      r`Giving pH 8 for $10^{-8}$ M HCl. An acid can't produce a basic solution.`,
    ],
    diagnostic: num("ion.strong.d1", "What is the pH of 0.001 M HCl?", 3, 0.002, r`$[\ce{H+}] = 10^{-3}$, so pH = 3.`),
    check: num("ion.strong.c1", r`What is the pH of 0.005 M $\ce{Ba(OH)2}$ at 25 °C?`, 12, 0.002,
      r`$[\ce{OH-}] = 2 \times 0.005 = 0.01$, so pOH = 2 and pH = 12.`),
    recall: [
      num("ion.strong.r1", "100 mL of 0.2 M HCl is mixed with 100 mL of 0.1 M NaOH. What is the pH?", 1.301, 0.005,
        r`Excess $\ce{H+}$ = 20 − 10 = 10 mmol in 200 mL, which is 0.05 M. pH $= -\log 0.05 = 1.30$.`),
      num("ion.strong.r2", r`What is the pH of $10^{-8}$ M HCl at 25 °C?`, 6.978, 0.002,
        r`$[\ce{H+}] = 5 \times 10^{-9} + \sqrt{2.5 \times 10^{-17} + 10^{-14}} = 1.05 \times 10^{-7}$, so pH $\approx 6.98$.`),
    ],
  },

  "ion.ka": {
    summary: "Ka measures how much a weak acid ionises; α ≈ √(Ka/C) (Ostwald), so α rises on dilution.",
    idea: r`A weak acid such as acetic acid only partly ionises: $\ce{HA <=> H+ + A-}$. Its equilibrium constant is the **acid dissociation constant**, $K_a$. A larger $K_a$ means a stronger acid. Chemists often quote $\text{p}K_a = -\log K_a$, where a **smaller** pKa means a stronger acid.

The **degree of ionisation** $\alpha$ is the fraction of HA that has ionised. Starting from concentration $C$, the equilibrium amounts are $C(1 - \alpha)$, $C\alpha$ and $C\alpha$. For a weak acid $\alpha$ is small, and this leads to **Ostwald's dilution law**, $\alpha \approx \sqrt{K_a / C}$.

So **diluting a weak acid increases α**: a larger fraction ionises, even though $[\ce{H+}]$ itself falls. Weak bases work the same way with $K_b$.`,
    equations: [
      { tex: r`K_a = \frac{[\ce{H+}][\ce{A-}]}{[\ce{HA}]}, \qquad \text{p}K_a = -\log K_a`, meaning: "Larger Ka, or smaller pKa, means a stronger acid." },
      { tex: r`K_a = \frac{C\alpha^{2}}{1 - \alpha} \approx C\alpha^{2} \;\Rightarrow\; \alpha \approx \sqrt{\frac{K_a}{C}}`, meaning: "Ostwald's dilution law (α ≪ 1)." },
    ],
    example: {
      problem: r`Find the degree of ionisation of 0.10 M acetic acid, $K_a = 1.8 \times 10^{-5}$.`,
      steps: [
        { why: "Ka is small, so α will be small and Ostwald's approximation applies.", work: r`\alpha \approx \sqrt{\frac{1.8 \times 10^{-5}}{0.10}} = \sqrt{1.8 \times 10^{-4}}` },
        { why: "Evaluate.", work: r`\alpha = 1.34 \times 10^{-2}\ \ (\text{about } 1.3\%)` },
      ],
      answer: r`$\alpha \approx 0.0134$`,
    },
    mistakes: [
      "Thinking dilution lowers α. It raises α, even though [H⁺] falls.",
      "Reading a bigger pKa as a stronger acid. It's the other way round.",
    ],
    diagnostic: mcq("ion.ka.d1", "Which acid is the strongest?",
      ["pKa = 4.76", "pKa = 3.17", "pKa = 9.21", "pKa = 2.15"], 3, "The smallest pKa means the largest Ka, which is the strongest acid."),
    check: num("ion.ka.c1", r`Find $\alpha$ for 0.01 M of a weak acid with $K_a = 1 \times 10^{-6}$.`, 0.01, 0.002, r`$\sqrt{\frac{10^{-6}}{10^{-2}}} = \sqrt{10^{-4}} = 0.01$.`),
    recall: [
      num("ion.ka.r1", r`$K_a = 1 \times 10^{-5}$. What is the pKa?`, 5, 0.002, r`$-\log 10^{-5} = 5$.`),
      mcq("ion.ka.r2", "When a weak acid solution is diluted, its degree of ionisation:",
        ["Increases", "Decreases", "Stays the same", "Becomes zero"], 0, r`$\alpha \approx \sqrt{K_a/C}$, so a smaller $C$ gives a larger $\alpha$.`),
    ],
  },

  "ion.weak": {
    summary: "For a weak acid, [H⁺] ≈ √(Ka·C) and pH = ½(pKa − log C); weak bases do the same with Kb.",
    idea: r`In a weak acid, $[\ce{H+}] = C\alpha$. Substituting $\alpha \approx \sqrt{K_a/C}$ gives a compact formula: **$[\ce{H+}] \approx \sqrt{K_a C}$**. It comes straight from the ICE table with the small-x approximation.

Taking logs of both sides gives the exam shortcut $\text{pH} = \tfrac{1}{2}(\text{p}K_a - \log C)$.

For a weak base, the identical argument gives $[\ce{OH-}] \approx \sqrt{K_b C}$. Find the pOH first, then subtract from 14.

The approximation holds when $\alpha$ is below about 5%. For very weak dilution or a fairly strong "weak" acid, go back to the quadratic.`,
    equations: [
      { tex: r`[\ce{H+}] \approx \sqrt{K_a C}, \qquad \text{pH} = \tfrac{1}{2}\left(\text{p}K_a - \log C\right)`, meaning: "Weak acid, α ≪ 1." },
      { tex: r`[\ce{OH-}] \approx \sqrt{K_b C}, \qquad \text{pOH} = \tfrac{1}{2}\left(\text{p}K_b - \log C\right)`, meaning: "Weak base." },
    ],
    example: {
      problem: r`Find the pH of 0.10 M acetic acid, $K_a = 1.8 \times 10^{-5}$.`,
      steps: [
        { why: "Use the weak-acid formula.", work: r`[\ce{H+}] = \sqrt{1.8 \times 10^{-5} \times 0.10} = \sqrt{1.8 \times 10^{-6}} = 1.34 \times 10^{-3}\ \text{M}` },
        { why: "Check the approximation: α = 1.34 × 10⁻³ / 0.10 = 1.3%, which is below 5%, so it's fine. Then take the pH.", work: r`\text{pH} = -\log(1.34 \times 10^{-3}) = 3 - 0.127 = 2.87` },
      ],
      answer: "pH ≈ 2.87",
    },
    mistakes: [
      "Treating a weak acid as strong and writing [H⁺] = C.",
      "Forgetting to convert pOH to pH for a weak base.",
    ],
    diagnostic: num("ion.weak.d1", r`What is the pH of 0.01 M of a weak acid with $K_a = 1 \times 10^{-6}$?`, 4, 0.002,
      r`$[\ce{H+}] = \sqrt{10^{-6} \times 10^{-2}} = 10^{-4}$, so pH = 4.`),
    check: num("ion.weak.c1", r`What is the pH of 0.10 M $\ce{NH3}$, $K_b = 1.8 \times 10^{-5}$, at 25 °C?`, 11.128, 0.002,
      r`$[\ce{OH-}] = \sqrt{1.8 \times 10^{-6}} = 1.34 \times 10^{-3}$, so pOH = 2.87 and pH = 11.13.`),
    recall: [
      num("ion.weak.r1", "What is the pH of 0.1 M HA, pKa = 5?", 3, 0.002, r`$\frac{1}{2}(5 - \log 0.1) = \frac{1}{2}(5 + 1) = 3$.`),
      num("ion.weak.r2", r`Find $[\ce{H+}]$ in 0.04 M HA, $K_a = 1 \times 10^{-6}$.`, 2e-4, 0.002, r`$\sqrt{4 \times 10^{-8}} = 2 \times 10^{-4}$ M.`, "M"),
    ],
  },

  "ion.conj": {
    summary: "For any conjugate pair, Ka × Kb = Kw, so pKa + pKb = 14: a weaker acid has a stronger conjugate base.",
    idea: r`An acid HA and its conjugate base $\ce{A-}$ are linked. If you multiply the $K_a$ expression of HA by the $K_b$ expression of $\ce{A-}$, everything cancels except $[\ce{H+}][\ce{OH-}]$, which is $K_w$.

So **$K_a \times K_b = K_w$**, or $\text{p}K_a + \text{p}K_b = 14$ at 25 °C. This has a clear meaning: **the weaker the acid, the stronger its conjugate base**. Acetate is a noticeable base because acetic acid is weak. Chloride is essentially not basic at all, because HCl is so strong.

This relation is exactly what you need for salt hydrolysis next.`,
    equations: [
      { tex: r`K_a(\ce{HA}) \times K_b(\ce{A-}) = K_w = 10^{-14}`, meaning: "At 25 °C." },
      { tex: r`\text{p}K_a + \text{p}K_b = 14`, meaning: "Logarithmic form." },
    ],
    example: {
      problem: r`$K_a$ of acetic acid is $1.8 \times 10^{-5}$. Find $K_b$ of acetate ion.`,
      steps: [
        { why: "Use the conjugate-pair relation.", work: r`K_b = \frac{K_w}{K_a} = \frac{1.0 \times 10^{-14}}{1.8 \times 10^{-5}}` },
        { why: "Evaluate.", work: r`K_b = 5.6 \times 10^{-10}` },
      ],
      answer: r`$K_b \approx 5.6 \times 10^{-10}$`,
    },
    mistakes: [
      "Applying the relation to an acid and a base that are not a conjugate pair.",
      "Thinking a strong acid has a strong conjugate base. It's the opposite.",
    ],
    diagnostic: num("ion.conj.d1", "An acid has pKa = 4.75. What is the pKb of its conjugate base at 25 °C?", 9.25, 0.002, r`$14 - 4.75 = 9.25$.`),
    check: num("ion.conj.c1", r`$K_b$ of $\ce{NH3}$ is $1.8 \times 10^{-5}$. Find $K_a$ of $\ce{NH4+}$.`, 5.556e-10, 0.005, r`$\frac{10^{-14}}{1.8 \times 10^{-5}} = 5.6 \times 10^{-10}$.`),
    recall: [
      mcq("ion.conj.r1", "Whose conjugate base is the strongest?",
        [r`$\ce{HCl}$`, r`$\ce{CH3COOH}$ ($K_a = 1.8 \times 10^{-5}$)`, r`$\ce{HF}$ ($K_a = 6.8 \times 10^{-4}$)`, r`$\ce{HCN}$ ($K_a = 4.9 \times 10^{-10}$)`], 3,
        r`HCN is the weakest acid, so $\ce{CN-}$ is the strongest conjugate base.`),
      num("ion.conj.r2", r`An acid has $K_a = 1 \times 10^{-4}$. Find $K_b$ of its conjugate base.`, 1e-10, 0.002, r`$\frac{10^{-14}}{10^{-4}} = 10^{-10}$.`),
    ],
  },

  "ion.common": {
    summary: "Adding an ion the equilibrium already produces pushes it back: a weak acid ionises less when its salt is present.",
    idea: r`Suppose you add sodium acetate to acetic acid. Acetate, $\ce{A-}$, is a product of $\ce{HA <=> H+ + A-}$. By Le Chatelier's principle, extra $\ce{A-}$ pushes the equilibrium **backward**, so less HA ionises. This is the **common ion effect**.

The numbers follow from $K_a$. Now $[\ce{A-}]$ is fixed mostly by the salt, not by the ionisation, so $[\ce{H+}] = K_a \dfrac{[\ce{HA}]}{[\ce{A-}]}$. With $[\ce{H+}]$ lower, **the pH rises**, and $\alpha$ drops sharply.

The same thing happens with bases. Adding $\ce{NH4Cl}$ to ammonia suppresses its ionisation and lowers $[\ce{OH-}]$. This idea leads straight to buffers.`,
    equations: [
      { tex: r`[\ce{H+}] = K_a \frac{[\ce{HA}]}{[\ce{A-}]_{\text{salt}}}, \qquad \alpha = \frac{[\ce{H+}]}{C_{\ce{HA}}}`, meaning: "With a common ion present." },
    ],
    example: {
      problem: r`Compare the pH of 0.10 M HA ($K_a = 1 \times 10^{-5}$) alone, and in the presence of 0.10 M NaA.`,
      steps: [
        { why: "Alone, it's an ordinary weak acid.", work: r`[\ce{H+}] = \sqrt{10^{-5} \times 0.1} = 10^{-3} \;\Rightarrow\; \text{pH} = 3` },
        { why: "With NaA, the salt fixes [A⁻] = 0.10 M.", work: r`[\ce{H+}] = 10^{-5} \times \frac{0.10}{0.10} = 10^{-5} \;\Rightarrow\; \text{pH} = 5` },
      ],
      answer: "pH rises from 3 to 5: ionisation is suppressed a hundredfold",
    },
    mistakes: [
      "Still using √(Ka·C) when a common ion is present.",
      "Thinking the common ion changes Ka. It only changes the position of equilibrium.",
    ],
    diagnostic: mcq("ion.common.d1", r`$\ce{CH3COONa}$ is added to an acetic acid solution. The pH:`, ["Increases", "Decreases", "Stays the same", "Becomes 7"], 0,
      r`Acetate suppresses ionisation, so $[\ce{H+}]$ falls and the pH rises.`),
    check: num("ion.common.c1", r`Find $\alpha$ of 0.10 M HA ($K_a = 1 \times 10^{-5}$) in the presence of 0.10 M NaA.`, 1e-4, 0.002,
      r`$[\ce{H+}] = 10^{-5}$, so $\alpha = \frac{10^{-5}}{0.10} = 10^{-4}$.`),
    recall: [
      num("ion.common.r1", r`Find $[\ce{H+}]$ in a solution that is 0.20 M HA ($K_a = 2 \times 10^{-5}$) and 0.10 M NaA.`, 4e-5, 0.002,
        r`$2 \times 10^{-5} \times \frac{0.20}{0.10} = 4 \times 10^{-5}$ M.`, "M"),
      mcq("ion.common.r2", r`$\ce{NH4Cl}$ is added to an ammonia solution. $[\ce{OH-}]$:`, ["Increases", "Decreases", "Stays the same", "Doubles"], 1,
        r`$\ce{NH4+}$ is the common ion, so the ionisation of $\ce{NH3}$ is suppressed.`),
    ],
  },

  "ion.buffer": {
    summary: "A weak acid plus its salt (or a weak base plus its salt) resists pH change: pH = pKa + log([salt]/[acid]).",
    idea: r`A **buffer** keeps its pH nearly steady when a little acid or base is added. It needs two partners: something to soak up added $\ce{H+}$ and something to soak up added $\ce{OH-}$.

An **acidic buffer** is a weak acid with its salt (for example $\ce{CH3COOH + CH3COONa}$). Added $\ce{OH-}$ reacts with HA, and added $\ce{H+}$ reacts with $\ce{A-}$. A **basic buffer** is a weak base with its salt (for example $\ce{NH3 + NH4Cl}$).

Taking the log of the common-ion expression gives the **Henderson equation**. When salt and acid are equal, $\text{pH} = \text{p}K_a$. A buffer works well only within about $\text{p}K_a \pm 1$, which is ratios between 1 : 10 and 10 : 1.`,
    equations: [
      { tex: r`\text{pH} = \text{p}K_a + \log\frac{[\text{salt}]}{[\text{acid}]}`, meaning: "Acidic buffer (Henderson equation)." },
      { tex: r`\text{pOH} = \text{p}K_b + \log\frac{[\text{salt}]}{[\text{base}]}`, meaning: "Basic buffer; then pH = 14 − pOH." },
    ],
    example: {
      problem: r`Find the pH of a buffer that is 0.10 M $\ce{CH3COOH}$ and 0.20 M $\ce{CH3COONa}$ (pKa = 4.74).`,
      steps: [
        { why: "It's an acidic buffer, so use Henderson.", work: r`\text{pH} = 4.74 + \log\frac{0.20}{0.10}` },
        { why: "log 2 = 0.301.", work: r`\text{pH} = 4.74 + 0.30 = 5.04` },
      ],
      answer: "pH ≈ 5.04",
    },
    mistakes: [
      "Putting the ratio upside down: it is salt over acid.",
      "Using pKa directly for a basic buffer instead of going through pOH.",
    ],
    diagnostic: num("ion.buffer.d1", "A buffer has equal concentrations of weak acid and its salt; pKa = 4.74. What is its pH?", 4.74, 0.002, r`$\log 1 = 0$, so pH = pKa = 4.74.`),
    check: num("ion.buffer.c1", "Find the pH of a buffer that is 0.10 M HA and 0.010 M NaA (pKa = 5).", 4, 0.002, r`$5 + \log\frac{0.01}{0.1} = 5 - 1 = 4$.`),
    recall: [
      num("ion.buffer.r1", r`Find the pH of 0.20 M $\ce{NH3}$ + 0.20 M $\ce{NH4Cl}$ (pKb = 4.74) at 25 °C.`, 9.26, 0.002,
        r`pOH = 4.74, so pH = 14 − 4.74 = 9.26.`),
      num("ion.buffer.r2", "An acid has pKa = 5. What ratio [salt]/[acid] gives a buffer of pH 6?", 10, 0.002, r`$6 = 5 + \log x \Rightarrow x = 10$.`),
    ],
  },

  "ion.hydrolysis": {
    summary: "Salts of a weak acid or weak base react with water: CH₃COONa is basic, NH₄Cl is acidic, NaCl is neutral.",
    idea: r`Dissolve a salt and its ions may react with water. This is **hydrolysis**, and whether it happens depends on the parent acid and base.

The ion from a **strong** acid or base ($\ce{Cl-}$, $\ce{Na+}$) does nothing, because its conjugate partner is too weak to matter. The ion from a **weak** partner reacts. Acetate takes $\ce{H+}$ from water and leaves $\ce{OH-}$, so $\ce{CH3COONa}$ is **basic**. Ammonium gives $\ce{H+}$ to water, so $\ce{NH4Cl}$ is **acidic**.

The hydrolysis constant is $K_h = K_w/K_a$ (or $K_w/K_b$), straight from the conjugate-pair relation. Solving it like a weak base or weak acid gives the pH formulas. For a salt of a weak acid **and** a weak base, the concentration cancels out.`,
    equations: [
      { tex: r`\text{WA + SB salt: } \text{pH} = 7 + \tfrac{1}{2}\left(\text{p}K_a + \log C\right)`, meaning: r`e.g. $\ce{CH3COONa}$; basic.` },
      { tex: r`\text{SA + WB salt: } \text{pH} = 7 - \tfrac{1}{2}\left(\text{p}K_b + \log C\right)`, meaning: r`e.g. $\ce{NH4Cl}$; acidic.` },
      { tex: r`\text{WA + WB salt: } \text{pH} = 7 + \tfrac{1}{2}\left(\text{p}K_a - \text{p}K_b\right)`, meaning: r`e.g. $\ce{CH3COONH4}$; independent of C.` },
    ],
    example: {
      problem: r`Find the pH of 0.10 M $\ce{CH3COONa}$ (pKa of acetic acid = 4.74).`,
      steps: [
        { why: "It's the salt of a weak acid and a strong base, so the solution is basic. Use the matching formula.", work: r`\text{pH} = 7 + \tfrac{1}{2}\left(4.74 + \log 0.10\right)` },
        { why: "log 0.10 = −1.", work: r`\text{pH} = 7 + \tfrac{1}{2}(3.74) = 8.87` },
      ],
      answer: "pH ≈ 8.87",
    },
    mistakes: [
      "Calling every salt neutral.",
      "Swapping the formulas: an acidic salt must give pH < 7.",
    ],
    diagnostic: mcq("ion.hydrolysis.d1", r`An aqueous solution of $\ce{NH4Cl}$ is:`, ["Acidic", "Basic", "Neutral", "Amphoteric"], 0,
      r`$\ce{NH4+}$ (from the weak base) donates $\ce{H+}$ to water; $\ce{Cl-}$ does nothing.`),
    check: num("ion.hydrolysis.c1", "Find the pH of 0.01 M NaA, where the pKa of HA is 6.", 9, 0.002, r`$7 + \frac{1}{2}(6 + \log 0.01) = 7 + \frac{1}{2}(4) = 9$.`),
    recall: [
      num("ion.hydrolysis.r1", r`Find the pH of 0.10 M $\ce{NH4Cl}$ (pKb of $\ce{NH3}$ = 4.74).`, 5.13, 0.002, r`$7 - \frac{1}{2}(4.74 - 1) = 7 - 1.87 = 5.13$.`),
      num("ion.hydrolysis.r2", r`Find the pH of $\ce{CH3COONH4}$ solution (pKa = 4.76, pKb = 4.75).`, 7.005, 0.002, r`$7 + \frac{1}{2}(4.76 - 4.75) = 7.005 \approx 7.0$.`),
    ],
  },

  "ion.titration": {
    summary: "The equivalence-point pH depends on the salt formed; at half-equivalence pH = pKa; choose an indicator whose range sits in the steep jump.",
    idea: r`In a titration you add base to acid (or acid to base) until they have reacted in exactly the ratio of the equation. That moment is the **equivalence point**. The **end point** is where the indicator changes colour, and a good indicator makes the two coincide.

The pH at equivalence is set by the **salt** formed. Strong acid with strong base gives pH 7. Weak acid with strong base gives a basic salt, so the pH is above 7. Strong acid with weak base gives pH below 7.

For a weak acid, halfway to equivalence, half of HA has become $\ce{A-}$, so the mixture is a buffer with equal amounts. There, **pH = pKa**. Near equivalence the pH jumps sharply, and you choose an indicator whose colour-change range falls inside that jump: **phenolphthalein** (8.3–10) for weak acid with strong base, **methyl orange** (3.1–4.4) for strong acid with weak base.`,
    diagram: "titrationCurve",
    equations: [
      { tex: r`(nMV)_{\text{acid}} = (nMV)_{\text{base}}\ \ \text{at equivalence}`, meaning: "n = number of H⁺ or OH⁻ per formula." },
      { tex: r`\text{half-equivalence (weak acid): } \text{pH} = \text{p}K_a`, meaning: "Equal acid and salt, so Henderson gives pKa." },
    ],
    example: {
      problem: r`50 mL of 0.10 M $\ce{CH3COOH}$ (pKa 4.74) is titrated with 0.10 M NaOH. Find the pH after 25 mL and after 50 mL of base.`,
      steps: [
        { why: "After 25 mL, half the acid is neutralised, so acid and salt are equal: a buffer at pKa.", work: r`\text{pH} = \text{p}K_a = 4.74` },
        { why: "After 50 mL, all 5 mmol of acid has become acetate, now in 100 mL.", work: r`[\ce{CH3COO-}] = \frac{5}{100} = 0.05\ \text{M}` },
        { why: "Only a weak-acid salt is left, so use the hydrolysis formula.", work: r`\text{pH} = 7 + \tfrac{1}{2}\left(4.74 + \log 0.05\right) = 7 + \tfrac{1}{2}(3.44) = 8.72` },
      ],
      answer: "pH 4.74 at 25 mL; pH ≈ 8.72 at equivalence",
    },
    mistakes: [
      "Assuming the pH at equivalence is always 7.",
      "Forgetting the volume change: concentrations after mixing use the total volume.",
    ],
    diagnostic: mcq("ion.titration.d1", "Which indicator suits titrating a weak acid with a strong base?",
      ["Methyl orange (3.1–4.4)", "Phenolphthalein (8.3–10)", "Either works equally", "No indicator works"], 1,
      "The equivalence point is basic, and the steep jump lies around pH 7–11. Phenolphthalein changes colour inside it."),
    check: num("ion.titration.c1", "A weak acid (pKa 4.2) is titrated with NaOH. What is the pH at half-equivalence?", 4.2, 0.002, "At half-equivalence, pH = pKa = 4.2."),
    recall: [
      mcq("ion.titration.r1", r`The pH at the equivalence point of $\ce{NH3}$ titrated with HCl is:`, ["Exactly 7", "Below 7", "Above 7", "Exactly 14"], 1,
        r`The salt $\ce{NH4Cl}$ is acidic.`),
      num("ion.titration.r2", "What volume of 0.10 M NaOH neutralises 20 mL of 0.15 M HCl?", 30, 0.002, r`$V = \frac{0.15 \times 20}{0.10} = 30$ mL.`, "mL"),
    ],
  },

  "ion.ksp": {
    summary: "For a sparingly soluble salt, Ksp = product of ion concentrations; relate Ksp to solubility s by the formula type.",
    idea: r`Salts like AgCl or $\ce{CaF2}$ dissolve only very slightly. In a saturated solution, the solid is in equilibrium with its ions, and the equilibrium constant (the solid is left out) is the **solubility product**, $K_{sp}$.

If $s$ is the **molar solubility** (moles of salt dissolved per litre), each ion's concentration is $s$ times its subscript. For AgCl, $K_{sp} = s \cdot s = s^{2}$. For $\ce{CaF2}$, the ions are $s$ and $2s$, so $K_{sp} = s(2s)^{2} = 4s^{3}$.

Careful: you can compare solubilities by comparing $K_{sp}$ values **only for salts of the same formula type**. Otherwise, calculate $s$ for each.`,
    equations: [
      { tex: r`\mathrm{A}_x\mathrm{B}_y(\mathrm{s}) \rightleftharpoons x\,\mathrm{A}^{y+} + y\,\mathrm{B}^{x-}, \qquad K_{sp} = [\mathrm{A}^{y+}]^{x}\,[\mathrm{B}^{x-}]^{y}`, meaning: "Saturated solution." },
      { tex: r`\text{AB: } K_{sp} = s^{2} \qquad \text{AB}_2 \text{ or A}_2\text{B: } K_{sp} = 4s^{3} \qquad \text{AB}_3: K_{sp} = 27s^{4}`, meaning: "s in mol L⁻¹." },
    ],
    example: {
      problem: r`$K_{sp}$ of $\ce{CaF2}$ is $3.2 \times 10^{-11}$. Find its molar solubility.`,
      steps: [
        { why: r`Each $\ce{CaF2}$ gives one $\ce{Ca^2+}$ and two $\ce{F-}$, so the ions are $s$ and $2s$.`, work: r`K_{sp} = s(2s)^{2} = 4s^{3}` },
        { why: "Solve for s.", work: r`s^{3} = \frac{3.2 \times 10^{-11}}{4} = 8 \times 10^{-12} \;\Rightarrow\; s = 2 \times 10^{-4}\ \text{M}` },
      ],
      answer: r`$s = 2 \times 10^{-4}$ mol L⁻¹`,
    },
    mistakes: [
      r`Writing $K_{sp} = s \cdot 2s$ and forgetting to square the $2s$.`,
      "Comparing Ksp values of AB and AB₂ salts directly to rank their solubility.",
    ],
    diagnostic: mcq("ion.ksp.d1", r`What is $K_{sp}$ of $\ce{Ag2CrO4}$ in terms of its solubility $s$?`,
      [r`$s^{2}$`, r`$2s^{2}$`, r`$4s^{3}$`, r`$27s^{4}$`], 2, r`$[\ce{Ag+}] = 2s$ and $[\ce{CrO4^2-}] = s$, so $(2s)^{2}s = 4s^{3}$.`),
    check: num("ion.ksp.c1", r`An AB-type salt has $K_{sp} = 1 \times 10^{-10}$. What is its molar solubility?`, 1e-5, 0.002, r`$s = \sqrt{10^{-10}} = 10^{-5}$ M.`, "M"),
    recall: [
      num("ion.ksp.r1", r`$\ce{MX2}$ has molar solubility $1 \times 10^{-3}$ M. Find $K_{sp}$.`, 4e-9, 0.002, r`$4s^{3} = 4 \times 10^{-9}$.`),
      num("ion.ksp.r2", r`$K_{sp}$ of $\ce{PbI2}$ is $3.2 \times 10^{-8}$. Find its molar solubility.`, 2e-3, 0.002, r`$s^{3} = 8 \times 10^{-9} \Rightarrow s = 2 \times 10^{-3}$ M.`, "M"),
    ],
  },

  "ion.precip": {
    summary: "A precipitate forms when the ionic product exceeds Ksp; a common ion lowers solubility to about Ksp/[common ion].",
    idea: r`To predict whether mixing two solutions gives a precipitate, calculate the **ionic product** $Q_{sp}$, which has the same form as $K_{sp}$, using the concentrations **just after mixing** (remember the dilution). This is the $Q$ versus $K$ idea again. If $Q_{sp} > K_{sp}$, the solution is supersaturated and a precipitate forms. If $Q_{sp} \le K_{sp}$, nothing precipitates.

A **common ion** makes a salt less soluble. AgCl dissolves far less in NaCl solution than in pure water, because $[\ce{Cl-}]$ is already high. Since $s$ is tiny compared with the added ion, $s \approx K_{sp}/[\text{common ion}]$, raised to the correct power where needed.

This is the basis of selective precipitation in salt analysis.`,
    equations: [
      { tex: r`Q_{sp} > K_{sp} \Rightarrow \text{precipitate}, \qquad Q_{sp} \le K_{sp} \Rightarrow \text{no precipitate}`, meaning: "Use concentrations after mixing." },
      { tex: r`\text{AgCl in } c\ \text{M NaCl: } s \approx \frac{K_{sp}}{c}`, meaning: "Common-ion solubility (s ≪ c)." },
    ],
    example: {
      problem: r`Find the solubility of AgCl ($K_{sp} = 1.8 \times 10^{-10}$) in 0.10 M NaCl.`,
      steps: [
        { why: r`$[\ce{Cl-}]$ is essentially 0.10 M from NaCl, and $[\ce{Ag+}] = s$.`, work: r`K_{sp} = s \times 0.10` },
        { why: "Solve for s.", work: r`s = \frac{1.8 \times 10^{-10}}{0.10} = 1.8 \times 10^{-9}\ \text{M}` },
      ],
      answer: r`$1.8 \times 10^{-9}$ M (compared with $1.34 \times 10^{-5}$ M in pure water)`,
    },
    mistakes: [
      "Using the concentrations from before mixing.",
      "Forgetting to square the common-ion concentration for salts like Mg(OH)₂.",
    ],
    diagnostic: mcq("ion.precip.d1", "If the ionic product of a salt exceeds its Ksp:",
      ["The salt dissolves more", "A precipitate forms", "Nothing happens", "Ksp increases"], 1, "The solution is supersaturated, so the excess comes out as solid."),
    check: num("ion.precip.c1", r`Find the solubility of AgCl ($K_{sp} = 1 \times 10^{-10}$) in 0.01 M NaCl.`, 1e-8, 0.002, r`$\frac{10^{-10}}{10^{-2}} = 10^{-8}$ M.`, "M"),
    recall: [
      mcq("ion.precip.r1", r`Equal volumes of $2 \times 10^{-4}$ M $\ce{AgNO3}$ and $2 \times 10^{-4}$ M NaCl are mixed ($K_{sp}$ of AgCl = $1.8 \times 10^{-10}$). Does a precipitate form?`,
        ["Yes", "No", "Only if heated", "It can't be decided"], 0,
        r`After mixing, each is $10^{-4}$ M, so $Q = 10^{-8} > 1.8 \times 10^{-10}$. A precipitate forms.`),
      num("ion.precip.r2", r`$K_{sp}$ of $\ce{Mg(OH)2}$ is $1 \times 10^{-11}$. Find its solubility in a solution where $[\ce{OH-}] = 10^{-3}$ M.`, 1e-5, 0.002,
        r`$s = \frac{K_{sp}}{[\ce{OH-}]^{2}} = \frac{10^{-11}}{10^{-6}} = 10^{-5}$ M.`, "M"),
    ],
  },
};
