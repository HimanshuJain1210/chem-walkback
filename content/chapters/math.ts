import type { ChapterContent } from "@/lib/types";
import { r, num, mcq } from "../helpers";

export const math: ChapterContent = {
  "math.sci": {
    summary: "Writing very large and very small numbers as a × 10ⁿ, and multiplying or dividing them.",
    idea: r`Chemistry deals with numbers that are either huge or tiny. One mole has $6.022 \times 10^{23}$ particles, while pure water has only $10^{-7}$ mol/L of $\ce{H+}$. Writing these with all their zeros is slow and error-prone, so we use **scientific notation**: a number between 1 and 10, multiplied by a power of ten.

A positive power means "multiply by 10 that many times": $10^{3} = 1000$. A negative power means "divide by 10 that many times": $10^{-3} = 0.001$. A negative power is still a positive number. It is just a small one.

The real advantage shows up in calculations. When you multiply, you add the powers. When you divide, you subtract them. So you handle the "front numbers" and the powers of ten separately, and then tidy up at the end.`,
    equations: [
      { tex: r`10^{a} \times 10^{b} = 10^{a+b}`, meaning: "Multiplying: add the powers." },
      { tex: r`\dfrac{10^{a}}{10^{b}} = 10^{a-b}`, meaning: "Dividing: subtract the power in the denominator." },
      { tex: r`\left(10^{a}\right)^{b} = 10^{ab}, \qquad \sqrt{10^{2n}} = 10^{n}`, meaning: "Raising to a power multiplies the powers; a square root halves an even power." },
    ],
    example: {
      problem: r`Evaluate $\dfrac{(3.0 \times 10^{-4}) \times (2.0 \times 10^{-2})}{1.2 \times 10^{-3}}$.`,
      steps: [
        { why: "Multiply the front numbers and the powers of ten in the numerator separately.", work: r`(3.0 \times 2.0) \times 10^{-4 + (-2)} = 6.0 \times 10^{-6}` },
        { why: "Now divide by the denominator: divide the front numbers, subtract the powers.", work: r`\frac{6.0}{1.2} \times 10^{-6 - (-3)} = 5.0 \times 10^{-3}` },
      ],
      answer: r`$5.0 \times 10^{-3}$ (that is, 0.0050)`,
    },
    mistakes: [
      r`Reading $10^{-3}$ as $-1000$. A negative power makes the number small, not negative.`,
      r`Subtracting a negative power wrongly: $-6 - (-3) = -3$, not $-9$.`,
    ],
    diagnostic: num("math.sci.d1", r`What is $(2 \times 10^{-3}) \times (3 \times 10^{5})$? Give the value as a plain number.`, 600, 0.001,
      r`$(2 \times 3) \times 10^{-3+5} = 6 \times 10^{2} = 600$.`),
    check: num("math.sci.c1", r`Simplify $\dfrac{6.0 \times 10^{-8}}{2.0 \times 10^{-3}}$.`, 3e-5, 0.001,
      r`$\dfrac{6.0}{2.0} \times 10^{-8-(-3)} = 3.0 \times 10^{-5}$.`),
    recall: [
      num("math.sci.r1", r`Find $\sqrt{1.6 \times 10^{-9}}$.`, 4e-5, 0.001,
        r`Make the power even: $1.6 \times 10^{-9} = 16 \times 10^{-10}$. Then $\sqrt{16} \times 10^{-5} = 4 \times 10^{-5}$.`),
      num("math.sci.r2", r`Find $(4.0 \times 10^{-2})^{2}$.`, 1.6e-3, 0.001,
        r`$4.0^{2} \times 10^{-4} = 16 \times 10^{-4} = 1.6 \times 10^{-3}$.`),
    ],
  },

  "math.ratio": {
    summary: "Ratios, cross-multiplication and percentages: the arithmetic behind stoichiometry.",
    idea: r`A **ratio** compares two quantities: if hydrogen and oxygen combine in a mass ratio of 1 : 8, every 1 g of hydrogen needs 8 g of oxygen, whatever the amounts.

When two quantities stay in the same ratio, they are in **proportion**, and you can find a missing value by cross-multiplying. This is the unitary method you used in school: find the value for one unit, then scale up.

A **percentage** is just a ratio out of 100: part ÷ whole × 100. In chemistry you will use it for percentage composition, percentage yield and percentage purity, and it is always the same idea.`,
    equations: [
      { tex: r`\frac{a}{b} = \frac{c}{d} \;\Rightarrow\; a d = b c`, meaning: "Cross-multiplication for a proportion." },
      { tex: r`\text{percentage} = \frac{\text{part}}{\text{whole}} \times 100`, meaning: "Part and whole must be in the same units." },
    ],
    example: {
      problem: "If 2 g of hydrogen combines with 16 g of oxygen, how much oxygen combines with 5 g of hydrogen?",
      steps: [
        { why: "The mass ratio stays fixed, so set up a proportion.", work: r`\frac{16\ \text{g O}}{2\ \text{g H}} = \frac{x}{5\ \text{g H}}` },
        { why: "Cross-multiply and solve.", work: r`x = \frac{16 \times 5}{2} = 40\ \text{g}` },
      ],
      answer: "40 g of oxygen",
    },
    mistakes: [
      "Flipping the ratio, which puts the given quantity on the wrong side.",
      "Taking a percentage of the wrong whole, for example the solvent instead of the whole solution.",
    ],
    diagnostic: num("math.ratio.d1", "A 250 g sample contains 30 g of salt. What is the percentage of salt by mass?", 12, 0.001,
      r`$\frac{30}{250} \times 100 = 12\%$.`, "%"),
    check: num("math.ratio.c1", "A compound always contains carbon and hydrogen in the mass ratio 3 : 1. How many grams of hydrogen are present along with 18 g of carbon?", 6, 0.001,
      r`$\frac{1}{3} = \frac{x}{18} \Rightarrow x = 6$ g.`, "g"),
    recall: [
      num("math.ratio.r1", "45 g of a mixture contains A and B in the ratio 2 : 3. What is the mass of B?", 27, 0.001,
        r`B is $\frac{3}{5}$ of the total: $\frac{3}{5} \times 45 = 27$ g.`, "g"),
      num("math.ratio.r2", "A yield increases from 40 g to 50 g. What is the percentage increase?", 25, 0.001,
        r`$\frac{50 - 40}{40} \times 100 = 25\%$.`, "%"),
    ],
  },

  "math.log": {
    summary: "log₁₀ x is the power of 10 that gives x; it turns multiplication into addition.",
    idea: r`$\log_{10} x$ answers one question: **"10 raised to what power gives x?"** So $\log 1000 = 3$ and $\log 0.001 = -3$.

Chemists use logs because quantities like $[\ce{H+}]$ span many powers of ten. Taking the log squeezes that huge range into small, friendly numbers. That is exactly what pH does.

Logs follow three rules. The log of a product is the sum of the logs, the log of a quotient is the difference, and a power comes down in front. With these and three remembered values ($\log 2$, $\log 3$, $\log 5$), you can find the log of almost any number in an exam without a calculator.`,
    equations: [
      { tex: r`\log(ab) = \log a + \log b, \qquad \log\frac{a}{b} = \log a - \log b`, meaning: "Products become sums; quotients become differences." },
      { tex: r`\log a^{n} = n \log a, \qquad \log 10^{n} = n, \qquad \log 1 = 0`, meaning: "A power comes out in front." },
      { tex: r`\log 2 \approx 0.301, \quad \log 3 \approx 0.477, \quad \log 5 \approx 0.699`, meaning: "The three values worth memorising." },
    ],
    example: {
      problem: r`Find $-\log(2.5 \times 10^{-4})$.`,
      steps: [
        { why: "Split the product into a sum of logs.", work: r`\log(2.5 \times 10^{-4}) = \log 2.5 + \log 10^{-4} = \log 2.5 - 4` },
        { why: r`Write 2.5 as $\frac{10}{4}$ so the remembered values can be used.`, work: r`\log 2.5 = \log 10 - \log 4 = 1 - 2(0.301) = 0.398` },
        { why: "Put it together and apply the minus sign.", work: r`-\left(0.398 - 4\right) = 3.602` },
      ],
      answer: "3.60",
    },
    mistakes: [
      r`Writing $\log(a + b) = \log a + \log b$. The rule works for products, not sums.`,
      r`Forgetting that the log of a number less than 1 is negative.`,
    ],
    diagnostic: num("math.log.d1", r`What is $\log(10^{-5})$?`, -5, 0.001, r`$\log 10^{n} = n$, so the answer is $-5$.`),
    check: num("math.log.c1", r`Using $\log 2 = 0.30$, find $\log(2 \times 10^{-3})$.`, -2.7, 0.01,
      r`$\log 2 + \log 10^{-3} = 0.30 - 3 = -2.70$.`),
    recall: [
      num("math.log.r1", r`If $\log x = -4.3$, find $x$. (Use $10^{0.7} \approx 5$.)`, 5e-5, 0.03,
        r`$x = 10^{-4.3} = 10^{0.7} \times 10^{-5} \approx 5 \times 10^{-5}$.`),
      num("math.log.r2", r`Find $\log(3 \times 10^{-6})$, using $\log 3 = 0.477$.`, -5.523, 0.002,
        r`$0.477 - 6 = -5.523$.`),
    ],
  },

  "math.approx": {
    summary: "Square roots of powers of ten, and when x in (c − x) can be ignored.",
    idea: r`Many equilibrium problems end with an equation like $\dfrac{x^{2}}{c - x} = K$. When $K$ is small, very little reacts, so $x$ is tiny compared with $c$. Then $c - x \approx c$ and the equation becomes $x^{2} = Kc$, which is easy to solve.

This shortcut is safe only when $x$ really is small. The usual test is: if $x$ comes out to less than about 5% of $c$, the approximation is fine. If not, solve the full quadratic.

To take a square root of something like $1.8 \times 10^{-5}$, first make the power of ten **even**: $1.8 \times 10^{-5} = 18 \times 10^{-6}$. Then $\sqrt{18} \approx 4.24$ and $\sqrt{10^{-6}} = 10^{-3}$.`,
    equations: [
      { tex: r`\frac{x^{2}}{c - x} = K \;\xrightarrow{\;x \ll c\;}\; x \approx \sqrt{K c}`, meaning: "Valid when x/c is below about 0.05." },
      { tex: r`x = \frac{-K + \sqrt{K^{2} + 4Kc}}{2}`, meaning: r`Exact solution of $x^{2} + Kx - Kc = 0$, for when the approximation fails.` },
    ],
    example: {
      problem: r`Solve $\dfrac{x^{2}}{0.1 - x} = 1.8 \times 10^{-5}$ and check whether the approximation is valid.`,
      steps: [
        { why: "K is small, so try the approximation first.", work: r`x \approx \sqrt{1.8 \times 10^{-5} \times 0.1} = \sqrt{1.8 \times 10^{-6}} = 1.34 \times 10^{-3}` },
        { why: "Check: what fraction of c is x?", work: r`\frac{1.34 \times 10^{-3}}{0.1} \times 100 = 1.34\% < 5\%` },
        { why: "The approximation holds, so the answer stands." },
      ],
      answer: r`$x \approx 1.34 \times 10^{-3}$`,
    },
    mistakes: [
      "Using the approximation without checking the 5% rule.",
      r`Taking a square root of an odd power of ten directly, so $\sqrt{10^{-5}}$ gets mishandled.`,
    ],
    diagnostic: num("math.approx.d1", r`Find $\sqrt{4 \times 10^{-6}}$.`, 2e-3, 0.001, r`$\sqrt{4} \times 10^{-3} = 2 \times 10^{-3}$.`),
    check: num("math.approx.c1", r`Using the small-x approximation, solve $\dfrac{x^{2}}{0.01 - x} = 1.0 \times 10^{-6}$.`, 1e-4, 0.001,
      r`$x \approx \sqrt{10^{-6} \times 10^{-2}} = \sqrt{10^{-8}} = 10^{-4}$, which is 1% of 0.01, so the approximation is valid.`),
    recall: [
      mcq("math.approx.r1", r`For $\dfrac{x^{2}}{0.1 - x} = 1 \times 10^{-2}$, is the small-x approximation valid?`,
        ["Yes, x is about 3% of c", "No, x is about 32% of c", "Yes, K is less than 1", "It can't be checked"], 1,
        r`$\sqrt{Kc} = \sqrt{10^{-3}} \approx 0.0316$, which is about 32% of 0.1. That's far above 5%, so solve the quadratic.`),
      num("math.approx.r2", r`Solve exactly: $\dfrac{x^{2}}{0.1 - x} = 1 \times 10^{-2}$.`, 0.02702, 0.01,
        r`$x = \dfrac{-0.01 + \sqrt{10^{-4} + 4 \times 10^{-3}}}{2} = \dfrac{-0.01 + 0.0640}{2} \approx 0.0270$.`),
    ],
  },
};
