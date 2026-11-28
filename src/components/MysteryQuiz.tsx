import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/halogensData';

export const MysteryQuiz: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);

  const question = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === question.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  return (
    <section id="quiz" className="scroll-mt-8 py-10">
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            04. Predict the Mystery Element Mini-Quiz
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            IGCSE 0620 Mystery Element Challenge
          </h2>
        </div>
        <div className="flex items-center gap-4 text-sm font-mono tabular-nums text-slate-700">
          <span>
            Question {completed ? QUIZ_QUESTIONS.length : currentIndex + 1} /{' '}
            {QUIZ_QUESTIONS.length}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="font-semibold text-sky-800">
            Score: {score} / {QUIZ_QUESTIONS.length}
          </span>
        </div>
      </div>

      {completed ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">Quiz Summary</p>
          <h3 className="text-2xl font-semibold text-slate-900 mt-1">
            Final Score: {score} out of {QUIZ_QUESTIONS.length}
          </h3>
          <p className="text-sm text-slate-700 mt-3 leading-relaxed">
            {score === QUIZ_QUESTIONS.length
              ? 'Excellent mastery. You accurately identified Group VII states at r.t.p., predicted down-group trends, and applied displacement reactivity rules.'
              : score >= 4
              ? 'Strong understanding of Group VII halogens. Review any missed explanations in the Specimen Bench or Displacement Lab above.'
              : 'Good effort. Try testing Chlorine, Bromine, and Iodine in Station 1 and running all displacement pairs in Station 3, then retake the quiz.'}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart Mystery Quiz</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Zone: Mystery Specimen Visual & Clues */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div>
              <span className="text-xs font-medium text-slate-500">
                {question.tag}
              </span>
              <h3 className="text-lg font-semibold text-slate-900 mt-1">
                Mystery Sample Data Card
              </h3>
            </div>

            {/* Sealed Sample Vial SVG */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center gap-5">
              <svg
                viewBox="0 0 90 120"
                className="w-20 h-28 shrink-0"
                role="img"
                aria-label={`Mystery sample in ${question.visualHint.state} state`}
              >
                <rect x="30" y="6" width="30" height="10" rx="3" fill="#334155" />
                <rect
                  x="22"
                  y="16"
                  width="46"
                  height="96"
                  rx="14"
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
                {question.visualHint.state === 'Gas' && (
                  <rect
                    x="25"
                    y="19"
                    width="40"
                    height="90"
                    rx="11"
                    fill={question.visualHint.color}
                    opacity="0.55"
                  />
                )}
                {question.visualHint.state === 'Liquid' && (
                  <path
                    d="M25 66 L65 66 L65 98 A11 11 0 0 1 54 109 L36 109 A11 11 0 0 1 25 98 Z"
                    fill={question.visualHint.color}
                    opacity="0.9"
                  />
                )}
                {question.visualHint.state === 'Solid' && (
                  <g fill={question.visualHint.color}>
                    <polygon points="30,104 42,84 52,104" />
                    <polygon points="44,104 54,82 62,104" />
                    <polygon points="27,104 35,88 45,104" />
                  </g>
                )}
                <text
                  x="45"
                  y="54"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {question.visualHint.symbolLabel}
                </text>
              </svg>

              <dl className="space-y-2 text-xs flex-1 min-w-0">
                {question.clues.map((clue) => (
                  <div key={clue.label} className="border-b border-slate-200 pb-1.5 last:border-b-0 last:pb-0">
                    <dt className="text-slate-500">{clue.label}</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">{clue.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="text-xs text-slate-500">
              Use your knowledge of Group VII trends, r.t.p. appearances, and reactivity order to predict the correct answer.
            </p>
          </div>

          {/* Right Zone: Question & Interactive Choices */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-5">
            <div>
              <p className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                {question.prompt}
              </p>

              <div className="mt-4 space-y-2.5">
                {question.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isRightChoice = idx === question.correctIndex;

                  let btnStyle =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                  if (hasAnswered) {
                    if (isRightChoice) {
                      btnStyle =
                        'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold';
                    } else if (isSelected && !isRightChoice) {
                      btnStyle = 'bg-rose-50 border-rose-300 text-rose-950';
                    } else {
                      btnStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      disabled={hasAnswered}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && isRightChoice && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      )}
                      {hasAnswered && isSelected && !isRightChoice && (
                        <XCircle className="w-4 h-4 text-rose-700 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Instant Feedback & Next Button */}
            {hasAnswered && (
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-4">
                <div
                  className={`p-4 rounded-lg border ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <p className="text-xs font-semibold">
                    {isCorrect ? 'Correct Prediction' : 'Not quite — here is why'}
                  </p>
                  <p className="text-sm text-slate-800 mt-1 leading-relaxed">
                    {question.explanation}
                  </p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>
                      {currentIndex < QUIZ_QUESTIONS.length - 1
                        ? 'Next Question'
                        : 'View Final Score'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
