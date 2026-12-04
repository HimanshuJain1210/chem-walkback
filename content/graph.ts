import type { ChapterNode } from "@/lib/types";

// The full JEE Chemistry concept map (JEE Main + JEE Advanced), with prerequisite links
// that cross chapter boundaries. Only chapters listed in content/index.ts have teaching
// content so far; the rest are mapped so the walk-back can grow into them.

export const chapters: ChapterNode[] = [
  // ───────────── Maths toolkit ─────────────
  {
    id: "math", name: "Maths toolkit for chemistry", branch: "maths", exams: ["main", "adv"],
    concepts: [
      { id: "math.sci", name: "Powers of ten and scientific notation", prereqs: [] },
      { id: "math.ratio", name: "Ratios, proportion and percentage", prereqs: [] },
      { id: "math.log", name: "Logarithms", prereqs: ["math.sci"] },
      { id: "math.approx", name: "Square roots, quadratics and the small-x approximation", prereqs: ["math.sci"] },
    ],
  },

  // ───────────── Physical chemistry ─────────────
  {
    id: "mole", name: "Mole concept", branch: "physical", exams: ["main", "adv"],
    concepts: [
      { id: "mole.mass", name: "Atomic mass and molar mass", prereqs: ["math.sci"] },
      { id: "mole.mole", name: "The mole and Avogadro's number", prereqs: ["mole.mass", "math.sci"] },
      { id: "mole.gas", name: "Gas volume and PV = nRT", prereqs: ["mole.mole"] },
      { id: "mole.formula", name: "Percentage composition and empirical formula", prereqs: ["mole.mole", "math.ratio"] },
      { id: "mole.stoich", name: "Stoichiometry: mole ratios from equations", prereqs: ["mole.mole", "math.ratio"] },
      { id: "mole.limiting", name: "Limiting reagent and percentage yield", prereqs: ["mole.stoich"] },
      { id: "mole.conc", name: "Concentration: molarity, molality, mole fraction", prereqs: ["mole.mole"] },
      { id: "mole.dilution", name: "Dilution and mixing solutions", prereqs: ["mole.conc"] },
    ],
  },
  {
    id: "atom", name: "Atomic structure", branch: "physical", exams: ["main", "adv"],
    concepts: [
      { id: "atom.radiation", name: "Electromagnetic radiation and photons", prereqs: ["math.sci"] },
      { id: "atom.photoelectric", name: "Photoelectric effect", prereqs: ["atom.radiation"] },
      { id: "atom.bohr", name: "Bohr model and hydrogen spectrum", prereqs: ["atom.radiation"] },
      { id: "atom.dualnature", name: "de Broglie wavelength and uncertainty principle", prereqs: ["atom.radiation"] },
      { id: "atom.quantum", name: "Quantum numbers and orbitals", prereqs: ["atom.bohr"] },
      { id: "atom.config", name: "Electronic configuration (Aufbau, Pauli, Hund)", prereqs: ["atom.quantum"] },
    ],
  },
  {
    id: "gas", name: "Gaseous state", branch: "physical", exams: ["adv"],
    concepts: [
      { id: "gas.laws", name: "Gas laws and the ideal gas equation", prereqs: ["mole.gas"] },
      { id: "gas.dalton", name: "Dalton's law of partial pressures", prereqs: ["gas.laws", "mole.conc"] },
      { id: "gas.kinetic", name: "Kinetic theory and molecular speeds", prereqs: ["gas.laws"] },
      { id: "gas.real", name: "Real gases and van der Waals equation", prereqs: ["gas.laws"] },
    ],
  },
  {
    id: "thermo", name: "Thermodynamics", branch: "physical", exams: ["main", "adv"],
    concepts: [
      { id: "thermo.system", name: "System, state functions and work", prereqs: ["mole.gas"] },
      { id: "thermo.first", name: "First law: ΔU = q + w", prereqs: ["thermo.system"] },
      { id: "thermo.enthalpy", name: "Enthalpy and heat capacity", prereqs: ["thermo.first"] },
      { id: "thermo.hess", name: "Hess's law and enthalpies of reaction", prereqs: ["thermo.enthalpy", "mole.stoich"] },
      { id: "thermo.entropy", name: "Entropy and the second law", prereqs: ["thermo.first", "math.log"] },
      { id: "thermo.gibbs", name: "Gibbs energy and spontaneity", prereqs: ["thermo.entropy", "thermo.enthalpy"] },
    ],
  },
  {
    id: "eq", name: "Chemical equilibrium", branch: "physical", exams: ["main", "adv"],
    concepts: [
      { id: "eq.dynamic", name: "Reversible reactions and dynamic equilibrium", prereqs: ["mole.stoich"] },
      { id: "eq.kc", name: "Law of mass action and Kc", prereqs: ["eq.dynamic", "mole.conc"] },
      { id: "eq.kp", name: "Kp and the relation Kp = Kc(RT)^Δn", prereqs: ["eq.kc", "mole.gas"] },
      { id: "eq.manip", name: "Manipulating K: reversing, multiplying, adding", prereqs: ["eq.kc"] },
      { id: "eq.qk", name: "Reaction quotient Q and the direction of change", prereqs: ["eq.kc"] },
      { id: "eq.ice", name: "ICE tables: equilibrium concentrations", prereqs: ["eq.kc", "mole.stoich", "math.approx"] },
      { id: "eq.alpha", name: "Degree of dissociation in gas equilibria", prereqs: ["eq.ice", "eq.kp"] },
      { id: "eq.lechat", name: "Le Chatelier's principle", prereqs: ["eq.qk"] },
      { id: "eq.temp", name: "Effect of temperature on K", prereqs: ["eq.lechat"] },
    ],
  },
  {
    id: "ion", name: "Ionic equilibrium", branch: "physical", exams: ["main", "adv"],
    concepts: [
      { id: "ion.acidbase", name: "Acids, bases and conjugate pairs", prereqs: [] },
      { id: "ion.kw", name: "Ionic product of water (Kw)", prereqs: ["eq.kc", "ion.acidbase"] },
      { id: "ion.ph", name: "pH and pOH", prereqs: ["ion.kw", "math.log", "mole.conc"] },
      { id: "ion.strong", name: "pH of strong acids and bases", prereqs: ["ion.ph", "mole.dilution"] },
      { id: "ion.ka", name: "Ka, Kb and degree of ionisation", prereqs: ["eq.kc", "ion.acidbase", "math.approx"] },
      { id: "ion.weak", name: "pH of weak acids and bases", prereqs: ["ion.ka", "ion.ph", "eq.ice"] },
      { id: "ion.conj", name: "Ka × Kb = Kw for a conjugate pair", prereqs: ["ion.ka", "ion.kw"] },
      { id: "ion.common", name: "Common ion effect", prereqs: ["ion.weak", "eq.lechat"] },
      { id: "ion.buffer", name: "Buffer solutions and the Henderson equation", prereqs: ["ion.common", "math.log"] },
      { id: "ion.hydrolysis", name: "Salt hydrolysis", prereqs: ["ion.conj", "ion.weak"] },
      { id: "ion.titration", name: "Acid–base titrations and indicators", prereqs: ["ion.buffer", "ion.hydrolysis", "ion.strong", "mole.stoich"] },
      { id: "ion.ksp", name: "Solubility product (Ksp)", prereqs: ["eq.kc", "mole.conc"] },
      { id: "ion.precip", name: "Precipitation and common ion in solubility", prereqs: ["ion.ksp", "eq.qk"] },
    ],
  },
  {
    id: "redox", name: "Redox reactions and equivalent concept", branch: "physical", exams: ["main", "adv"],
    concepts: [
      { id: "redox.ox", name: "Oxidation number", prereqs: [] },
      { id: "redox.balance", name: "Balancing redox equations", prereqs: ["redox.ox", "mole.stoich"] },
      { id: "redox.nfactor", name: "n-factor and equivalents", prereqs: ["redox.balance", "mole.mole"] },
      { id: "redox.titration", name: "Redox titrations", prereqs: ["redox.nfactor", "mole.conc"] },
    ],
  },
  {
    id: "sol", name: "Solutions", branch: "physical", exams: ["main", "adv"],
    concepts: [
      { id: "sol.henry", name: "Solubility of gases and Henry's law", prereqs: ["mole.conc", "gas.dalton"] },
      { id: "sol.raoult", name: "Raoult's law and vapour pressure", prereqs: ["mole.conc", "gas.dalton"] },
      { id: "sol.ideal", name: "Ideal and non-ideal solutions, azeotropes", prereqs: ["sol.raoult"] },
      { id: "sol.colligative", name: "Colligative properties", prereqs: ["sol.raoult"] },
      { id: "sol.vanthoff", name: "van't Hoff factor and abnormal molar masses", prereqs: ["sol.colligative", "ion.acidbase"] },
    ],
  },
  {
    id: "electro", name: "Electrochemistry", branch: "physical", exams: ["main", "adv"],
    concepts: [
      { id: "electro.cell", name: "Galvanic cells and electrode potentials", prereqs: ["redox.balance"] },
      { id: "electro.nernst", name: "Nernst equation", prereqs: ["electro.cell", "math.log", "eq.qk"] },
      { id: "electro.gibbs", name: "Cell potential, ΔG and K", prereqs: ["electro.nernst", "thermo.gibbs"] },
      { id: "electro.conductance", name: "Conductance and Kohlrausch's law", prereqs: ["mole.conc", "ion.ka"] },
      { id: "electro.electrolysis", name: "Electrolysis and Faraday's laws", prereqs: ["redox.nfactor"] },
    ],
  },
  {
    id: "kin", name: "Chemical kinetics", branch: "physical", exams: ["main", "adv"],
    concepts: [
      { id: "kin.rate", name: "Rate of reaction and rate law", prereqs: ["mole.stoich", "mole.conc"] },
      { id: "kin.order", name: "Order and molecularity", prereqs: ["kin.rate"] },
      { id: "kin.integrated", name: "Integrated rate laws (zero and first order)", prereqs: ["kin.order", "math.log"] },
      { id: "kin.halflife", name: "Half-life", prereqs: ["kin.integrated"] },
      { id: "kin.arrhenius", name: "Temperature and the Arrhenius equation", prereqs: ["kin.rate", "math.log"] },
    ],
  },
  {
    id: "solid", name: "Solid state", branch: "physical", exams: ["adv"],
    concepts: [
      { id: "solid.lattice", name: "Crystal lattices and unit cells", prereqs: [] },
      { id: "solid.packing", name: "Close packing and packing efficiency", prereqs: ["solid.lattice"] },
      { id: "solid.density", name: "Density of a unit cell", prereqs: ["solid.lattice", "mole.mole"] },
      { id: "solid.voids", name: "Voids and ionic crystal structures", prereqs: ["solid.packing"] },
    ],
  },
  {
    id: "surface", name: "Surface chemistry", branch: "physical", exams: ["adv"],
    concepts: [
      { id: "surface.adsorption", name: "Adsorption and isotherms", prereqs: ["math.log"] },
      { id: "surface.colloids", name: "Colloids and their properties", prereqs: [] },
    ],
  },

  // ───────────── Inorganic chemistry ─────────────
  {
    id: "per", name: "Periodic table and periodicity", branch: "inorganic", exams: ["main", "adv"],
    concepts: [
      { id: "per.table", name: "Modern periodic table and blocks", prereqs: ["atom.config"] },
      { id: "per.size", name: "Atomic and ionic radii", prereqs: ["per.table"] },
      { id: "per.energy", name: "Ionisation enthalpy and electron gain enthalpy", prereqs: ["per.size"] },
      { id: "per.eneg", name: "Electronegativity and metallic character", prereqs: ["per.energy"] },
    ],
  },
  {
    id: "bond", name: "Chemical bonding", branch: "inorganic", exams: ["main", "adv"],
    concepts: [
      { id: "bond.ionic", name: "Ionic bonding and lattice energy", prereqs: ["per.energy"] },
      { id: "bond.lewis", name: "Lewis structures and formal charge", prereqs: ["atom.config"] },
      { id: "bond.vsepr", name: "VSEPR and molecular shapes", prereqs: ["bond.lewis"] },
      { id: "bond.hybrid", name: "Hybridisation", prereqs: ["bond.vsepr", "atom.quantum"] },
      { id: "bond.mot", name: "Molecular orbital theory", prereqs: ["atom.quantum"] },
      { id: "bond.polarity", name: "Dipole moment and Fajans' rules", prereqs: ["bond.vsepr", "per.eneg"] },
      { id: "bond.hbond", name: "Hydrogen bonding", prereqs: ["per.eneg"] },
    ],
  },
  {
    id: "sblock", name: "s-block elements", branch: "inorganic", exams: ["adv"],
    concepts: [
      { id: "sblock.trends", name: "Group 1 and 2 trends", prereqs: ["per.energy"] },
      { id: "sblock.compounds", name: "Important s-block compounds", prereqs: ["sblock.trends"] },
    ],
  },
  {
    id: "pblock", name: "p-block elements", branch: "inorganic", exams: ["main", "adv"],
    concepts: [
      { id: "pblock.13", name: "Group 13: boron family", prereqs: ["per.energy", "bond.hybrid"] },
      { id: "pblock.14", name: "Group 14: carbon family", prereqs: ["per.energy", "bond.hybrid"] },
      { id: "pblock.15", name: "Group 15: nitrogen family", prereqs: ["per.energy", "bond.hybrid", "redox.ox"] },
      { id: "pblock.16", name: "Group 16: oxygen family", prereqs: ["per.energy", "bond.hybrid", "redox.ox"] },
      { id: "pblock.17", name: "Group 17: halogens", prereqs: ["per.eneg", "redox.ox"] },
      { id: "pblock.18", name: "Group 18: noble gases", prereqs: ["bond.vsepr"] },
    ],
  },
  {
    id: "dblock", name: "d- and f-block elements", branch: "inorganic", exams: ["main", "adv"],
    concepts: [
      { id: "dblock.config", name: "Electronic configuration and oxidation states", prereqs: ["atom.config", "redox.ox"] },
      { id: "dblock.props", name: "Magnetic, colour and catalytic properties", prereqs: ["dblock.config"] },
      { id: "dblock.compounds", name: "KMnO₄ and K₂Cr₂O₇", prereqs: ["dblock.config", "redox.balance"] },
      { id: "dblock.lanthanoids", name: "Lanthanoids and actinoids", prereqs: ["dblock.config"] },
    ],
  },
  {
    id: "coord", name: "Coordination compounds", branch: "inorganic", exams: ["main", "adv"],
    concepts: [
      { id: "coord.basics", name: "Ligands, coordination number and naming", prereqs: ["redox.ox"] },
      { id: "coord.isomerism", name: "Isomerism in complexes", prereqs: ["coord.basics"] },
      { id: "coord.vbt", name: "Valence bond theory of complexes", prereqs: ["coord.basics", "bond.hybrid"] },
      { id: "coord.cft", name: "Crystal field theory", prereqs: ["coord.basics", "dblock.props"] },
    ],
  },
  {
    id: "metal", name: "Metallurgy", branch: "inorganic", exams: ["adv"],
    concepts: [
      { id: "metal.extraction", name: "Concentration, roasting and reduction", prereqs: ["redox.balance"] },
      { id: "metal.ellingham", name: "Ellingham diagrams", prereqs: ["metal.extraction", "thermo.gibbs"] },
    ],
  },

  // ───────────── Organic chemistry ─────────────
  {
    id: "goc", name: "General organic chemistry", branch: "organic", exams: ["main", "adv"],
    concepts: [
      { id: "goc.naming", name: "IUPAC nomenclature", prereqs: [] },
      { id: "goc.hybrid", name: "Hybridisation and shapes in carbon compounds", prereqs: ["bond.hybrid"] },
      { id: "goc.effects", name: "Inductive, resonance and hyperconjugation", prereqs: ["goc.hybrid", "per.eneg"] },
      { id: "goc.intermediates", name: "Carbocations, carbanions and radicals", prereqs: ["goc.effects"] },
      { id: "goc.acidity", name: "Acidity and basicity of organic compounds", prereqs: ["goc.effects", "ion.ka"] },
    ],
  },
  {
    id: "isomer", name: "Isomerism", branch: "organic", exams: ["main", "adv"],
    concepts: [
      { id: "isomer.structural", name: "Structural isomerism", prereqs: ["goc.naming"] },
      { id: "isomer.geometric", name: "Geometrical isomerism", prereqs: ["isomer.structural", "goc.hybrid"] },
      { id: "isomer.optical", name: "Optical isomerism and chirality", prereqs: ["isomer.structural"] },
      { id: "isomer.conform", name: "Conformations", prereqs: ["isomer.structural"] },
    ],
  },
  {
    id: "poc", name: "Purification and characterisation of organic compounds", branch: "organic", exams: ["main"],
    concepts: [
      { id: "poc.purify", name: "Methods of purification", prereqs: [] },
      { id: "poc.detect", name: "Detection of elements", prereqs: [] },
      { id: "poc.estimate", name: "Quantitative estimation of elements", prereqs: ["mole.formula"] },
    ],
  },
  {
    id: "hc", name: "Hydrocarbons", branch: "organic", exams: ["main", "adv"],
    concepts: [
      { id: "hc.alkanes", name: "Alkanes and free-radical halogenation", prereqs: ["goc.intermediates"] },
      { id: "hc.alkenes", name: "Alkenes and electrophilic addition", prereqs: ["goc.intermediates", "isomer.geometric"] },
      { id: "hc.alkynes", name: "Alkynes", prereqs: ["hc.alkenes", "goc.acidity"] },
      { id: "hc.aromatic", name: "Aromaticity and electrophilic substitution", prereqs: ["goc.effects"] },
    ],
  },
  {
    id: "halo", name: "Haloalkanes and haloarenes", branch: "organic", exams: ["main", "adv"],
    concepts: [
      { id: "halo.sn", name: "SN1 and SN2 reactions", prereqs: ["goc.intermediates", "isomer.optical"] },
      { id: "halo.elim", name: "Elimination reactions", prereqs: ["halo.sn", "hc.alkenes"] },
      { id: "halo.arenes", name: "Haloarenes", prereqs: ["hc.aromatic"] },
    ],
  },
  {
    id: "alc", name: "Alcohols, phenols and ethers", branch: "organic", exams: ["main", "adv"],
    concepts: [
      { id: "alc.alcohols", name: "Alcohols", prereqs: ["halo.sn", "goc.acidity"] },
      { id: "alc.phenols", name: "Phenols", prereqs: ["hc.aromatic", "goc.acidity"] },
      { id: "alc.ethers", name: "Ethers", prereqs: ["alc.alcohols"] },
    ],
  },
  {
    id: "carb", name: "Aldehydes, ketones and carboxylic acids", branch: "organic", exams: ["main", "adv"],
    concepts: [
      { id: "carb.addition", name: "Nucleophilic addition to carbonyls", prereqs: ["goc.effects"] },
      { id: "carb.named", name: "Aldol, Cannizzaro and other named reactions", prereqs: ["carb.addition", "goc.acidity"] },
      { id: "carb.acids", name: "Carboxylic acids and derivatives", prereqs: ["carb.addition", "goc.acidity"] },
    ],
  },
  {
    id: "amine", name: "Amines", branch: "organic", exams: ["main", "adv"],
    concepts: [
      { id: "amine.basicity", name: "Basicity of amines", prereqs: ["goc.acidity"] },
      { id: "amine.reactions", name: "Preparation and reactions of amines", prereqs: ["amine.basicity", "halo.sn"] },
      { id: "amine.diazonium", name: "Diazonium salts", prereqs: ["amine.reactions", "hc.aromatic"] },
    ],
  },
  {
    id: "bio", name: "Biomolecules", branch: "organic", exams: ["main", "adv"],
    concepts: [
      { id: "bio.carbs", name: "Carbohydrates", prereqs: ["isomer.optical", "carb.addition"] },
      { id: "bio.proteins", name: "Amino acids and proteins", prereqs: ["amine.basicity", "carb.acids"] },
      { id: "bio.nucleic", name: "Nucleic acids and vitamins", prereqs: ["bio.carbs"] },
    ],
  },
  {
    id: "poly", name: "Polymers", branch: "organic", exams: ["adv"],
    concepts: [{ id: "poly.types", name: "Addition and condensation polymers", prereqs: ["hc.alkenes", "carb.acids"] }],
  },
  {
    id: "prac", name: "Practical chemistry", branch: "organic", exams: ["main", "adv"],
    concepts: [
      { id: "prac.functional", name: "Tests for functional groups", prereqs: ["alc.phenols", "carb.addition", "amine.reactions"] },
      { id: "prac.titration", name: "Titration practicals", prereqs: ["ion.titration", "redox.titration"] },
      { id: "prac.salt", name: "Salt analysis (cations and anions)", prereqs: ["ion.precip"] },
    ],
  },
];
