/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Download } from 'lucide-react';
import { DisplacementLab } from './components/DisplacementLab';
import { MysteryQuiz } from './components/MysteryQuiz';
import { SpecimenBench } from './components/SpecimenBench';
import { TrendsExplorer } from './components/TrendsExplorer';
import { downloadStandaloneHtml } from './utils/exportStandaloneHtml';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            HalogenLab
          </a>

          {/* Zone 2: 4 single-line navigation links */}
          <nav
            aria-label="Simulation sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#states"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              States at r.t.p.
            </a>
            <a
              href="#trends"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Trends &amp; Atoms
            </a>
            <a
              href="#displacement"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Displacement
            </a>
            <a
              href="#quiz"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Mystery Quiz
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={downloadStandaloneHtml}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download HTML</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl w-full mx-auto px-6 flex-1">
        {/* Compact Intro Header (puts Station 1 directly in primary viewport) */}
        <div className="pt-8 pb-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-2">
              <span>IGCSE 0620 Chemistry</span>
              <span aria-hidden="true">·</span>
              <span>Group VII Halogens</span>
              <span aria-hidden="true">·</span>
              <span>Diatomic Non-Metals (X₂)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Explore Group VII Halogens: States, Trends &amp; Displacement
            </h1>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Test chlorine (Cl₂), bromine (Br₂), and iodine (I₂) across temperatures, inspect how outer-shell electron gain drives reactivity, and solve mystery element challenges.
          </p>
        </div>

        <SpecimenBench />
        <TrendsExplorer />
        <DisplacementLab />
        <MysteryQuiz />
      </main>

      <footer className="bg-white border-t border-slate-200 mt-8">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <span>Group VII Halogens Interactive Simulation · Aligned to Cambridge IGCSE Chemistry (0620)</span>
          <div className="flex items-center gap-4">
            <a href="#states" className="hover:text-slate-900 transition-colors">
              States
            </a>
            <a href="#trends" className="hover:text-slate-900 transition-colors">
              Trends
            </a>
            <a href="#displacement" className="hover:text-slate-900 transition-colors">
              Displacement
            </a>
            <a href="#quiz" className="hover:text-slate-900 transition-colors">
              Quiz
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
