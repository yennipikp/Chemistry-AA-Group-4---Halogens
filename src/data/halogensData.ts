export type HalogenId = 'F' | 'Cl' | 'Br' | 'I' | 'At';
export type CoreHalogenId = 'Cl' | 'Br' | 'I';
export type HalideId = 'KCl' | 'KBr' | 'KI';
export type MatterState = 'Gas' | 'Liquid' | 'Solid';

export interface HalogenSpec {
  id: HalogenId;
  symbol: string;
  formula: string;
  name: string;
  atomicNumber: number;
  relativeAtomicMass: number;
  electronConfig: string;
  shells: number[];
  meltingPointC: number;
  boilingPointC: number;
  densityGcm3: number;
  stateAtRtp: MatterState;
  appearanceRtp: string;
  vapourColorDesc: string;
  reactivityRank: number; // 1 = most reactive (F), 5 = least reactive (At)
  reactivityScore: number; // normalized 0-100 for trend bar visualization
  atomicRadiusPm: number;
  colorSwatch: {
    gas: string;
    gasBorder: string;
    liquid: string;
    solid: string;
    labelText: string;
    labelBg: string;
    moleculeAtom: string;
    moleculeStroke: string;
  };
  rtpExplanation: string;
  reactivityExplanation: string;
}

export const HALOGENS: Record<HalogenId, HalogenSpec> = {
  F: {
    id: 'F',
    symbol: 'F',
    formula: 'F₂',
    name: 'Fluorine',
    atomicNumber: 9,
    relativeAtomicMass: 19,
    electronConfig: '2,7',
    shells: [2, 7],
    meltingPointC: -220,
    boilingPointC: -188,
    densityGcm3: 0.0017,
    stateAtRtp: 'Gas',
    appearanceRtp: 'Pale yellow gas',
    vapourColorDesc: 'Pale yellow gas',
    reactivityRank: 1,
    reactivityScore: 100,
    atomicRadiusPm: 64,
    colorSwatch: {
      gas: 'rgba(254, 249, 195, 0.72)',
      gasBorder: '#EAB308',
      liquid: '#FEF08A',
      solid: '#FDE047',
      labelText: '#854D0E',
      labelBg: '#FEF9C3',
      moleculeAtom: '#FACC15',
      moleculeStroke: '#A16207',
    },
    rtpExplanation:
      'Fluorine consists of very small F₂ molecules with weak intermolecular forces, so little thermal energy is needed to separate them. Both its melting and boiling points are far below 25 °C.',
    reactivityExplanation:
      'Fluorine has only 2 electron shells. Its outer shell is very close to the positive nucleus with minimal inner-shell shielding, so it attracts an incoming electron most strongly.',
  },
  Cl: {
    id: 'Cl',
    symbol: 'Cl',
    formula: 'Cl₂',
    name: 'Chlorine',
    atomicNumber: 17,
    relativeAtomicMass: 35.5,
    electronConfig: '2,8,7',
    shells: [2, 8, 7],
    meltingPointC: -101,
    boilingPointC: -34,
    densityGcm3: 0.0032,
    stateAtRtp: 'Gas',
    appearanceRtp: 'Pale yellow-green gas',
    vapourColorDesc: 'Pale yellow-green gas',
    reactivityRank: 2,
    reactivityScore: 82,
    atomicRadiusPm: 99,
    colorSwatch: {
      gas: 'rgba(217, 249, 157, 0.55)',
      gasBorder: '#84CC16',
      liquid: '#BEF264',
      solid: '#A3E635',
      labelText: '#3F6212',
      labelBg: '#ECFCCB',
      moleculeAtom: '#A3E635',
      moleculeStroke: '#4D7C0F',
    },
    rtpExplanation:
      'At room temperature and pressure (25 °C), chlorine is well above its boiling point (−34 °C). Its diatomic Cl₂ molecules have weak intermolecular forces, so they move freely far apart as a pale yellow-green gas.',
    reactivityExplanation:
      'Chlorine has 3 electron shells (2,8,7). Because its outer shell is relatively close to the nucleus, the positive nuclear charge strongly attracts 1 extra electron to form a Cl⁻ ion.',
  },
  Br: {
    id: 'Br',
    symbol: 'Br',
    formula: 'Br₂',
    name: 'Bromine',
    atomicNumber: 35,
    relativeAtomicMass: 80,
    electronConfig: '2,8,18,7',
    shells: [2, 8, 18, 7],
    meltingPointC: -7,
    boilingPointC: 59,
    densityGcm3: 3.12,
    stateAtRtp: 'Liquid',
    appearanceRtp: 'Red-brown liquid',
    vapourColorDesc: 'Red-brown liquid giving off brown vapour',
    reactivityRank: 3,
    reactivityScore: 56,
    atomicRadiusPm: 114,
    colorSwatch: {
      gas: 'rgba(194, 65, 12, 0.36)',
      gasBorder: '#C2410C',
      liquid: '#9A3412',
      solid: '#7C2D12',
      labelText: '#7C2D12',
      labelBg: '#FFEDD5',
      moleculeAtom: '#C2410C',
      moleculeStroke: '#7C2D12',
    },
    rtpExplanation:
      'At 25 °C, bromine sits between its melting point (−7 °C) and boiling point (59 °C). Larger Br₂ molecules have stronger intermolecular forces than Cl₂, holding them together as a dense, volatile red-brown liquid.',
    reactivityExplanation:
      'Bromine has 4 electron shells (2,8,18,7). The larger atomic radius and extra shielding from inner shells weaken the nuclear pull on an incoming electron compared with chlorine.',
  },
  I: {
    id: 'I',
    symbol: 'I',
    formula: 'I₂',
    name: 'Iodine',
    atomicNumber: 53,
    relativeAtomicMass: 127,
    electronConfig: '2,8,18,18,7',
    shells: [2, 8, 18, 18, 7],
    meltingPointC: 114,
    boilingPointC: 184,
    densityGcm3: 4.93,
    stateAtRtp: 'Solid',
    appearanceRtp: 'Grey-black solid',
    vapourColorDesc: 'Purple vapour when warmed',
    reactivityRank: 4,
    reactivityScore: 34,
    atomicRadiusPm: 133,
    colorSwatch: {
      gas: 'rgba(126, 34, 206, 0.44)',
      gasBorder: '#7E22CE',
      liquid: '#4C1D95',
      solid: '#1E293B',
      labelText: '#334155',
      labelBg: '#E2E8F0',
      moleculeAtom: '#475569',
      moleculeStroke: '#0F172A',
    },
    rtpExplanation:
      'At 25 °C, iodine is below its melting point (114 °C). Large I₂ molecules have the strongest intermolecular forces of these three halogens, packing into a grey-black crystalline solid that sublimes to purple vapour on gentle heating.',
    reactivityExplanation:
      'Iodine has 5 electron shells (2,8,18,18,7). Its outer shell is furthest from the nucleus with strong inner-shell shielding, making it hardest for iodine to attract and gain an incoming electron.',
  },
  At: {
    id: 'At',
    symbol: 'At',
    formula: 'At₂',
    name: 'Astatine',
    atomicNumber: 85,
    relativeAtomicMass: 210,
    electronConfig: '2,8,18,32,18,7',
    shells: [2, 8, 18, 32, 18, 7],
    meltingPointC: 302,
    boilingPointC: 337,
    densityGcm3: 6.35,
    stateAtRtp: 'Solid',
    appearanceRtp: 'Black solid (predicted)',
    vapourColorDesc: 'Dark vapour at high temperature',
    reactivityRank: 5,
    reactivityScore: 15,
    atomicRadiusPm: 145,
    colorSwatch: {
      gas: 'rgba(30, 41, 59, 0.45)',
      gasBorder: '#1E293B',
      liquid: '#0F172A',
      solid: '#090D16',
      labelText: '#0F172A',
      labelBg: '#E2E8F0',
      moleculeAtom: '#1E293B',
      moleculeStroke: '#020617',
    },
    rtpExplanation:
      'Following the Group VII trend, astatine has the largest diatomic molecules and strongest intermolecular forces, so it has the highest melting and boiling points and is a black solid at r.t.p.',
    reactivityExplanation:
      'With 6 electron shells, astatine has the largest atomic radius and greatest shielding in Group VII, making it the least reactive halogen shown.',
  },
};

