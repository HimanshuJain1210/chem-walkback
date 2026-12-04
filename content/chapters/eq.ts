import type { ChapterContent } from "@/lib/types";
import { r, num, mcq } from "../helpers";

export const eq: ChapterContent = {
  "eq.dynamic": {
    summary: "At equilibrium the forward and backward rates are equal; concentrations stay constant but are not necessarily equal.",
    idea: r`Many reactions can run both ways. In a closed flask, $\ce{N2O4}$ breaks into $\ce{NO2}$, and $\ce{NO2}$ also joins back into $\ce{N2O4}$. At first the forward reaction is fast because there is lots of reactant. As products build up, the backward reaction speeds up.

Eventually the two rates become **equal**. From then on, every molecule that reacts forward is replaced by one reacting backward, so the **concentrations stop changing**. That is chemical equilibrium.

Two points students often miss. Equilibrium is **dynamic**: both reactions keep running, they just balance. And "constant" does not mean "equal". At equilibrium the amounts of reactant and product can be very different. The same equilibrium can also be reached starting from either side.`,
    diagram: "approachEq",
    equations: [
      { tex: r`\ce{N2O4(g) <=> 2NO2(g)}`, meaning: "The double arrow shows a reversible reaction." },
      { tex: r`\text{At equilibrium: } \; r_{\text{forward}} = r_{\text{backward}}`, meaning: "Rates equal, so concentrations stay constant." },
    ],
    example: {
      problem: r`0.10 mol of $\ce{N2O4}$ is placed in a 1 L flask. At equilibrium, 0.06 mol of $\ce{N2O4}$ remains. How much $\ce{NO2}$ is present?`,
      steps: [
        { why: r`Find how much $\ce{N2O4}$ reacted.`, work: r`0.10 - 0.06 = 0.04\ \text{mol}` },
        { why: r`Each $\ce{N2O4}$ gives two $\ce{NO2}$, so use the 1 : 2 ratio.`, work: r`n(\ce{NO2}) = 2 \times 0.04 = 0.08\ \text{mol}` },
      ],
      answer: r`0.08 mol of $\ce{NO2}$`,
    },
    mistakes: [
      "Thinking the reaction stops at equilibrium.",
      "Assuming reactant and product concentrations are equal at equilibrium.",
    ],
    diagnostic: mcq("eq.dynamic.d1", "Which statement is true at chemical equilibrium?",
      ["Reactant and product concentrations are equal", "Both reactions have stopped", "The forward and backward rates are equal", "Only products are present"], 2,
      "Both reactions continue at equal rates, which is why the concentrations stay constant."),
    check: mcq("eq.dynamic.c1", r`Radioactive iodine is added to an equilibrium mixture of $\ce{H2 + I2 <=> 2HI}$. Some time later, where is the radioactivity found?`,
      [r`Only in $\ce{I2}$`, r`In both $\ce{I2}$ and $\ce{HI}$`, r`Only in $\ce{HI}$`, r`Only in $\ce{H2}$`], 1,
      r`The reactions never stop, so labelled iodine moves into $\ce{HI}$ and back out again. This is direct evidence that equilibrium is dynamic.`),
    recall: [
      mcq("eq.dynamic.r1", "A given equilibrium state can be reached:",
        ["Only by starting from the reactants", "Only by starting from the products", "From either direction", "Only with a catalyst"], 2,
        "Starting from either side gives the same equilibrium composition, at the same temperature."),
      num("eq.dynamic.r2", r`1.0 mol of A is placed in a 1 L flask: $\ce{A <=> 2B}$. At equilibrium 0.3 mol of A has reacted. What is [B]?`, 0.6, 0.002,
        r`$2 \times 0.3 = 0.6$ M.`, "M"),
    ],
  },

  "eq.kc": {
    summary: "Kc = [products]^coefficients / [reactants]^coefficients; pure solids and liquids are left out.",
    idea: r`At equilibrium, one particular ratio of concentrations always comes out the same at a given temperature, no matter where you started. That ratio is the **equilibrium constant**, $K_c$.

To write it, put the products on top and the reactants below, with each concentration raised to the power of its coefficient in the balanced equation. **Pure solids and pure liquids are left out**, because their "concentration" doesn't change.

$K_c$ changes **only with temperature**. A large $K_c$ (say $10^{5}$) means the equilibrium lies far towards products. A small $K_c$ (say $10^{-5}$) means very little product forms.`,
    equations: [
      { tex: r`a\ce{A} + b\ce{B} \ce{<=>} c\ce{C} + d\ce{D} \qquad K_c = \frac{[\ce{C}]^{c}[\ce{D}]^{d}}{[\ce{A}]^{a}[\ce{B}]^{b}}`, meaning: "Equilibrium concentrations in mol L⁻¹." },
      { tex: r`\ce{CaCO3(s) <=> CaO(s) + CO2(g)} \qquad K_c = [\ce{CO2}]`, meaning: "Solids are omitted." },
    ],
    example: {
      problem: r`For $\ce{H2 + I2 <=> 2HI}$, the equilibrium concentrations are $[\ce{H2}] = [\ce{I2}] = 0.10$ M and $[\ce{HI}] = 0.80$ M. Find $K_c$.`,
      steps: [
        { why: r`Write the expression, with $\ce{HI}$ squared because its coefficient is 2.`, work: r`K_c = \frac{[\ce{HI}]^{2}}{[\ce{H2}][\ce{I2}]}` },
        { why: "Substitute the equilibrium values.", work: r`K_c = \frac{(0.80)^{2}}{(0.10)(0.10)} = \frac{0.64}{0.010} = 64` },
      ],
      answer: r`$K_c = 64$`,
    },
    mistakes: [
      "Forgetting to raise concentrations to the power of their coefficients.",
      "Including solids or the solvent water in the expression.",
    ],
    diagnostic: mcq("eq.kc.d1", r`What is $K_c$ for $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$?`,
      [r`$\frac{[\ce{CaO}][\ce{CO2}]}{[\ce{CaCO3}]}$`, r`$[\ce{CO2}]$`, r`$\frac{1}{[\ce{CO2}]}$`, r`$[\ce{CaO}][\ce{CO2}]$`], 1,
      r`Both solids are omitted, which leaves $K_c = [\ce{CO2}]$.`),
    check: num("eq.kc.c1", r`For $\ce{N2O4 <=> 2NO2}$, the equilibrium concentrations are $[\ce{N2O4}] = 0.20$ M and $[\ce{NO2}] = 0.040$ M. Find $K_c$.`, 0.008, 0.002,
      r`$K_c = \frac{(0.040)^{2}}{0.20} = \frac{0.0016}{0.20} = 0.0080$.`),
    recall: [
      num("eq.kc.r1", r`For $\ce{2SO2 + O2 <=> 2SO3}$: $[\ce{SO2}] = 0.20$, $[\ce{O2}] = 0.10$, $[\ce{SO3}] = 0.40$ M. Find $K_c$.`, 40, 0.002,
        r`$\frac{(0.40)^{2}}{(0.20)^{2}(0.10)} = \frac{0.16}{0.004} = 40$.`),
      mcq("eq.kc.r2", "The value of an equilibrium constant changes when you change:",
        ["Concentration", "Pressure", "Temperature", "The catalyst used"], 2,
        "K depends only on temperature. The other changes shift the position of equilibrium, but K stays the same."),
    ],
  },

  "eq.kp": {
    summary: "For gases, Kp uses partial pressures; Kp = Kc(RT)^Δn, where Δn counts gaseous moles.",
    idea: r`For gas reactions it is often easier to measure **partial pressures** than concentrations. Writing the equilibrium constant with partial pressures gives $K_p$.

Because $p = \frac{n}{V}RT = [\text{gas}]\,RT$ for an ideal gas, every concentration in $K_c$ becomes a pressure divided by $RT$. That gives the link $K_p = K_c(RT)^{\Delta n}$, where $\Delta n$ is **moles of gaseous products minus moles of gaseous reactants**.

When $\Delta n = 0$, as in $\ce{H2 + I2 <=> 2HI}$, the two constants are equal. Use $R = 0.0821$ L atm mol⁻¹ K⁻¹ so that pressures come out in atm.`,
    equations: [
      { tex: r`K_p = \frac{p_{\ce{C}}^{\,c}\, p_{\ce{D}}^{\,d}}{p_{\ce{A}}^{\,a}\, p_{\ce{B}}^{\,b}}`, meaning: "Partial pressures at equilibrium." },
      { tex: r`K_p = K_c\,(RT)^{\Delta n_g}, \qquad \Delta n_g = n_{\text{gas, products}} - n_{\text{gas, reactants}}`, meaning: "R = 0.0821 L atm mol⁻¹ K⁻¹." },
    ],
    example: {
      problem: r`For $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$, $K_c = 0.040$ at 500 K. Find $K_p$.`,
      steps: [
        { why: "Count the gaseous moles on each side.", work: r`\Delta n_g = 2 - 1 = 1` },
        { why: "Apply the relation.", work: r`K_p = 0.040 \times (0.0821 \times 500)^{1} = 0.040 \times 41.05 = 1.64` },
      ],
      answer: r`$K_p \approx 1.64$`,
    },
    mistakes: [
      "Counting solids or liquids in Δn.",
      "Using R = 8.314 when the pressures are in atm.",
    ],
    diagnostic: num("eq.kp.d1", r`What is $\Delta n_g$ for $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$?`, -2, 0.001, r`$2 - (1 + 3) = -2$.`),
    check: mcq("eq.kp.c1", r`For which reaction is $K_p = K_c$?`,
      [r`$\ce{N2 + 3H2 <=> 2NH3}$`, r`$\ce{H2 + I2 <=> 2HI}$`, r`$\ce{PCl5 <=> PCl3 + Cl2}$`, r`$\ce{2SO2 + O2 <=> 2SO3}$`], 1,
      r`For $\ce{H2 + I2 <=> 2HI}$, $\Delta n_g = 2 - 2 = 0$, so $(RT)^{0} = 1$.`),
    recall: [
      num("eq.kp.r1", r`For $\ce{N2O4(g) <=> 2NO2(g)}$ at equilibrium, $p_{\ce{N2O4}} = 0.5$ atm and $p_{\ce{NO2}} = 1.0$ atm. Find $K_p$.`, 2, 0.002,
        r`$K_p = \frac{(1.0)^{2}}{0.5} = 2.0$ atm.`, "atm"),
      num("eq.kp.r2", r`For $\ce{N2 + 3H2 <=> 2NH3}$, $K_c = 0.50$ at 500 K. Find $K_p$.`, 2.967e-4, 0.01,
        r`$\Delta n = -2$: $K_p = \frac{0.50}{(0.0821 \times 500)^{2}} = \frac{0.50}{1685} = 2.97 \times 10^{-4}$.`),
    ],
  },

  "eq.manip": {
    summary: "Reverse → 1/K; multiply the equation by n → Kⁿ; add equations → multiply the K values.",
    idea: r`The value of $K$ belongs to an equation **exactly as written**. If you rewrite the equation, $K$ changes in a predictable way, and this follows straight from how the expression is built.

**Reversing** the equation swaps the top and bottom of the expression, so the new constant is $1/K$. **Multiplying** every coefficient by $n$ raises every concentration term to an extra power $n$, so the constant becomes $K^{n}$. Halving the equation gives $\sqrt{K}$. **Adding** two equations multiplies their expressions, so the constants multiply.

This lets you find $K$ for a new reaction by building it from reactions whose $K$ you already know.`,
    equations: [
      { tex: r`\text{reverse: } K' = \frac{1}{K} \qquad \text{multiply by } n: K' = K^{n}`, meaning: r`Halving the equation gives $K' = \sqrt{K}$.` },
      { tex: r`\text{(1) + (2)}: \quad K = K_1 \times K_2`, meaning: "Adding equations multiplies the constants." },
    ],
    example: {
      problem: r`$\ce{A <=> B}$ has $K_1 = 4$ and $\ce{B <=> C}$ has $K_2 = 0.5$. Find $K$ for $\ce{C <=> A}$.`,
      steps: [
        { why: "Add the two equations to get A ⇌ C.", work: r`K_{\ce{A <=> C}} = 4 \times 0.5 = 2` },
        { why: "The required reaction is the reverse.", work: r`K_{\ce{C <=> A}} = \frac{1}{2} = 0.5` },
      ],
      answer: r`$K = 0.5$`,
    },
    mistakes: [
      "Adding K values instead of multiplying them when equations are added.",
      "Multiplying K by n instead of raising it to the power n.",
    ],
    diagnostic: num("eq.manip.d1", r`$K = 4$ for $\ce{N2 + 3H2 <=> 2NH3}$. What is $K$ for $\ce{2NH3 <=> N2 + 3H2}$?`, 0.25, 0.002,
      r`Reversing gives $\frac{1}{4} = 0.25$.`),
    check: num("eq.manip.c1", r`$K = 4$ for $\ce{N2 + 3H2 <=> 2NH3}$. What is $K$ for $\ce{1/2N2 + 3/2H2 <=> NH3}$?`, 2, 0.002,
      r`Halving the equation gives $\sqrt{4} = 2$.`),
    recall: [
      num("eq.manip.r1", r`$\ce{A <=> B}$ has $K_1 = 10$ and $\ce{B <=> C}$ has $K_2 = 0.2$. Find $K$ for $\ce{A <=> C}$.`, 2, 0.002, r`$10 \times 0.2 = 2$.`),
      num("eq.manip.r2", r`$K = 3$ for $\ce{A <=> B}$. Find $K$ for $\ce{2A <=> 2B}$.`, 9, 0.002, r`$3^{2} = 9$.`),
    ],
  },

  "eq.qk": {
    summary: "Compare Q (now) with K (at equilibrium): Q < K goes forward, Q > K goes backward.",
    idea: r`The **reaction quotient** $Q$ has exactly the same form as $K$, but you put in the concentrations **right now**, which may not be at equilibrium.

Comparing $Q$ with $K$ tells you which way the reaction will move to reach equilibrium. If $Q < K$, there is "too little product" for equilibrium, so the reaction goes **forward**. If $Q > K$, there is too much product, so it goes **backward**. If $Q = K$, the system is already at equilibrium.

This one comparison is the engine behind Le Chatelier's principle, precipitation in $K_{sp}$ problems, and even the Nernst equation.`,
    diagram: "qVsK",
    equations: [
      { tex: r`Q_c = \frac{[\ce{C}]^{c}[\ce{D}]^{d}}{[\ce{A}]^{a}[\ce{B}]^{b}}\ \ \text{(any moment)}`, meaning: "Same form as K." },
      { tex: r`Q < K \Rightarrow \text{forward}; \quad Q > K \Rightarrow \text{backward}; \quad Q = K \Rightarrow \text{at equilibrium}`, meaning: "The direction of net change." },
    ],
    example: {
      problem: r`For $\ce{H2 + I2 <=> 2HI}$, $K_c = 50$. A mixture has $[\ce{H2}] = [\ce{I2}] = 0.10$ M and $[\ce{HI}] = 0.50$ M. Which way will it shift?`,
      steps: [
        { why: "Calculate Q with the current concentrations.", work: r`Q = \frac{(0.50)^{2}}{(0.10)(0.10)} = \frac{0.25}{0.010} = 25` },
        { why: "Compare Q with K.", work: r`Q = 25 < K = 50 \;\Rightarrow\; \text{more HI forms (forward)}` },
      ],
      answer: "Forward, forming more HI",
    },
    mistakes: [
      "Reversing the rule. Remember: when Q is too small, the system makes more product.",
      "Using initial amounts in moles instead of concentrations when the volume is not 1 L.",
    ],
    diagnostic: mcq("eq.qk.d1", "If Q > K for a reaction mixture, the reaction will:",
      ["Move forward", "Move backward", "Stay as it is", "Stop completely"], 1,
      "There is more product than equilibrium allows, so the backward reaction wins until Q falls to K."),
    check: mcq("eq.qk.c1", r`For $\ce{N2O4 <=> 2NO2}$, $K_c = 0.008$. A mixture has $[\ce{N2O4}] = 0.50$ M and $[\ce{NO2}] = 0.10$ M. What happens?`,
      [r`More $\ce{NO2}$ forms`, r`More $\ce{N2O4}$ forms`, "It is already at equilibrium", "It can't be decided"], 1,
      r`$Q = \frac{(0.10)^{2}}{0.50} = 0.02 > 0.008$, so the reaction shifts backward and forms $\ce{N2O4}$.`),
    recall: [
      num("eq.qk.r1", r`For $\ce{2SO2 + O2 <=> 2SO3}$, a mixture has $[\ce{SO2}] = 0.10$, $[\ce{O2}] = 0.50$ and $[\ce{SO3}] = 0.20$ M. Find $Q$.`, 8, 0.002,
        r`$Q = \frac{(0.20)^{2}}{(0.10)^{2}(0.50)} = \frac{0.04}{0.005} = 8$.`),
      mcq("eq.qk.r2", r`For the same mixture ($Q = 8$), $K_c = 40$. Which way does the reaction go?`,
        ["Forward", "Backward", "No change", "It depends on pressure"], 0, "Q < K, so the reaction moves forward."),
    ],
  },

  "eq.ice": {
    summary: "Initial – Change – Equilibrium tables turn K into equilibrium concentrations.",
    idea: r`To find equilibrium concentrations from $K$, organise the problem in an **ICE table**: the **I**nitial amounts, the **C**hange as the reaction proceeds, and the **E**quilibrium amounts.

Let the amount of reactant that reacts be $x$. The changes then follow the **coefficients** exactly. If $\ce{A}$ loses $x$, then $\ce{2B}$ gains $2x$. Write the equilibrium row, substitute it into the $K$ expression, and solve for $x$.

Look for shortcuts. If both sides of the equation can be square-rooted (a perfect square), do that. If $K$ is small, use the small-x approximation and then check it.`,
    equations: [
      { tex: r`\begin{array}{c|ccc} & \ce{H2} & \ce{I2} & \ce{2HI} \\ \hline \text{I} & c & c & 0 \\ \text{C} & -x & -x & +2x \\ \text{E} & c-x & c-x & 2x \end{array}`, meaning: "Changes follow the coefficients." },
    ],
    example: {
      problem: r`1.0 mol each of $\ce{H2}$ and $\ce{I2}$ are placed in a 1 L flask. $K_c = 64$ for $\ce{H2 + I2 <=> 2HI}$. Find $[\ce{HI}]$ at equilibrium.`,
      steps: [
        { why: "Set up the equilibrium row: H₂ and I₂ are 1 − x each, HI is 2x.", work: r`K_c = \frac{(2x)^{2}}{(1 - x)^{2}} = 64` },
        { why: "Both sides are perfect squares, so take the square root.", work: r`\frac{2x}{1 - x} = 8` },
        { why: "Solve the linear equation.", work: r`2x = 8 - 8x \;\Rightarrow\; x = 0.80` },
        { why: "Use the equilibrium row.", work: r`[\ce{HI}] = 2x = 1.6\ \text{M}` },
      ],
      answer: r`$[\ce{HI}] = 1.6$ M`,
    },
    mistakes: [
      "Putting x in the HI column when the coefficient means it should be 2x.",
      "Substituting initial values into K instead of equilibrium values.",
    ],
    diagnostic: num("eq.ice.d1", r`For $\ce{A <=> B}$, $K = 4$. Starting with $[\ce{A}] = 1.0$ M and no B, find $[\ce{B}]$ at equilibrium.`, 0.8, 0.002,
      r`$\frac{x}{1 - x} = 4 \Rightarrow x = 0.8$ M.`, "M"),
    check: num("eq.ice.c1", r`For $\ce{H2 + I2 <=> 2HI}$, $K_c = 4$. Starting with 0.50 M each of $\ce{H2}$ and $\ce{I2}$, find $[\ce{HI}]$ at equilibrium.`, 0.5, 0.002,
      r`$\frac{2x}{0.5 - x} = 2 \Rightarrow 2x = 1 - 2x \Rightarrow x = 0.25$, so $[\ce{HI}] = 0.50$ M.`, "M"),
    recall: [
      num("eq.ice.r1", r`For $\ce{A + B <=> C + D}$, $K = 9$. Starting with 1.0 M each of A and B, find $[\ce{C}]$ at equilibrium.`, 0.75, 0.002,
        r`$\frac{x^{2}}{(1 - x)^{2}} = 9 \Rightarrow \frac{x}{1 - x} = 3 \Rightarrow x = 0.75$ M.`, "M"),
      num("eq.ice.r2", r`For $\ce{PCl5 <=> PCl3 + Cl2}$, $K_c = 0.010$. Starting with 0.10 M $\ce{PCl5}$, find $[\ce{Cl2}]$ exactly (without the approximation).`, 0.02702, 0.01,
        r`$\frac{x^{2}}{0.1 - x} = 0.01 \Rightarrow x^{2} + 0.01x - 0.001 = 0 \Rightarrow x = \frac{-0.01 + \sqrt{0.0041}}{2} = 0.0270$ M.`, "M"),
    ],
  },

  "eq.alpha": {
    summary: "α = fraction dissociated; total moles become n(1 + α) for A ⇌ B + C; Kp from α and total pressure.",
    idea: r`For a gas that splits up, like $\ce{PCl5 <=> PCl3 + Cl2}$, it's convenient to describe how far the reaction goes with the **degree of dissociation** $\alpha$: the fraction of the starting moles that has dissociated.

Start with 1 mol. At equilibrium you have $1 - \alpha$ mol of $\ce{PCl5}$ and $\alpha$ mol each of $\ce{PCl3}$ and $\ce{Cl2}$, so the **total is $1 + \alpha$**. Each partial pressure is its mole fraction times the total pressure $P$. Substituting into $K_p$ gives a neat formula.

Because dissociation increases the number of moles, the average molar mass of the mixture falls. Its **vapour density** therefore drops, and that drop can be used to find $\alpha$.`,
    equations: [
      { tex: r`\ce{PCl5 <=> PCl3 + Cl2}: \quad K_p = \frac{\alpha^{2} P}{1 - \alpha^{2}}`, meaning: "Moles at equilibrium: (1 − α), α, α; total (1 + α)." },
      { tex: r`\ce{N2O4 <=> 2NO2}: \quad K_p = \frac{4\alpha^{2} P}{1 - \alpha^{2}}`, meaning: "Moles at equilibrium: (1 − α), 2α; total (1 + α)." },
      { tex: r`\alpha = \frac{D - d}{d}\ \ \text{(one molecule} \to \text{two)}`, meaning: "D = theoretical vapour density, d = observed vapour density." },
    ],
    example: {
      problem: r`$\ce{PCl5}$ is 50% dissociated at a total pressure of 2 atm. Find $K_p$.`,
      steps: [
        { why: "Start from the formula for this type of reaction.", work: r`K_p = \frac{\alpha^{2} P}{1 - \alpha^{2}}` },
        { why: "Substitute α = 0.5 and P = 2 atm.", work: r`K_p = \frac{(0.25)(2)}{1 - 0.25} = \frac{0.5}{0.75} = 0.667\ \text{atm}` },
      ],
      answer: r`$K_p \approx 0.667$ atm`,
    },
    mistakes: [
      "Taking the total moles as 1 instead of 1 + α.",
      r`Using the $\ce{PCl5}$ formula for $\ce{N2O4}$, where one molecule gives 2 of the same kind.`,
    ],
    diagnostic: num("eq.alpha.d1", r`1 mol of $\ce{PCl5}$ is 40% dissociated. What is the total number of moles at equilibrium?`, 1.4, 0.002,
      r`$(1 - 0.4) + 0.4 + 0.4 = 1.4$ mol.`, "mol"),
    check: num("eq.alpha.c1", r`$\ce{PCl5}$ is 20% dissociated at a total pressure of 1 atm. Find $K_p$.`, 0.041667, 0.005,
      r`$\frac{(0.2)^{2} \times 1}{1 - 0.04} = \frac{0.04}{0.96} = 0.0417$ atm.`, "atm"),
    recall: [
      num("eq.alpha.r1", r`The vapour density of an equilibrium mixture of $\ce{N2O4}$ and $\ce{NO2}$ is 30. The vapour density of pure $\ce{N2O4}$ is 46. Find $\alpha$.`, 0.5333, 0.005,
        r`$\alpha = \frac{46 - 30}{30} = 0.533$.`),
      num("eq.alpha.r2", r`For $\ce{N2O4 <=> 2NO2}$, $\alpha = 0.5$ at $P = 1$ atm. Find $K_p$.`, 1.3333, 0.005,
        r`$\frac{4(0.25)(1)}{1 - 0.25} = \frac{1}{0.75} = 1.33$ atm.`, "atm"),
    ],
  },

  "eq.lechat": {
    summary: "A disturbed equilibrium shifts to partly undo the disturbance; a catalyst doesn't shift it.",
    idea: r`**Le Chatelier's principle**: if you disturb a system at equilibrium, it shifts in the direction that partly cancels the disturbance. Underneath, it's just $Q$ versus $K$.

**Concentration**: adding a reactant (or removing a product) makes $Q < K$, so the reaction goes forward. **Pressure** (by compressing): the equilibrium shifts towards the side with **fewer moles of gas**. If both sides have the same number of gas moles, nothing changes. **Inert gas**: at constant volume, there is no effect, because the partial pressures don't change. At constant pressure, the volume grows, so the equilibrium shifts towards **more** gas moles. **Catalyst**: no shift at all; equilibrium is just reached faster.

Temperature is different: it changes the value of $K$ itself (next concept).`,
    equations: [
      { tex: r`\ce{N2(g) + 3H2(g) <=> 2NH3(g)} \quad (4 \text{ mol gas} \to 2 \text{ mol gas})`, meaning: "Higher pressure favours NH₃." },
    ],
    example: {
      problem: r`For $\ce{N2 + 3H2 <=> 2NH3}$, predict the effect of (a) increasing pressure, (b) removing $\ce{NH3}$, (c) adding He at constant volume.`,
      steps: [
        { why: "(a) Compressing favours the side with fewer gas moles: 2 on the right against 4 on the left.", work: r`\text{shifts forward}` },
        { why: r`(b) Removing product makes $Q < K$.`, work: r`\text{shifts forward}` },
        { why: "(c) At constant volume, the partial pressures of the reacting gases don't change.", work: r`\text{no shift}` },
      ],
      answer: "(a) forward, (b) forward, (c) no shift",
    },
    mistakes: [
      "Saying a catalyst shifts the equilibrium. It only makes it arrive sooner.",
      "Treating inert gas at constant volume the same as at constant pressure.",
    ],
    diagnostic: mcq("eq.lechat.d1", r`What is the effect of increasing pressure on $\ce{N2 + 3H2 <=> 2NH3}$?`,
      ["Shifts forward", "Shifts backward", "No effect", "Changes K"], 0, "The right side has fewer gas moles (2 against 4)."),
    check: mcq("eq.lechat.c1", "Adding a catalyst to a system at equilibrium:",
      ["Shifts it forward", "Shifts it backward", "Does not shift it", "Increases K"], 2,
      "A catalyst speeds up the forward and backward reactions equally, so the position doesn't change."),
    recall: [
      mcq("eq.lechat.r1", r`Inert gas is added at constant pressure to $\ce{PCl5 <=> PCl3 + Cl2}$. The equilibrium:`,
        ["Shifts forward", "Shifts backward", "Doesn't shift", "Stops"], 0,
        "At constant pressure the volume increases, which favours the side with more gas moles (2 against 1)."),
      mcq("eq.lechat.r2", r`What is the effect of increasing pressure on $\ce{H2 + I2 <=> 2HI}$?`,
        ["Shifts forward", "Shifts backward", "No shift", "Decreases K"], 2, "Both sides have 2 mol of gas."),
    ],
  },

  "eq.temp": {
    summary: "Raising temperature increases K for endothermic reactions and decreases K for exothermic ones.",
    idea: r`Temperature is the only change that alters the **value** of $K$.

Treat heat as if it were a reactant or a product. For an **endothermic** reaction (ΔH > 0), heat is on the reactant side. Raising the temperature "adds" heat, so the reaction moves forward and **K increases**. For an **exothermic** reaction (ΔH < 0), heat is a product. Raising the temperature pushes the reaction backward, so **K decreases**.

The van't Hoff equation puts numbers on this, linking two K values at two temperatures.`,
    equations: [
      { tex: r`\log\frac{K_2}{K_1} = \frac{\Delta H^{\circ}}{2.303R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)`, meaning: "van't Hoff equation; R = 8.314 J mol⁻¹ K⁻¹." },
    ],
    example: {
      problem: r`For a reaction, $\dfrac{\Delta H^{\circ}}{2.303R} = 3000$ K and $K = 10$ at 300 K. Find $K$ at 400 K.`,
      steps: [
        { why: "Evaluate the temperature term.", work: r`\frac{1}{300} - \frac{1}{400} = \frac{1}{1200} = 8.33 \times 10^{-4}\ \text{K}^{-1}` },
        { why: "Multiply by 3000 K to get the log of the ratio.", work: r`\log\frac{K_2}{K_1} = 3000 \times 8.33 \times 10^{-4} = 2.5` },
        { why: "Take the antilog. ΔH is positive, so K should rise, and it does.", work: r`K_2 = 10 \times 10^{2.5} = 10 \times 316 = 3.16 \times 10^{3}` },
      ],
      answer: r`$K \approx 3.2 \times 10^{3}$ at 400 K`,
    },
    mistakes: [
      "Thinking temperature only shifts the position of equilibrium. It changes K itself.",
      "Getting the sign the wrong way round for exothermic reactions.",
    ],
    diagnostic: mcq("eq.temp.d1", "For an exothermic reaction, raising the temperature:",
      ["Increases K", "Decreases K", "Has no effect on K", "Makes K zero"], 1, "Heat is a product, so adding heat pushes the reaction backward and K falls."),
    check: mcq("eq.temp.c1", r`$\ce{N2O4 <=> 2NO2}$ (colourless ⇌ brown) has ΔH > 0. Heating the flask makes the gas:`,
      ["Lighter in colour", "Darker brown", "No change in colour", "Colourless"], 1,
      r`The reaction is endothermic, so heating favours $\ce{NO2}$ and the brown colour deepens.`),
    recall: [
      mcq("eq.temp.r1", "Which factor changes the numerical value of K?",
        ["Adding a catalyst", "Changing pressure", "Changing temperature", "Adding inert gas"], 2, "Only temperature changes K."),
      num("eq.temp.r2", r`For an endothermic reaction, $\dfrac{\Delta H^{\circ}}{2.303R} = 3000$ K and $K = 10$ at 300 K. Find $K$ at 400 K.`, 3162.3, 0.02,
        r`$\log\frac{K_2}{10} = 3000\left(\frac{1}{300} - \frac{1}{400}\right) = 2.5 \Rightarrow K_2 = 10^{3.5} \approx 3.16 \times 10^{3}$.`),
    ],
  },
};
