import React, { useEffect, useState } from 'react';
import { CheckCircle2, Droplets, MinusCircle, RotateCcw } from 'lucide-react';
import {
  CORE_HALOGEN_IDS,
  CoreHalogenId,
  DISPLACEMENT_MATRIX,
  HALOGENS,
  HalideId,
} from '../data/halogensData';

const HALIDE_OPTIONS: { id: HalideId; label: string; ion: string }[] = [
  { id: 'KCl', label: 'Potassium chloride', ion: 'Cl⁻(aq)' },
  { id: 'KBr', label: 'Potassium bromide', ion: 'Br⁻(aq)' },
  { id: 'KI', label: 'Potassium iodide', ion: 'I⁻(aq)' },
];

export const DisplacementLab: React.FC = () => {
  const [selectedHalogen, setSelectedHalogen] = useState<CoreHalogenId>('Cl');
  const [selectedHalide, setSelectedHalide] = useState<HalideId>('KBr');
  const [useStarch, setUseStarch] = useState<boolean>(false);
  const [testState, setTestState] = useState<'ready' | 'pouring' | 'reacted'>('ready');
  const [testedPairs, setTestedPairs] = useState<Record<string, boolean>>({});

  const result = DISPLACEMENT_MATRIX[selectedHalogen][selectedHalide];

  // Reset tube state cleanly whenever reagents change
  useEffect(() => {
    setTestState('ready');
  }, [selectedHalogen, selectedHalide]);

  const handlePour = () => {
    if (testState === 'pouring') return;
    setTestState('pouring');
    window.setTimeout(() => {
      setTestState('reacted');
      setTestedPairs((prev) => ({
        ...prev,
        [`${selectedHalogen}-${selectedHalide}`]: true,
      }));
    }, 650);
  };

  const tubeColor =
    testState === 'reacted'
      ? useStarch
        ? result.finalColorWithStarch
        : result.finalColor
      : result.initialTubeColor;

  const testedCount = Object.keys(testedPairs).length;

  return (
    <section id="displacement" className="scroll-mt-8 py-10 border-b border-slate-200">
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            03. Halogen Displacement Reactions
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Virtual Displacement Test Tube Lab
          </h2>
        </div>
        <p className="text-sm text-slate-600 font-mono tabular-nums">
          Combinations tested: {testedCount} / 9
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Zone: Test Tube Stage + 3x3 Matrix */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-medium text-slate-500">
                Aqueous Mixing Bench
              </span>
              <h3 className="text-lg font-semibold text-slate-900">
                Add {HALOGENS[selectedHalogen].formula}(aq) to {selectedHalide}(aq)
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePour}
                disabled={testState === 'pouring'}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Droplets className="w-3.5 h-3.5" />
                <span>
                  {testState === 'pouring'
                    ? 'Adding drops...'
                    : testState === 'reacted'
                    ? 'Test Again'
                    : 'Pour & Test'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setTestState('ready')}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Tube</span>
              </button>
            </div>
          </div>

          {/* Interactive Test Tube Apparatus */}
          <div className="relative bg-slate-50 border border-slate-200 rounded-xl py-6 px-4 flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 360 280"
              className="w-full max-w-[380px] h-auto"
              role="img"
              aria-label={`Test tube showing ${selectedHalide} aqueous solution`}
            >
              {/* Pipette Dropper at top */}
              <g transform="translate(168, 12)">
                <rect x="4" y="0" width="16" height="18" rx="4" fill="#334155" />
                <path d="M7 18 L17 18 L14 58 L10 58 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
                <path
                  d="M8.5 30 L15.5 30 L13.8 56 L10.2 56 Z"
                  fill={result.addedDropColor}
                />
                <text
                  x="30"
                  y="36"
                  fill="#334155"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {HALOGENS[selectedHalogen].formula}(aq)
                </text>
              </g>

              {/* Falling droplets during pouring */}
              {testState === 'pouring' && (
                <g>
                  <circle cx="180" cy="92" r="4.5" fill={result.addedDropColor}>
                    <animate
                      attributeName="cy"
                      from="76"
                      to="158"
                      dur="0.55s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle cx="180" cy="122" r="4" fill={result.addedDropColor}>
                    <animate
                      attributeName="cy"
                      from="92"
                      to="166"
                      dur="0.55s"
                      begin="0.2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </g>
              )}

              {/* Test Tube Holder Clamp */}
              <rect x="96" y="132" width="44" height="8" rx="2" fill="#94A3B8" />
              <rect x="86" y="110" width="12" height="145" rx="3" fill="#64748B" />
              <rect x="64" y="248" width="168" height="10" rx="3" fill="#475569" />

              {/* Test Tube Glass Outline & Liquid */}
              <defs>
                <clipPath id="tubeLiquidClip">
                  <path d="M144 108 L216 108 L216 210 A36 36 0 0 1 144 210 Z" />
                </clipPath>
              </defs>

              <g clipPath="url(#tubeLiquidClip)">
                <rect
                  x="144"
                  y="152"
                  width="72"
                  height="100"
                  fill={tubeColor}
                  style={{ transition: 'fill 450ms ease' }}
                />
                {/* Meniscus highlight */}
                <ellipse
                  cx="180"
                  cy="152"
                  rx="36"
                  ry="4.5"
                  fill="rgba(255,255,255,0.45)"
                />
              </g>

              {/* Glass Rim & Walls */}
              <path
                d="M140 102 L144 108 L144 210 A36 36 0 0 0 216 210 L216 108 L220 102"
                fill="none"
                stroke="#64748B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <ellipse
                cx="180"
                cy="102"
                rx="40"
                ry="4"
                fill="none"
                stroke="#64748B"
                strokeWidth="2"
              />
              {/* Glass reflection stripe */}
              <line
                x1="152"
                y1="118"
                x2="152"
                y2="212"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Tube label */}
              <text
                x="236"
                y="188"
                fill="#0F172A"
                fontSize="12"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {selectedHalide}(aq)
              </text>
              <text
                x="236"
                y="206"
                fill="#475569"
                fontSize="11"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {testState === 'reacted'
                  ? result.reacts
                    ? 'Displaced'
                    : 'No displacement'
                  : 'Initial colourless'}
              </text>
            </svg>
          </div>

          {/* 3x3 Tested Matrix */}
          <div>
            <h4 className="text-xs font-medium text-slate-500 mb-2">
              Reaction Matrix (click any cell to load reagents)
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600">
                    <th className="py-2 px-2 text-left font-medium">Halogen \ Halide</th>
                    {HALIDE_OPTIONS.map((h) => (
                      <th key={h.id} className="py-2 px-2 text-center font-mono font-semibold">
                        {h.id}(aq)
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CORE_HALOGEN_IDS.map((hal) => (
                    <tr key={hal} className="border-b border-slate-100 last:border-b-0">
                      <td className="py-2 px-2 font-mono font-semibold text-slate-800">
                        {HALOGENS[hal].formula}(aq)
                      </td>
                      {HALIDE_OPTIONS.map((halide) => {
                        const cell = DISPLACEMENT_MATRIX[hal][halide.id];
                        const isTested = testedPairs[`${hal}-${halide.id}`];
                        const isCurrent =
                          selectedHalogen === hal && selectedHalide === halide.id;
                        return (
                          <td key={halide.id} className="p-1 text-center">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedHalogen(hal);
                                setSelectedHalide(halide.id);
                              }}
                              className={`w-full py-1.5 px-2 rounded-md border text-[11px] font-medium transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'border-sky-500 bg-sky-50 text-sky-900 font-semibold'
                                  : isTested
                                  ? cell.reacts
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                    : 'border-slate-200 bg-slate-100 text-slate-700'
                                  : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                              }`}
                            >
                              {isTested
                                ? cell.reacts
                                  ? 'Reacts'
                                  : 'No reaction'
                                : 'Untested'}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Zone: Reagent Selectors & Equations */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {/* Added Halogen Picker */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">
                1. Choose Halogen Water to Add
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {CORE_HALOGEN_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedHalogen(id)}
                    className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHalogen === id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {HALOGENS[id].formula}(aq)
                  </button>
                ))}
              </div>
            </div>

            {/* Aqueous Halide Picker */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">
                2. Choose Aqueous Halide Salt in Tube
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {HALIDE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedHalide(opt.id)}
                    className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedHalide === opt.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.id}(aq)
                  </button>
                ))}
              </div>
            </div>

            {/* Starch Indicator Toggle */}
            <label className="flex items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer">
              <div>
                <span className="block text-xs font-semibold text-slate-900">
                  Add Starch Indicator
                </span>
                <span className="block text-[11px] text-slate-600">
                  Turns deep blue-black whenever aqueous iodine (I₂) is present
                </span>
              </div>
              <input
                type="checkbox"
                checked={useStarch}
                onChange={(e) => setUseStarch(e.target.checked)}
                className="w-4 h-4 accent-sky-700 cursor-pointer"
              />
            </label>

            {/* Result Status & Equations */}
            {testState === 'reacted' ? (
              <div className="space-y-3">
                <div
                  className={`p-3.5 rounded-lg border flex items-start gap-2.5 ${
                    result.reacts
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                >
                  {result.reacts ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <MinusCircle className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-semibold">
                      {result.reacts ? 'Displacement Reaction Occurs' : 'No Displacement Reaction'}
                    </p>
                    <p className="text-sm mt-1">
                      {useStarch ? result.observationWithStarch : result.observation}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500">
                      Symbol Equation
                    </span>
                    <code className="block font-mono text-xs font-semibold text-slate-900 mt-0.5">
                      {result.symbolEquation}
                    </code>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500">
                      Ionic Equation
                    </span>
                    <code className="block font-mono text-xs font-semibold text-sky-800 mt-0.5">
                      {result.ionicEquation}
                    </code>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600">
                Click <strong className="text-slate-900">Pour &amp; Test</strong> to add{' '}
                {HALOGENS[selectedHalogen].name.toLowerCase()} water into colourless{' '}
                {selectedHalide}(aq) and observe whether displacement occurs.
              </div>
            )}
          </div>

          {/* Why It Happens Explanation */}
          <div className="p-4 bg-sky-50/60 border border-sky-200 rounded-lg">
            <h4 className="text-xs font-semibold text-sky-900 mb-1">
              Why does this happen?
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {testState === 'reacted'
                ? `${result.explanation} ${result.redoxNote}`
                : 'Rule: A more reactive halogen displaces a less reactive halogen from an aqueous solution of its halide ions (Cl₂ > Br₂ > I₂).'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