export const CORE_HALOGEN_IDS: CoreHalogenId[] = ['Cl', 'Br', 'I'];
export const TREND_HALOGEN_IDS: HalogenId[] = ['F', 'Cl', 'Br', 'I'];

export interface DisplacementReactionResult {
  halogen: CoreHalogenId;
  halide: HalideId;
  reacts: boolean;
  initialTubeColor: string;
  addedDropColor: string;
  finalColor: string;
  finalColorWithStarch: string;
  observation: string;
  observationWithStarch: string;
  symbolEquation: string;
  ionicEquation: string;
  explanation: string;
  redoxNote: string;
}

export const DISPLACEMENT_MATRIX: Record<
  CoreHalogenId,
  Record<HalideId, DisplacementReactionResult>
> = {
  Cl: {
    KCl: {
      halogen: 'Cl',
      halide: 'KCl',
      reacts: false,
      initialTubeColor: 'rgba(226, 232, 240, 0.35)',
      addedDropColor: 'rgba(217, 249, 157, 0.7)',
      finalColor: 'rgba(236, 252, 203, 0.42)',
      finalColorWithStarch: 'rgba(236, 252, 203, 0.42)',
      observation: 'No visible colour change (remains colourless / very pale yellow-green)',
      observationWithStarch: 'No reaction; starch remains colourless (no iodine present)',
      symbolEquation: 'Cl₂(aq) + KCl(aq) → No reaction',
      ionicEquation: 'Cl₂(aq) + Cl⁻(aq) → No displacement',
      explanation:
        'Both the added halogen and the halide ion are chlorine. Chlorine cannot displace chloride ions from its own salt.',
      redoxNote: 'No electron transfer occurs.',
    },
    KBr: {
      halogen: 'Cl',
      halide: 'KBr',
      reacts: true,
      initialTubeColor: 'rgba(226, 232, 240, 0.35)',
      addedDropColor: 'rgba(217, 249, 157, 0.7)',
      finalColor: 'rgba(234, 88, 12, 0.72)',
      finalColorWithStarch: 'rgba(234, 88, 12, 0.72)',
      observation: 'Colourless solution turns orange / red-brown as bromine (Br₂) forms',
      observationWithStarch: 'Turns orange / red-brown (starch stays unstained because no I₂ is formed)',
      symbolEquation: 'Cl₂(aq) + 2KBr(aq) → 2KCl(aq) + Br₂(aq)',
      ionicEquation: 'Cl₂(aq) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(aq)',
      explanation:
        'Chlorine is more reactive than bromine, so chlorine displaces bromide ions from potassium bromide solution, forming aqueous bromine (orange/red-brown).',
      redoxNote: 'Cl₂ gains electrons (reduced to Cl⁻); Br⁻ loses electrons (oxidised to Br₂).',
    },
    KI: {
      halogen: 'Cl',
      halide: 'KI',
      reacts: true,
      initialTubeColor: 'rgba(226, 232, 240, 0.35)',
      addedDropColor: 'rgba(217, 249, 157, 0.7)',
      finalColor: 'rgba(120, 53, 15, 0.82)',
      finalColorWithStarch: 'rgba(30, 27, 75, 0.92)',
      observation: 'Colourless solution turns brown (or dark yellow-brown) as iodine (I₂) forms',
      observationWithStarch: 'Turns deep blue-black immediately, confirming displaced iodine (I₂)',
      symbolEquation: 'Cl₂(aq) + 2KI(aq) → 2KCl(aq) + I₂(aq)',
      ionicEquation: 'Cl₂(aq) + 2I⁻(aq) → 2Cl⁻(aq) + I₂(aq)',
      explanation:
        'Chlorine is much more reactive than iodine. It pulls electrons away from iodide ions, displacing aqueous iodine (brown solution).',
      redoxNote: 'Cl₂ gains electrons (reduced to Cl⁻); I⁻ loses electrons (oxidised to I₂).',
    },
  },
  Br: {
    KCl: {
      halogen: 'Br',
      halide: 'KCl',
      reacts: false,
      initialTubeColor: 'rgba(226, 232, 240, 0.35)',
      addedDropColor: 'rgba(234, 88, 12, 0.78)',
      finalColor: 'rgba(251, 146, 60, 0.38)',
      finalColorWithStarch: 'rgba(251, 146, 60, 0.38)',
      observation: 'No displacement reaction (solution only shows diluted pale orange bromine water)',
      observationWithStarch: 'No displacement reaction; starch shows no blue-black colour',
      symbolEquation: 'Br₂(aq) + KCl(aq) → No reaction',
      ionicEquation: 'Br₂(aq) + Cl⁻(aq) → No displacement',
      explanation:
        'Bromine is less reactive than chlorine, so bromine cannot displace chloride ions from potassium chloride.',
      redoxNote: 'Cl⁻ holds its outer electron more tightly than Br can attract it.',
    },
    KBr: {
      halogen: 'Br',
      halide: 'KBr',
      reacts: false,
      initialTubeColor: 'rgba(226, 232, 240, 0.35)',
      addedDropColor: 'rgba(234, 88, 12, 0.78)',
      finalColor: 'rgba(251, 146, 60, 0.38)',
      finalColorWithStarch: 'rgba(251, 146, 60, 0.38)',
      observation: 'No reaction (added bromine simply mixes into KBr(aq))',
      observationWithStarch: 'No reaction; no iodine is formed',
      symbolEquation: 'Br₂(aq) + KBr(aq) → No reaction',
      ionicEquation: 'Br₂(aq) + Br⁻(aq) → No displacement',
      explanation:
        'A halogen cannot displace ions of the same element from solution.',
      redoxNote: 'No net electron transfer takes place.',
    },
    KI: {
      halogen: 'Br',
      halide: 'KI',
      reacts: true,
      initialTubeColor: 'rgba(226, 232, 240, 0.35)',
      addedDropColor: 'rgba(234, 88, 12, 0.78)',
      finalColor: 'rgba(113, 63, 18, 0.86)',
      finalColorWithStarch: 'rgba(30, 27, 75, 0.92)',
      observation: 'Colourless KI(aq) turns dark brown as iodine (I₂) is displaced',
      observationWithStarch: 'Turns deep blue-black immediately, confirming displaced iodine (I₂)',
      symbolEquation: 'Br₂(aq) + 2KI(aq) → 2KBr(aq) + I₂(aq)',
      ionicEquation: 'Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)',
      explanation:
        'Bromine is more reactive than iodine, so bromine displaces iodide ions from potassium iodide, forming brown aqueous iodine.',
      redoxNote: 'Br₂ gains electrons (reduced to Br⁻); I⁻ loses electrons (oxidised to I₂).',
    },
  },
  I: {
    KCl: {
      halogen: 'I',
      halide: 'KCl',
      reacts: false,
      initialTubeColor: 'rgba(226, 232, 240, 0.35)',
      addedDropColor: 'rgba(120, 53, 15, 0.78)',
      finalColor: 'rgba(161, 98, 7, 0.34)',
      finalColorWithStarch: 'rgba(30, 27, 75, 0.65)',
      observation: 'No displacement reaction (only diluted pale yellow-brown iodine water remains)',
      observationWithStarch: 'No displacement; starch turns blue-black only from the added iodine itself',
      symbolEquation: 'I₂(aq) + KCl(aq) → No reaction',
      ionicEquation: 'I₂(aq) + Cl⁻(aq) → No displacement',
      explanation:
        'Iodine is less reactive than chlorine, so iodine cannot displace chloride ions from potassium chloride.',
      redoxNote: 'No displacement occurs; I₂ cannot oxidise Cl⁻.',
    },
    KBr: {
      halogen: 'I',
      halide: 'KBr',
      reacts: false,
      initialTubeColor: 'rgba(226, 232, 240, 0.35)',
      addedDropColor: 'rgba(120, 53, 15, 0.78)',
      finalColor: 'rgba(161, 98, 7, 0.34)',
      finalColorWithStarch: 'rgba(30, 27, 75, 0.65)',
      observation: 'No displacement reaction (only diluted pale yellow-brown iodine water remains)',
      observationWithStarch: 'No displacement; starch detects the unreacted I₂(aq) added',
      symbolEquation: 'I₂(aq) + KBr(aq) → No reaction',
      ionicEquation: 'I₂(aq) + Br⁻(aq) → No displacement',
      explanation:
        'Iodine is less reactive than bromine, so iodine cannot displace bromide ions from potassium bromide.',
      redoxNote: 'No displacement occurs; I₂ cannot oxidise Br⁻.',
    },
    KI: {
      halogen: 'I',
      halide: 'KI',
      reacts: false,
      initialTubeColor: 'rgba(226, 232, 240, 0.35)',
      addedDropColor: 'rgba(120, 53, 15, 0.78)',
      finalColor: 'rgba(146, 64, 14, 0.45)',
      finalColorWithStarch: 'rgba(30, 27, 75, 0.75)',
      observation: 'No displacement reaction (iodine dissolves in KI(aq) to form a brown solution)',
      observationWithStarch: 'No displacement; starch detects the added iodine in solution',
      symbolEquation: 'I₂(aq) + KI(aq) → No displacement',
      ionicEquation: 'I₂(aq) + I⁻(aq) → No displacement',
      explanation:
        'Iodine cannot displace iodide ions of the same element.',
      redoxNote: 'No net displacement occurs.',
    },
  },
};

