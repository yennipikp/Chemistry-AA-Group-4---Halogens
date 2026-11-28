import React, { useEffect, useState } from 'react';
import { RotateCcw, Zap } from 'lucide-react';
import { HALOGENS, HalogenId, TREND_HALOGEN_IDS } from '../data/halogensData';

type TrendMetric = 'reactivity' | 'boiling' | 'melting' | 'density';

export const TrendsExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<HalogenId>('Cl');
  const [metric, setMetric] = useState<TrendMetric>('reactivity');
  const [gainPhase, setGainPhase] = useState<'idle' | 'attracting' | 'gained'>('idle');

  const spec = HALOGENS[selectedId];

  useEffect(() => {
    setGainPhase('idle');
  }, [selectedId]);

  useEffect(() => {
    if (gainPhase !== 'attracting') return;
    // Faster attraction for smaller atoms (F, Cl), slower for larger atoms (Br, I)
    const durationMs =
      selectedId === 'F'
        ? 450
        : selectedId === 'Cl'
        ? 650
        : selectedId === 'Br'
        ? 1050
        : 1500;
    const timer = window.setTimeout(() => {
      setGainPhase('gained');
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, [gainPhase, selectedId]);

  const shellCount = spec.shells.length;
  // Scale outer radius proportionally to number of shells so students visually see atomic radius growing
  const visualScaleRadius = (index: number) => {
    const base = 28 + index * 20;
    return base;
  };
  const outerRadius = visualScaleRadius(shellCount - 1);

  const metricConfig: Record<
    TrendMetric,
    {
      title: string;
      unit: string;
      trendSummary: string;
      getValue: (id: HalogenId) => number;
      formatValue: (val: number) => string;
      barPercent: (val: number) => number;
    }
  > = {
    reactivity: {
      title: 'Ease of Gaining 1 Electron (Reactivity)',
      unit: 'Relative scale',
      trendSummary:
        'Decreases down Group VII: more electron shells mean a larger radius and greater shielding, so the nucleus attracts incoming electrons more weakly.',
      getValue: (id) => HALOGENS[id].reactivityScore,
      formatValue: (val) => `${val}%`,
      barPercent: (val) => val,
    },
    boiling: {
      title: 'Boiling Point (°C)',
      unit: '°C',
      trendSummary:
        'Increases down Group VII: diatomic molecules become larger with more electrons, creating stronger intermolecular forces that need more heat energy to overcome.',
      getValue: (id) => HALOGENS[id].boilingPointC,
      formatValue: (val) => `${val} °C`,
      barPercent: (val) => Math.max(8, ((val + 220) / 420) * 100),
    },
    melting: {
      title: 'Melting Point (°C)',
      unit: '°C',
      trendSummary:
        'Increases down Group VII: stronger intermolecular forces between larger X₂ molecules raise the temperature needed to melt the solid.',
      getValue: (id) => HALOGENS[id].meltingPointC,
      formatValue: (val) => `${val} °C`,
      barPercent: (val) => Math.max(8, ((val + 240) / 380) * 100),
    },
    density: {
      title: 'Density at r.t.p. (g/cm³)',
      unit: 'g/cm³',
      trendSummary:
        'Increases down Group VII: relative atomic mass rises sharply and particles pack closer together as state changes from gas to liquid to solid.',
      getValue: (id) => HALOGENS[id].densityGcm3,
      formatValue: (val) => `${val} g/cm³`,
      barPercent: (val) => Math.max(5, (val / 5.2) * 100),
    },
  };

  const activeMetric = metricConfig[metric];

  // Outer shell coordinates for the 8th (incoming) slot at angle 0 (right side)
  const incomingTargetX = 160 + outerRadius;
  const incomingTargetY = 145;
  const incomingStartX = 315;
  const incomingStartY = 145;

  const electronX =
    gainPhase === 'idle'
      ? incomingStartX
      : gainPhase === 'attracting'
      ? incomingTargetX + 18
      : incomingTargetX;

  const transitionDuration =
    selectedId === 'F'
      ? '420ms'
      : selectedId === 'Cl'
      ? '620ms'
      : selectedId === 'Br'
      ? '1020ms'
      : '1460ms';

  return (
    <section id="trends" className="scroll-mt-8 py-10 border-b border-slate-200">
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            02. Atomic Structure &amp; Down-Group Trends
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Why Reactivity Decreases Down Group VII
          </h2>
        </div>
        <p className="text-sm text-slate-600">
          Compare electron shells and test how strongly each nucleus pulls in a 8th outer electron.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Zone: Interactive Bohr Model + Trend Chart */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-medium text-slate-500">
                Bohr Shell Model · Proton No. {spec.atomicNumber}
              </span>
              <h3 className="text-lg font-semibold text-slate-900">
                {gainPhase === 'gained'
                  ? `${spec.name} Ion (${spec.symbol}⁻) · Config ${spec.shells
                      .slice(0, -1)
                      .join(',')},8`
                  : `${spec.name} Atom (${spec.symbol}) · Config ${spec.electronConfig}`}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setGainPhase('attracting')}
                disabled={gainPhase !== 'idle'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 disabled:text-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>
                  {gainPhase === 'gained'
                    ? 'Electron Gained'
                    : gainPhase === 'attracting'
                    ? 'Attracting e⁻...'
                    : 'Test Electron Gain'}
                </span>
              </button>
              {gainPhase !== 'idle' && (
                <button
                  type="button"
                  onClick={() => setGainPhase('idle')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive SVG Atomic Diagram */}
          <div className="relative bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center">
            <svg
              viewBox="0 0 360 290"
              className="w-full max-w-[420px] h-auto"
              role="img"
              aria-label={`Electron shell diagram of ${spec.name} with ${shellCount} shells`}
            >
              {/* Attraction force vector line between nucleus and incoming electron */}
              <line
                x1={160}
                y1={145}
                x2={electronX}
                y2={145}
                stroke={
                  selectedId === 'F' || selectedId === 'Cl' ? '#0284C7' : '#94A3B8'
                }
                strokeWidth={selectedId === 'F' ? 2.5 : selectedId === 'Cl' ? 2 : 1.3}
                strokeDasharray="4 4"
              />

              {/* Concentric Shells */}
              {spec.shells.map((electronsInShell, sIdx) => {
                const r = visualScaleRadius(sIdx);
                const isOuter = sIdx === shellCount - 1;
                // Place existing electrons evenly; leave angle=0 open on outer shell for the incoming 8th electron
                const totalSlots = isOuter ? 8 : electronsInShell;
                return (
                  <g key={sIdx}>
                    <circle
                      cx={160}
                      cy={145}
                      r={r}
                      fill="none"
                      stroke={isOuter ? '#0284C7' : '#CBD5E1'}
                      strokeWidth={isOuter ? 1.8 : 1.2}
                    />
                    {Array.from({ length: electronsInShell }).map((_, eIdx) => {
                      const slotOffset = isOuter ? eIdx + 1 : eIdx;
                      const angle = (slotOffset / totalSlots) * Math.PI * 2;
                      const ex = 160 + Math.cos(angle) * r;
                      const ey = 145 + Math.sin(angle) * r;
                      return (
                        <circle
                          key={eIdx}
                          cx={ex}
                          cy={ey}
                          r={isOuter ? 4.2 : 3.2}
                          fill={isOuter ? '#0369A1' : '#64748B'}
                        />
                      );
                    })}
                  </g>
                );
              })}

              {/* Open 8th valence slot indicator on outer shell */}
              {gainPhase !== 'gained' && (
                <circle
                  cx={incomingTargetX}
                  cy={incomingTargetY}
                  r={6.5}
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth={1.5}
                  strokeDasharray="2.5 2.5"
                />
              )}

              {/* Positive Nucleus */}
              <circle cx={160} cy={145} r={16} fill="#0F172A" />
              <text
                x={160}
                y={149}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                +{spec.atomicNumber}
              </text>

              {/* Animated Incoming Electron */}
              <g
                style={{
                  transform: `translate(${electronX - incomingStartX}px, 0px)`,
                  transition: `transform ${transitionDuration} cubic-bezier(0.16, 1, 0.3, 1)`,
                }}
              >
                <circle cx={incomingStartX} cy={145} r={6} fill="#DC2626" />
                <text
                  x={incomingStartX}
                  y={131}
                  textAnchor="middle"
                  fill="#B91C1C"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  e⁻
                </text>
              </g>

              {/* Radius annotation bar */}
              <text
                x={16}
                y={24}
                fill="#475569"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                Shells: {shellCount} · Radius: {spec.atomicRadiusPm} pm
              </text>
              <text
                x={16}
                y={274}
                fill={gainPhase === 'gained' ? '#047857' : '#475569'}
                fontSize="11"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {gainPhase === 'gained'
                  ? `Formed full outer shell: ${spec.symbol}⁻ halide ion (1− charge)`
                  : `7 outer electrons · Needs 1 electron for full outer shell`}
              </text>
            </svg>
          </div>

          {/* Interactive Trend Bar Chart */}
          <div className="pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h4 className="text-sm font-semibold text-slate-900">
                {activeMetric.title}
              </h4>
              <span className="text-xs font-mono text-slate-500">
                Unit: {activeMetric.unit}
              </span>
            </div>

            <div className="space-y-2.5">
              {TREND_HALOGEN_IDS.map((id) => {
                const item = HALOGENS[id];
                const rawVal = activeMetric.getValue(id);
                const widthPct = activeMetric.barPercent(rawVal);
                const isSelected = id === selectedId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedId(id)}
                    className={`w-full text-left p-2.5 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50/70 border-sky-300'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-slate-900">
                        {item.name} ({item.formula})
                      </span>
                      <span className="font-mono tabular-nums font-semibold text-slate-800">
                        {activeMetric.formatValue(rawVal)}
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isSelected ? 'bg-sky-600' : 'bg-slate-500'
                        }`}
                        style={{ width: `${Math.min(100, Math.max(4, widthPct))}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Zone: Controls & Clear Explanations */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {/* Element Picker */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">
                Select Group VII Atom
              </label>
              <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {TREND_HALOGEN_IDS.map((id) => {
                  const item = HALOGENS[id];
                  const active = id === selectedId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedId(id)}
                      className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {item.symbol} ({item.atomicNumber})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Trend Variable Picker */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">
                Trend Variable to Graph
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'reactivity', label: 'Reactivity' },
                    { id: 'boiling', label: 'Boiling Point' },
                    { id: 'melting', label: 'Melting Point' },
                    { id: 'density', label: 'Density' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMetric(opt.id)}
                    className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors text-left cursor-pointer ${
                      metric === opt.id
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Atom Key Numbers */}
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <dt className="text-xs text-slate-500">Electron Shells</dt>
                <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                  {shellCount} shells ({spec.electronConfig})
                </dd>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <dt className="text-xs text-slate-500">Reactivity Rank</dt>
                <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                  #{spec.reactivityRank} in Group VII
                </dd>
              </div>
            </dl>
          </div>

          {/* Two concise IGCSE explanations */}
          <div className="space-y-3">
            <div className="p-4 bg-sky-50/60 border border-sky-200 rounded-lg">
              <h4 className="text-xs font-semibold text-sky-900 mb-1">
                Why {spec.name} has this reactivity
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {spec.reactivityExplanation}
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="text-xs font-semibold text-slate-900 mb-1">
                Trend Rule: {activeMetric.title}
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeMetric.trendSummary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
