import type { ChapterContent } from "@/lib/types";
import { r, num, mcq } from "../helpers";

export const mole: ChapterContent = {
  "mole.mass": {
    summary: "Atomic mass on the carbon-12 scale, average atomic mass from isotopes, and molar mass in g/mol.",
    idea: r`Atoms are far too light to weigh in grams directly, so we compare them with a standard. **One atomic mass unit** (u or amu) is defined as $\frac{1}{12}$ of the mass of one carbon-12 atom, which is about $1.66 \times 10^{-24}$ g.

On this scale hydrogen is about 1 u, oxygen 16 u and so on. Most elements are a mix of isotopes, so the atomic mass in tables is a **weighted average**. That is why chlorine is 35.5 and not a whole number.

The useful bridge to the lab is that **the molar mass in g/mol has the same number as the atomic or molecular mass in u**. One water molecule is 18 u, so one mole of water is 18 g. To get a molecule's molar mass, add up the atomic masses of every atom in its formula.`,
    equations: [
      { tex: r`1\ \text{u} = \tfrac{1}{12} \times \text{mass of one } {}^{12}\text{C atom} \approx 1.66 \times 10^{-24}\ \text{g}`, meaning: "The definition of the atomic mass unit." },
      { tex: r`\text{Average atomic mass} = \sum (\text{fractional abundance} \times \text{isotope mass})`, meaning: "Weighted average over isotopes." },
      { tex: r`M(\ce{CaCO3}) = 40 + 12 + 3(16) = 100\ \text{g mol}^{-1}`, meaning: "Molar mass = sum of the atomic masses in the formula." },
    ],
    example: {
      problem: "Natural chlorine is 75% ³⁵Cl and 25% ³⁷Cl. Find its average atomic mass.",
      steps: [
        { why: "Each isotope contributes in proportion to how common it is, so weight each mass by its fraction.", work: r`0.75 \times 35 + 0.25 \times 37` },
        { why: "Add the contributions.", work: r`26.25 + 9.25 = 35.5\ \text{u}` },
      ],
      answer: "35.5 u",
    },
    mistakes: [
      "Taking a simple average of isotope masses instead of a weighted average.",
      r`Forgetting to multiply by subscripts: $\ce{H2SO4}$ has 4 oxygen atoms, not 1.`,
    ],
    diagnostic: num("mole.mass.d1", r`What is the molar mass of $\ce{H2SO4}$? (H = 1, S = 32, O = 16)`, 98, 0.001,
      r`$2(1) + 32 + 4(16) = 98$ g/mol.`, "g/mol"),
    check: num("mole.mass.c1", "Boron is 20% ¹⁰B and 80% ¹¹B. What is its average atomic mass?", 10.8, 0.001,
      r`$0.20 \times 10 + 0.80 \times 11 = 2.0 + 8.8 = 10.8$ u.`, "u"),
    recall: [
      num("mole.mass.r1", r`Find the molar mass of $\ce{Na2CO3}$. (Na = 23, C = 12, O = 16)`, 106, 0.001,
        r`$2(23) + 12 + 3(16) = 106$ g/mol.`, "g/mol"),
      mcq("mole.mass.r2", "One atomic mass unit is defined as:",
        ["The mass of one hydrogen atom", "1/12 of the mass of one carbon-12 atom", "1/16 of the mass of one oxygen atom", "The mass of one proton"], 1,
        "Since 1961 the standard has been carbon-12: 1 u is exactly 1/12 of the mass of one ¹²C atom."),
    ],
  },

  "mole.mole": {
    summary: "1 mol = 6.022 × 10²³ particles; n = m/M = N/N_A.",
    idea: r`A **mole** is a counting unit, like a dozen, only much bigger: one mole is $6.022 \times 10^{23}$ particles (Avogadro's number, $N_A$). We need such a big number because atoms are so small.

The mole is the bridge between what you can **weigh** and what you can **count**. One mole of any substance has a mass in grams equal to its molar mass. So 18 g of water is one mole, and it contains $6.022 \times 10^{23}$ molecules.

Almost every calculation in chemistry goes **through moles**. Convert what you're given into moles, do the chemistry in moles, then convert back to what's asked. If a molecule contains several atoms of one kind, multiply the number of molecules by that count.`,
    diagram: "moleBridge",
    equations: [
      { tex: r`n = \frac{m}{M}`, meaning: "Moles from mass (m in g, M in g/mol)." },
      { tex: r`N = n \times N_A, \qquad N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}`, meaning: "Number of particles from moles." },
    ],
    example: {
      problem: r`How many oxygen atoms are present in 8.8 g of $\ce{CO2}$? (C = 12, O = 16)`,
      steps: [
        { why: r`Convert the mass to moles first. $M(\ce{CO2}) = 12 + 32 = 44$ g/mol.`, work: r`n = \frac{8.8}{44} = 0.20\ \text{mol of } \ce{CO2}` },
        { why: "Each CO₂ molecule has 2 oxygen atoms, so the moles of O atoms are twice the moles of molecules.", work: r`n(\ce{O}) = 2 \times 0.20 = 0.40\ \text{mol}` },
        { why: "Convert moles of atoms to a number of atoms.", work: r`N = 0.40 \times 6.022 \times 10^{23} = 2.41 \times 10^{23}` },
      ],
      answer: r`$2.41 \times 10^{23}$ oxygen atoms`,
    },
    mistakes: [
      "Counting molecules when the question asks for atoms, or the other way round.",
      "Using atomic mass instead of molecular mass when converting a compound's mass to moles.",
    ],
    diagnostic: num("mole.mole.d1", r`How many moles are there in 36 g of water? (H = 1, O = 16)`, 2, 0.001,
      r`$n = \frac{36}{18} = 2$ mol.`, "mol"),
    check: num("mole.mole.c1", r`How many molecules are there in 0.5 mol of $\ce{NH3}$?`, 3.011e23, 0.002,
      r`$0.5 \times 6.022 \times 10^{23} = 3.011 \times 10^{23}$.`),
    recall: [
      num("mole.mole.r1", r`What is the mass of $3.011 \times 10^{23}$ molecules of $\ce{O2}$?`, 16, 0.002,
        r`$n = \frac{3.011 \times 10^{23}}{6.022 \times 10^{23}} = 0.5$ mol, so mass $= 0.5 \times 32 = 16$ g.`, "g"),
      num("mole.mole.r2", r`How many hydrogen atoms are there in 1.7 g of $\ce{NH3}$? (N = 14, H = 1)`, 1.8066e23, 0.003,
        r`$n(\ce{NH3}) = \frac{1.7}{17} = 0.1$ mol, so H atoms $= 3 \times 0.1 \times 6.022 \times 10^{23} = 1.81 \times 10^{23}$.`),
    ],
  },

  "mole.gas": {
    summary: "PV = nRT; at STP (273 K, 1 atm) one mole of an ideal gas occupies 22.4 L.",
    idea: r`Gases are easier to measure by volume than by mass. The **ideal gas equation** $PV = nRT$ links pressure, volume, moles and temperature, so knowing three of them gives you the fourth.

At **STP** (273 K and 1 atm), one mole of any ideal gas occupies **22.4 L**. That's why 2 g of $\ce{H2}$ and 32 g of $\ce{O2}$ fill the same volume: each is one mole. (The newer IUPAC standard uses 1 bar, which gives 22.7 L. JEE questions say which one they mean.)

Keep units consistent. With P in atm and V in L, use $R = 0.0821$ L atm mol⁻¹ K⁻¹. With SI units, use $R = 8.314$ J mol⁻¹ K⁻¹. Temperature is always in kelvin.`,
    equations: [
      { tex: r`PV = nRT`, meaning: r`$R = 0.0821$ L atm mol⁻¹ K⁻¹ $= 8.314$ J mol⁻¹ K⁻¹; T in kelvin.` },
      { tex: r`n = \frac{V\ (\text{L})}{22.4}\quad \text{at STP (273 K, 1 atm)}`, meaning: "Moles of gas from volume at STP." },
    ],
    example: {
      problem: r`How many moles of gas are there in 12.3 L at 300 K and 2 atm?`,
      steps: [
        { why: "Rearrange PV = nRT for n.", work: r`n = \frac{PV}{RT}` },
        { why: "Substitute, keeping atm and L with R = 0.0821.", work: r`n = \frac{2 \times 12.3}{0.0821 \times 300} = \frac{24.6}{24.63} \approx 1.0\ \text{mol}` },
      ],
      answer: "about 1.0 mol",
    },
    mistakes: [
      "Using temperature in °C instead of kelvin.",
      "Mixing R = 8.314 with atm and litres.",
    ],
    diagnostic: num("mole.gas.d1", r`What volume does 2 g of $\ce{H2}$ occupy at STP (273 K, 1 atm)?`, 22.4, 0.002,
      r`2 g of $\ce{H2}$ is 1 mol, which is 22.4 L at STP.`, "L"),
    check: num("mole.gas.c1", "How many moles of gas are there in 5.6 L at STP?", 0.25, 0.002, r`$\frac{5.6}{22.4} = 0.25$ mol.`, "mol"),
    recall: [
      num("mole.gas.r1", "What is the pressure of 0.5 mol of an ideal gas in 10 L at 400 K? (R = 0.0821 L atm mol⁻¹ K⁻¹)", 1.642, 0.005,
        r`$P = \frac{nRT}{V} = \frac{0.5 \times 0.0821 \times 400}{10} = 1.64$ atm.`, "atm"),
      num("mole.gas.r2", r`What is the mass of 11.2 L of $\ce{O2}$ at STP?`, 16, 0.002,
        r`$\frac{11.2}{22.4} = 0.5$ mol, so mass $= 0.5 \times 32 = 16$ g.`, "g"),
    ],
  },

  "mole.formula": {
    summary: "Percentage composition, and finding empirical and molecular formulas from it.",
    idea: r`The **percentage composition** of a compound tells you how much of its mass comes from each element. It follows directly from the formula: % of element = (mass of that element in one mole ÷ molar mass) × 100.

Going backwards gives the **empirical formula**, the simplest whole-number ratio of atoms. Assume 100 g of compound so each percentage becomes grams. Convert each to moles, divide all by the smallest, and round to whole numbers (multiply through if you get something like 1.5).

The **molecular formula** is a whole-number multiple of the empirical formula. Divide the molar mass by the empirical formula mass to find that multiple.`,
    equations: [
      { tex: r`\%\ \text{of element} = \frac{(\text{number of atoms}) \times (\text{atomic mass})}{M} \times 100`, meaning: "From formula to percentage." },
      { tex: r`n_{\text{multiple}} = \frac{M_{\text{molecular}}}{M_{\text{empirical}}}`, meaning: "Molecular formula = (empirical formula) × this multiple." },
    ],
    example: {
      problem: "A compound has C 40.0%, H 6.67%, O 53.3% and molar mass 180 g/mol. Find its molecular formula.",
      steps: [
        { why: "Take 100 g, so the percentages become grams, and convert to moles.", work: r`\text{C: } \tfrac{40.0}{12} = 3.33, \quad \text{H: } \tfrac{6.67}{1} = 6.67, \quad \text{O: } \tfrac{53.3}{16} = 3.33` },
        { why: "Divide by the smallest (3.33) to get the simplest ratio.", work: r`\text{C : H : O} = 1 : 2 : 1 \;\Rightarrow\; \ce{CH2O}` },
        { why: "Compare the molar mass with the empirical formula mass (12 + 2 + 16 = 30).", work: r`n = \frac{180}{30} = 6 \;\Rightarrow\; \ce{C6H12O6}` },
      ],
      answer: r`$\ce{C6H12O6}$`,
    },
    mistakes: [
      "Dividing percentages by each other directly, without converting to moles first.",
      "Rounding 1.5 to 2 instead of multiplying the whole ratio by 2.",
    ],
    diagnostic: num("mole.formula.d1", r`What is the percentage of oxygen by mass in $\ce{H2O}$? (H = 1, O = 16)`, 88.89, 0.002,
      r`$\frac{16}{18} \times 100 = 88.9\%$.`, "%"),
    check: mcq("mole.formula.c1", "A compound contains 75% carbon and 25% hydrogen by mass. What is its empirical formula?",
      [r`$\ce{CH4}$`, r`$\ce{CH3}$`, r`$\ce{C2H6}$`, r`$\ce{CH2}$`], 0,
      r`C: $\frac{75}{12} = 6.25$, H: $\frac{25}{1} = 25$. The ratio is 1 : 4, so the formula is $\ce{CH4}$.`),
    recall: [
      num("mole.formula.r1", r`What is the percentage of nitrogen in urea, $\ce{NH2CONH2}$ (M = 60)?`, 46.67, 0.002,
        r`Two N atoms: $\frac{28}{60} \times 100 = 46.7\%$.`, "%"),
      mcq("mole.formula.r2", r`A compound has empirical formula $\ce{CH2O}$ and molar mass 60 g/mol. What is its molecular formula?`,
        [r`$\ce{CH2O}$`, r`$\ce{C2H4O2}$`, r`$\ce{C3H6O3}$`, r`$\ce{C2H4O}$`], 1,
        r`Empirical mass = 30, so $n = \frac{60}{30} = 2$, giving $\ce{C2H4O2}$.`),
    ],
  },

  "mole.stoich": {
    summary: "The coefficients of a balanced equation give mole ratios: go through moles.",
    idea: r`A balanced equation is a recipe written in **moles**. In $\ce{N2 + 3H2 -> 2NH3}$, the coefficients say that 1 mol of $\ce{N2}$ reacts with 3 mol of $\ce{H2}$ to give 2 mol of $\ce{NH3}$. They do **not** say 1 g reacts with 3 g.

So every stoichiometry problem has the same three steps. First, convert what you're given (mass, gas volume or particles) into moles. Second, use the coefficient ratio to get moles of the substance you want. Third, convert those moles into whatever the question asks for.

If you're ever stuck, ask yourself: "What do I have in moles?"`,
    equations: [
      { tex: r`n_{\text{wanted}} = n_{\text{given}} \times \frac{\text{coefficient of wanted}}{\text{coefficient of given}}`, meaning: "The mole-ratio step." },
    ],
    example: {
      problem: r`What mass of $\ce{NH3}$ forms from 6 g of $\ce{H2}$, with $\ce{N2 + 3H2 -> 2NH3}$ and $\ce{N2}$ in excess?`,
      steps: [
        { why: "Convert the given mass to moles.", work: r`n(\ce{H2}) = \frac{6}{2} = 3\ \text{mol}` },
        { why: "Use the ratio 3 H₂ : 2 NH₃.", work: r`n(\ce{NH3}) = 3 \times \frac{2}{3} = 2\ \text{mol}` },
        { why: "Convert back to mass (NH₃ = 17 g/mol).", work: r`m = 2 \times 17 = 34\ \text{g}` },
      ],
      answer: r`34 g of $\ce{NH3}$`,
    },
    mistakes: [
      "Using the coefficients as mass ratios.",
      "Working with an unbalanced equation.",
    ],
    diagnostic: num("mole.stoich.d1", r`In $\ce{2H2 + O2 -> 2H2O}$, how many moles of water form from 3 mol of $\ce{O2}$ (with enough $\ce{H2}$)?`, 6, 0.001,
      r`$3 \times \frac{2}{1} = 6$ mol of water.`, "mol"),
    check: num("mole.stoich.c1", r`In $\ce{CaCO3 -> CaO + CO2}$, what mass of CaO forms from 50 g of $\ce{CaCO3}$? (CaCO₃ = 100, CaO = 56)`, 28, 0.002,
      r`$n = \frac{50}{100} = 0.5$ mol, which gives 0.5 mol CaO $= 0.5 \times 56 = 28$ g.`, "g"),
    recall: [
      num("mole.stoich.r1", r`What volume of $\ce{O2}$ at STP is needed to burn 16 g of $\ce{CH4}$ completely? ($\ce{CH4 + 2O2 -> CO2 + 2H2O}$)`, 44.8, 0.002,
        r`$n(\ce{CH4}) = 1$ mol, so 2 mol of $\ce{O2}$ is needed $= 2 \times 22.4 = 44.8$ L.`, "L"),
      num("mole.stoich.r2", r`What mass of $\ce{CO2}$ forms when 12 g of carbon burns completely? ($\ce{C + O2 -> CO2}$)`, 44, 0.002,
        r`1 mol of C gives 1 mol of $\ce{CO2}$ = 44 g.`, "g"),
    ],
  },

  "mole.limiting": {
    summary: "The reactant that runs out first decides how much product forms; % yield = actual/theoretical × 100.",
    idea: r`When reactants are not mixed in the exact ratio of the equation, one of them runs out first. That reactant is the **limiting reagent**, and it alone decides how much product can form. The other reactant is left over (in excess).

A quick way to find it: divide the moles of each reactant by its coefficient in the balanced equation. **The smallest result is the limiting reagent.** Then do all product calculations from the limiting reagent only.

Real reactions rarely give everything the equation promises. The **percentage yield** compares what you actually got with the theoretical amount.`,
    equations: [
      { tex: r`\text{limiting reagent: smallest } \frac{n_i}{\text{coefficient}_i}`, meaning: "Compare moles per coefficient, not raw moles or masses." },
      { tex: r`\%\ \text{yield} = \frac{\text{actual yield}}{\text{theoretical yield}} \times 100`, meaning: "The theoretical yield comes from the limiting reagent." },
    ],
    example: {
      problem: r`3 g of $\ce{H2}$ and 28 g of $\ce{N2}$ react: $\ce{N2 + 3H2 -> 2NH3}$. What mass of $\ce{NH3}$ forms?`,
      steps: [
        { why: "Convert each reactant to moles.", work: r`n(\ce{H2}) = \tfrac{3}{2} = 1.5, \qquad n(\ce{N2}) = \tfrac{28}{28} = 1.0` },
        { why: "Divide by the coefficients to compare fairly.", work: r`\ce{H2}: \tfrac{1.5}{3} = 0.5, \qquad \ce{N2}: \tfrac{1.0}{1} = 1.0 \;\Rightarrow\; \ce{H2} \text{ is limiting}` },
        { why: r`Use the limiting reagent: 3 mol $\ce{H2}$ gives 2 mol $\ce{NH3}$.`, work: r`n(\ce{NH3}) = 1.5 \times \tfrac{2}{3} = 1.0\ \text{mol} = 17\ \text{g}` },
      ],
      answer: r`17 g of $\ce{NH3}$`,
    },
    mistakes: [
      "Choosing the reactant with the smaller mass or the smaller number of moles, without dividing by the coefficient.",
      "Calculating the product from the reactant that is in excess.",
    ],
    diagnostic: mcq("mole.limiting.d1", r`2 mol of $\ce{H2}$ and 2 mol of $\ce{O2}$ react: $\ce{2H2 + O2 -> 2H2O}$. Which is the limiting reagent?`,
      [r`$\ce{H2}$`, r`$\ce{O2}$`, "Neither, they are in the exact ratio", "Water"], 0,
      r`$\ce{H2}$: $\frac{2}{2} = 1$; $\ce{O2}$: $\frac{2}{1} = 2$. The smaller value, $\ce{H2}$, is limiting.`),
    check: num("mole.limiting.c1", r`In the same reaction (2 mol $\ce{H2}$ + 2 mol $\ce{O2}$), how many moles of $\ce{O2}$ are left over?`, 1, 0.001,
      r`2 mol of $\ce{H2}$ uses 1 mol of $\ce{O2}$, so $2 - 1 = 1$ mol is left.`, "mol"),
    recall: [
      num("mole.limiting.r1", "The theoretical yield of a reaction is 20 g, but only 15 g is obtained. What is the percentage yield?", 75, 0.001,
        r`$\frac{15}{20} \times 100 = 75\%$.`, "%"),
      num("mole.limiting.r2", r`10 g of $\ce{H2}$ reacts with 64 g of $\ce{O2}$ ($\ce{2H2 + O2 -> 2H2O}$). What mass of water forms?`, 72, 0.002,
        r`$\ce{H2}$: 5 mol $\to \frac{5}{2} = 2.5$; $\ce{O2}$: 2 mol $\to \frac{2}{1} = 2$. $\ce{O2}$ is limiting, giving 4 mol of water $= 72$ g.`, "g"),
    ],
  },

  "mole.conc": {
    summary: "Molarity (mol/L of solution), molality (mol/kg of solvent), mole fraction and % by mass.",
    idea: r`Concentration tells you how much solute is present in a given amount of solution, and chemistry uses several versions of it.

**Molarity (M)** is moles of solute per litre of **solution**. It is the most common, but because volume changes slightly with temperature, molarity does too. **Molality (m)** is moles of solute per kilogram of **solvent**. It uses only masses, so it does not change with temperature. **Mole fraction (χ)** is the moles of one component divided by the total moles, and all the mole fractions add up to 1.

Notice the denominators: molarity uses the whole solution, molality uses only the solvent. Mixing these up is the most common error in this topic.`,
    equations: [
      { tex: r`M = \frac{n_{\text{solute}}}{V_{\text{solution}}\ (\text{L})}`, meaning: r`Units mol L⁻¹. Square brackets $[X]$ mean molarity.` },
      { tex: r`m = \frac{n_{\text{solute}}}{\text{mass of solvent (kg)}}`, meaning: "Units mol kg⁻¹; independent of temperature." },
      { tex: r`\chi_A = \frac{n_A}{n_A + n_B + \dots}, \qquad \sum \chi = 1`, meaning: "Mole fraction." },
    ],
    example: {
      problem: "4 g of NaOH is dissolved to make 250 mL of solution. Find the molarity.",
      steps: [
        { why: "Convert the solute to moles (NaOH = 40 g/mol).", work: r`n = \frac{4}{40} = 0.1\ \text{mol}` },
        { why: "Convert the solution volume to litres and divide.", work: r`M = \frac{0.1}{0.250} = 0.4\ \text{mol L}^{-1}` },
      ],
      answer: "0.4 M",
    },
    mistakes: [
      "Dividing by the solvent volume for molarity, or by the solution mass for molality.",
      "Forgetting to convert mL to L, or g to kg.",
    ],
    diagnostic: num("mole.conc.d1", "5.85 g of NaCl (58.5 g/mol) is dissolved to make 500 mL of solution. What is the molarity?", 0.2, 0.002,
      r`$n = 0.1$ mol; $M = \frac{0.1}{0.5} = 0.2$ M.`, "M"),
    check: num("mole.conc.c1", "9 g of glucose (180 g/mol) is dissolved in 250 g of water. What is the molality?", 0.2, 0.002,
      r`$n = 0.05$ mol; $m = \frac{0.05}{0.250} = 0.2$ mol kg⁻¹.`, "m"),
    recall: [
      num("mole.conc.r1", "46 g of ethanol (46 g/mol) is mixed with 36 g of water. What is the mole fraction of ethanol?", 0.3333, 0.005,
        r`Ethanol 1 mol, water 2 mol: $\chi = \frac{1}{3} = 0.333$.`),
      mcq("mole.conc.r2", "Which concentration term does not change with temperature?",
        ["Molarity", "Molality", "Grams per litre", "Normality"], 1,
        "Molality uses only masses, and mass doesn't change with temperature. The others use volume, which does."),
    ],
  },

  "mole.dilution": {
    summary: "Moles of solute don't change on dilution: M₁V₁ = M₂V₂; mixing adds the moles.",
    idea: r`Adding water to a solution changes its volume, but not the **number of moles of solute**. Those molecules are still all there, just spread out more. That single idea gives the dilution formula: moles before = moles after.

When you **mix** two solutions of the same solute, add up the moles from each and divide by the total volume. (We assume the volumes simply add, which is what JEE expects.)

Be careful with what's asked. "Dilute to 500 mL" means the final volume is 500 mL. "Add 500 mL of water" means you add that much, so the final volume is larger.`,
    equations: [
      { tex: r`M_1 V_1 = M_2 V_2`, meaning: "Dilution: moles of solute are conserved." },
      { tex: r`M_{\text{mix}} = \frac{M_1 V_1 + M_2 V_2}{V_1 + V_2}`, meaning: "Mixing two solutions of the same solute." },
    ],
    example: {
      problem: "200 mL of 0.1 M NaCl is mixed with 300 mL of 0.2 M NaCl. Find the final molarity.",
      steps: [
        { why: "Find the moles in each solution (using litres).", work: r`n_1 = 0.1 \times 0.2 = 0.02, \qquad n_2 = 0.2 \times 0.3 = 0.06` },
        { why: "Add the moles and divide by the total volume.", work: r`M = \frac{0.02 + 0.06}{0.5} = 0.16\ \text{M}` },
      ],
      answer: "0.16 M",
    },
    mistakes: [
      "Treating the volume of water added as the final volume.",
      "Averaging the two molarities without weighting them by volume.",
    ],
    diagnostic: num("mole.dilution.d1", "50 mL of 2 M HCl is diluted to 500 mL. What is the new molarity?", 0.2, 0.002,
      r`$M_2 = \frac{2 \times 50}{500} = 0.2$ M.`, "M"),
    check: num("mole.dilution.c1", "100 mL of 0.5 M solution is mixed with 400 mL of water. What is the new molarity?", 0.1, 0.002,
      r`The final volume is 500 mL: $M_2 = \frac{0.5 \times 100}{500} = 0.1$ M.`, "M"),
    recall: [
      num("mole.dilution.r1", "How much water must be added to 100 mL of 1 M solution to make it 0.25 M?", 300, 0.002,
        r`$V_2 = \frac{1 \times 100}{0.25} = 400$ mL total, so add $400 - 100 = 300$ mL.`, "mL"),
      num("mole.dilution.r2", "What volume of 12 M HCl is needed to make 1 L of 0.6 M HCl?", 50, 0.002,
        r`$V_1 = \frac{0.6 \times 1000}{12} = 50$ mL.`, "mL"),
    ],
  },
};
