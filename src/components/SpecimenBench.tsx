import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Thermometer } from 'lucide-react';
import {
  CORE_HALOGEN_IDS,
  CoreHalogenId,
  HALOGENS,
  MatterState,
} from '../data/halogensData';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  gridCol: number;
  gridRow: number;
  isSubliming?: boolean;
}

function getMatterState(tempC: number, mp: number, bp: number): MatterState {
  if (tempC < mp) return 'Solid';
  if (tempC < bp) return 'Liquid';
  return 'Gas';
}

export const SpecimenBench: React.FC = () => {
  const [selectedId, setSelectedId] = useState<CoreHalogenId>('Cl');
  const [tempC, setTempC] = useState<number>(25);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  const spec = HALOGENS[selectedId];
  const currentState = getMatterState(tempC, spec.meltingPointC, spec.boilingPointC);
  const isAtRtp = tempC === 25;
  const isIodineSubliming = selectedId === 'I' && tempC >= 55 && tempC < spec.meltingPointC;
  const isBromineVolatile = selectedId === 'Br' && currentState === 'Liquid' && tempC >= 0;

  // Initialize diatomic molecules cleanly
  useEffect(() => {
    const count = 24;
    const cols = 6;
    const list: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      list.push({
        x: 70 + col * 48 + (row % 2) * 14,
        y: 235 + row * 24,
        vx: (Math.random() - 0.5) * 2.4,
        vy: (Math.random() - 0.5) * 2.4,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.06,
        gridCol: col,
        gridRow: row,
        isSubliming: i >= count - 4,
      });
    }
    particlesRef.current = list;
  }, [selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    const width = 420;
    const height = 330;
    const padX = 34;
    const padTop = 36;
    const floorY = height - 24;
    const liquidSurfaceY = height - 125;

    const renderFrame = (tick: number) => {
      ctx.clearRect(0, 0, width, height);

      // Chamber background tint based on element and state
      if (currentState === 'Gas') {
        ctx.fillStyle = spec.colorSwatch.gas;
        ctx.fillRect(0, 0, width, height);
      } else if (currentState === 'Liquid') {
        if (isBromineVolatile) {
          const grad = ctx.createLinearGradient(0, 0, 0, liquidSurfaceY);
          grad.addColorStop(0, 'rgba(194, 65, 12, 0.12)');
          grad.addColorStop(1, 'rgba(194, 65, 12, 0.34)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, liquidSurfaceY);
        }
        ctx.fillStyle = spec.colorSwatch.liquid;
        ctx.globalAlpha = selectedId === 'Br' ? 0.88 : 0.78;
        ctx.fillRect(0, liquidSurfaceY, width, height - liquidSurfaceY);
        ctx.globalAlpha = 1;
      } else if (isIodineSubliming) {
        const subAlpha = Math.min(0.45, ((tempC - 55) / 60) * 0.42);
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, `rgba(126, 34, 206, ${subAlpha * 0.6})`);
        grad.addColorStop(1, `rgba(126, 34, 206, ${subAlpha})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const speedScale = Math.max(0.45, (tempC + 180) / 140);
      const radius = selectedId === 'Cl' ? 7.5 : selectedId === 'Br' ? 9 : 10.5;
      const bondOffset = radius * 0.92;

      particlesRef.current.forEach((p, idx) => {
        if (isPlaying && !prefersReduced) {
          if (currentState === 'Gas') {
            p.x += p.vx * speedScale;
            p.y += p.vy * speedScale;
            p.angle += p.vAngle * speedScale;

            if (p.x < padX) {
              p.x = padX;
              p.vx = Math.abs(p.vx);
            } else if (p.x > width - padX) {
              p.x = width - padX;
              p.vx = -Math.abs(p.vx);
            }
            if (p.y < padTop) {
              p.y = padTop;
              p.vy = Math.abs(p.vy);
            } else if (p.y > floorY) {
              p.y = floorY;
              p.vy = -Math.abs(p.vy);
            }
          } else if (currentState === 'Liquid') {
            const isVapourParticle = isBromineVolatile && p.isSubliming;
            if (isVapourParticle) {
              p.x += p.vx * 0.85;
              p.y += p.vy * 0.85;
              p.angle += p.vAngle;
              if (p.x < padX || p.x > width - padX) p.vx *= -1;
              if (p.y < padTop || p.y > liquidSurfaceY - 12) p.vy *= -1;
              p.x = Math.max(padX, Math.min(width - padX, p.x));
              p.y = Math.max(padTop, Math.min(liquidSurfaceY - 12, p.y));
            } else {
              p.x += p.vx * 0.55;
              p.y += p.vy * 0.35;
              p.angle += p.vAngle * 0.45;
              if (p.x < padX || p.x > width - padX) p.vx *= -1;
              if (p.y < liquidSurfaceY + 14 || p.y > floorY) p.vy *= -1;
              p.x = Math.max(padX, Math.min(width - padX, p.x));
              p.y = Math.max(liquidSurfaceY + 14, Math.min(floorY, p.y));
            }
          } else {
            // Solid lattice vibration (or iodine subliming particles)
            if (isIodineSubliming && p.isSubliming) {
              p.x += p.vx * 0.65;
              p.y += p.vy * 0.65;
              p.angle += p.vAngle * 0.8;
              if (p.x < padX || p.x > width - padX) p.vx *= -1;
              if (p.y < padTop || p.y > floorY - 105) p.vy *= -1;
              p.x = Math.max(padX, Math.min(width - padX, p.x));
              p.y = Math.max(padTop, Math.min(floorY - 105, p.y));
            } else {
              const targetX = 88 + p.gridCol * 48 + (p.gridRow % 2) * 14;
              const targetY = 224 + p.gridRow * 24;
              const vib = 1.1 + Math.max(0, (tempC + 150) / 140);
              p.x = targetX + Math.sin(tick * 0.14 + idx * 1.3) * vib;
              p.y = targetY + Math.cos(tick * 0.16 + idx * 0.9) * vib;
              p.angle = (p.gridRow % 2 === 0 ? 0.28 : -0.28) + Math.sin(tick * 0.08 + idx) * 0.06;
            }
          }
        }

        // Draw diatomic X2 molecule (two overlapping covalently bonded spheres)
        const dx = Math.cos(p.angle) * bondOffset;
        const dy = Math.sin(p.angle) * bondOffset;

        const drawAtom = (cx: number, cy: number) => {
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.fillStyle = spec.colorSwatch.moleculeAtom;
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = spec.colorSwatch.moleculeStroke;
          ctx.stroke();

          // Subtle specular highlight
          ctx.beginPath();
          ctx.arc(cx - radius * 0.28, cy - radius * 0.28, radius * 0.25, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.fill();
        };

        drawAtom(p.x - dx, p.y - dy);
        drawAtom(p.x + dx, p.y + dy);
      });
    };

    let frame = 0;
    const loop = () => {
      frame += 1;
      renderFrame(frame);
      if (isPlaying && !prefersReduced) {
        animId = requestAnimationFrame(loop);
      }
    };

    renderFrame(0);
    if (isPlaying && !prefersReduced) {
      animId = requestAnimationFrame(loop);
    }

    return () => cancelAnimationFrame(animId);
  }, [selectedId, tempC, currentState, isPlaying, isIodineSubliming, isBromineVolatile, spec]);

  const appearanceAtCurrentTemp = (() => {
    if (isAtRtp) return spec.appearanceRtp;
    if (selectedId === 'Cl') {
      if (currentState === 'Solid') return 'Pale yellow-green crystalline solid';
      if (currentState === 'Liquid') return 'Yellow-green liquid';
      return 'Pale yellow-green gas';
    }
    if (selectedId === 'Br') {
      if (currentState === 'Solid') return 'Dark red-brown solid';
      if (currentState === 'Liquid') return 'Red-brown liquid with brown vapour';
      return 'Red-brown gas / vapour';
    }
    if (currentState === 'Solid') {
      return isIodineSubliming
        ? 'Grey-black solid subliming to purple vapour'
        : 'Grey-black crystalline solid';
    }
    if (currentState === 'Liquid') return 'Dark purple-black liquid under vapour';
    return 'Purple vapour (gas)';
  })();

  return (
    <section id="states" className="scroll-mt-8 py-10 border-b border-slate-200">
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            01. Physical Properties &amp; Particle Arrangement
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Halogen Specimen Bench at r.t.p.
          </h2>
        </div>
        <p className="text-sm text-slate-600">
          Select a diatomic halogen and adjust temperature to observe state &amp; colour changes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Zone: Interactive Stage (~65%) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-medium text-slate-500">
                Sealed Chamber · Diatomic {spec.formula}
              </span>
              <h3 className="text-lg font-semibold text-slate-900">
                {spec.name} ({spec.formula}) — {appearanceAtCurrentTemp}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => setTempC(25)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset r.t.p. (25 °C)</span>
              </button>
            </div>
          </div>

          {/* Interactive Chamber Canvas */}
          <div className="relative my-4 flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden py-4 px-3">
            {/* Stopper + Neck visual */}
            <div className="w-24 h-4 bg-slate-700 rounded-t-md border-b border-slate-800" />
            <div className="w-20 h-3 bg-slate-200/80 border-x-2 border-slate-300" />

            {/* Borosilicate Glass Vessel */}
            <div className="relative w-full max-w-[420px] rounded-2xl border-2 border-slate-300 bg-white overflow-hidden shadow-inner">
              <canvas
                ref={canvasRef}
                width={420}
                height={330}
                className="w-full h-auto block"
                aria-label={`Animated ${spec.name} diatomic molecules in ${currentState} state at ${tempC} degrees Celsius`}
              />

              {/* Dual-coded state readout inside top-left of chamber */}
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-lg px-3 py-1.5 flex items-center gap-2 text-xs font-medium text-slate-800">
                <span className="font-mono tabular-nums font-semibold text-sky-700">
                  {tempC} °C
                </span>
                <span aria-hidden="true" className="text-slate-300">|</span>
                <span>State: {currentState}</span>
              </div>

              {/* r.t.p. tag when at 25 C */}
              {isAtRtp && (
                <div className="absolute top-3 right-3 bg-slate-900 text-white rounded-lg px-2.5 py-1 text-xs font-medium">
                  r.t.p. (25 °C)
                </div>
              )}
            </div>

            <p className="mt-3 text-xs text-slate-500 text-center">
              Each paired sphere represents one covalent diatomic molecule ({spec.formula}).
            </p>
          </div>

          {/* Quick R.T.P. Comparison Strip */}
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100">
            {CORE_HALOGEN_IDS.map((id) => {
              const item = HALOGENS[id];
              const active = id === selectedId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  className={`text-left p-3 rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    active
                      ? 'bg-sky-50/70 border-sky-300'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-slate-900">
                      {item.name} ({item.formula})
                    </span>
                    <span
                      className="w-3.5 h-3.5 rounded-sm border border-slate-300 shrink-0"
                      style={{
                        backgroundColor:
                          id === 'Cl'
                            ? '#D9F99D'
                            : id === 'Br'
                            ? '#9A3412'
                            : '#1E293B',
                      }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{item.appearanceRtp}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Zone: Control & Concept Deck (~35%) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {/* Element Selector */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">
                Choose Halogen to Test
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {CORE_HALOGEN_IDS.map((id) => {
                  const item = HALOGENS[id];
                  const active = selectedId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedId(id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {item.name} ({item.formula})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Temperature Control Slider */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="temp-slider"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900"
                >
                  <Thermometer className="w-4 h-4 text-sky-700" />
                  <span>Chamber Temperature:</span>
                </label>
                <span className="font-mono tabular-nums text-sm font-semibold text-sky-700">
                  {tempC} °C
                </span>
              </div>
              <input
                id="temp-slider"
                type="range"
                min={-150}
                max={220}
                step={1}
                value={tempC}
                onChange={(e) => setTempC(Number(e.target.value))}
                className="w-full accent-sky-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-500 mt-1.5">
                <span>−150 °C</span>
                <span>0 °C</span>
                <button
                  type="button"
                  onClick={() => setTempC(25)}
                  className="text-sky-700 hover:underline font-medium cursor-pointer"
                >
                  25 °C (r.t.p.)
                </button>
                <span>114 °C</span>
                <span>220 °C</span>
              </div>
            </div>

            {/* IGCSE 0620 Physical Data Readout */}
            <div>
              <h4 className="text-xs font-medium text-slate-500 mb-2">
                IGCSE 0620 Data Sheet — {spec.name}
              </h4>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <dt className="text-xs text-slate-500">Melting Point</dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                    {spec.meltingPointC} °C
                  </dd>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <dt className="text-xs text-slate-500">Boiling Point</dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                    {spec.boilingPointC} °C
                  </dd>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <dt className="text-xs text-slate-500">Density at r.t.p.</dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                    {spec.densityGcm3} g/cm³
                  </dd>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <dt className="text-xs text-slate-500">Electron Arrangement</dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                    {spec.electronConfig}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Why It Happens Explanation */}
          <div className="p-4 bg-sky-50/60 border border-sky-200 rounded-lg">
            <h4 className="text-xs font-semibold text-sky-900 mb-1">
              Why does {spec.name} behave like this?
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {currentState === 'Gas' && tempC !== 25 && selectedId !== 'Cl'
                ? `${spec.name} (${spec.formula}) is above its boiling point (${spec.boilingPointC} °C), so thermal energy overcomes the intermolecular forces between molecules and they spread apart as a gas.`
                : currentState === 'Liquid' && selectedId !== 'Br'
                ? `${spec.name} (${spec.formula}) is between its melting point (${spec.meltingPointC} °C) and boiling point (${spec.boilingPointC} °C). Molecules stay close together but can slide past one another.`
                : currentState === 'Solid' && selectedId !== 'I'
                ? `${spec.name} (${spec.formula}) is cooled below its melting point (${spec.meltingPointC} °C), so molecules lock into a vibrating solid lattice.`
                : spec.rtpExplanation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