export interface QuizQuestion {
  id: string;
  tag: string;
  prompt: string;
  clues: { label: string; value: string }[];
  visualHint: {
    color: string;
    state: MatterState;
    symbolLabel: string;
  };
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    tag: 'Mystery Specimen at r.t.p.',
    prompt:
      'A student examines a sealed glass flask containing Mystery Element X at room temperature and pressure (25 °C). Which halogen is Element X?',
    clues: [
      { label: 'State at r.t.p.', value: 'Liquid' },
      { label: 'Appearance', value: 'Red-brown liquid giving off brown vapour' },
      { label: 'Boiling point', value: '59 °C' },
    ],
    visualHint: {
      color: '#9A3412',
      state: 'Liquid',
      symbolLabel: 'X₂',
    },
    options: ['Chlorine (Cl₂)', 'Bromine (Br₂)', 'Iodine (I₂)', 'Fluorine (F₂)'],
    correctIndex: 1,
    explanation:
      'Bromine (Br₂) is the only non-metal element that is a liquid at r.t.p. (25 °C). It is a volatile red-brown liquid with a melting point of −7 °C and boiling point of 59 °C.',
  },
  {
    id: 'q2',
    tag: 'Mystery Specimen Heating Test',
    prompt:
      'Mystery Element Y is a shiny grey-black crystalline solid at 25 °C. When gently warmed in a fume cupboard, it produces a vivid purple vapour. Identify Y.',
    clues: [
      { label: 'State at r.t.p.', value: 'Solid' },
      { label: 'Melting point', value: '114 °C' },
      { label: 'Vapour colour', value: 'Purple' },
    ],
    visualHint: {
      color: '#1E293B',
      state: 'Solid',
      symbolLabel: 'Y₂',
    },
    options: ['Chlorine (Cl₂)', 'Bromine (Br₂)', 'Iodine (I₂)', 'Fluorine (F₂)'],
    correctIndex: 2,
    explanation:
      'Iodine (I₂) is a grey-black solid at r.t.p. Because its I₂ molecules are large, they have strong intermolecular forces and sublime directly into a purple vapour when warmed.',
  },
  {
    id: 'q3',
    tag: 'Predicting Group VII Trends (IGCSE 0620)',
    prompt:
      'Astatine (At₂) sits directly below iodine in Group VII. Using the physical trends down the group, predict the appearance and state of astatine at r.t.p.',
    clues: [
      { label: 'Cl₂ at r.t.p.', value: 'Pale yellow-green gas' },
      { label: 'Br₂ at r.t.p.', value: 'Red-brown liquid' },
      { label: 'I₂ at r.t.p.', value: 'Grey-black solid' },
    ],
    visualHint: {
      color: '#090D16',
      state: 'Solid',
      symbolLabel: 'At₂',
    },
    options: [
      'Pale yellow gas',
      'Orange liquid',
      'Black solid',
      'Green liquid',
    ],
    correctIndex: 2,
    explanation:
      'Going down Group VII, colour gets darker and melting/boiling points increase. Since iodine is already a grey-black solid, astatine below it is predicted to be a black solid at r.t.p.',
  },
  {
    id: 'q4',
    tag: 'Displacement Mystery Test',
    prompt:
      'A colourless halogen gas Z₂ is bubbled into aqueous potassium bromide, KBr(aq). The solution turns orange / red-brown. What is Z₂?',
    clues: [
      { label: 'Halide tested', value: 'KBr(aq) — colourless' },
      { label: 'Observation', value: 'Turns orange / red-brown' },
      { label: 'Product formed', value: 'Aqueous bromine, Br₂(aq)' },
    ],
    visualHint: {
      color: '#EA580C',
      state: 'Liquid',
      symbolLabel: 'Br₂',
    },
    options: [
      'Iodine (I₂)',
      'Chlorine (Cl₂)',
      'Bromine (Br₂)',
      'Astatine (At₂)',
    ],
    correctIndex: 1,
    explanation:
      'Chlorine (Cl₂) is more reactive than bromine, so it displaces bromide ions: Cl₂(aq) + 2KBr(aq) → 2KCl(aq) + Br₂(aq). The displaced bromine turns the solution orange / red-brown.',
  },
  {
    id: 'q5',
    tag: 'Atomic Structure & Reactivity',
    prompt:
      'Why is chlorine (2,8,7) more reactive than iodine (2,8,18,18,7) when reacting with potassium iodide?',
    clues: [
      { label: 'Chlorine shells', value: '3 electron shells' },
      { label: 'Iodine shells', value: '5 electron shells' },
      { label: 'Reaction type', value: 'Gaining 1 outer electron' },
    ],
    visualHint: {
      color: '#A3E635',
      state: 'Gas',
      symbolLabel: 'Cl₂',
    },
    options: [
      'Chlorine loses its outer electron more easily than iodine',
      'Chlorine has fewer shells, so its nucleus attracts an incoming electron more strongly',
      'Iodine is a solid and solids can never react with liquids',
      'Chlorine has 8 electrons in its outer shell already',
    ],
    correctIndex: 1,
    explanation:
      'Halogens react by gaining 1 electron. Chlorine has fewer electron shells and a smaller atomic radius, so there is less shielding and stronger electrostatic attraction between the positive nucleus and an incoming electron.',
  },
  {
    id: 'q6',
    tag: 'Boiling Point & Intermolecular Forces',
    prompt:
      'Mystery Element W has a melting point of −101 °C and a boiling point of −34 °C. What is Element W and why is its boiling point lower than bromine (59 °C)?',
    clues: [
      { label: 'Melting point', value: '−101 °C' },
      { label: 'Boiling point', value: '−34 °C' },
      { label: 'State at 25 °C', value: 'Gas' },
    ],
    visualHint: {
      color: '#BEF264',
      state: 'Gas',
      symbolLabel: 'W₂',
    },
    options: [
      'Chlorine (Cl₂) — smaller molecules with weaker intermolecular forces',
      'Iodine (I₂) — stronger covalent bonds inside the molecule',
      'Bromine (Br₂) — weaker ionic bonds between atoms',
      'Chlorine (Cl₂) — weaker covalent bonds between the two Cl atoms',
    ],
    correctIndex: 0,
    explanation:
      'W is chlorine (Cl₂). Remember for IGCSE 0620: boiling depends on the intermolecular forces between molecules, NOT breaking covalent bonds inside the molecule. Cl₂ is smaller than Br₂, so it has weaker intermolecular forces.',
  },
];
