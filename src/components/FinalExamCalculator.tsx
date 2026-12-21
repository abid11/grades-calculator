import { useMemo, useState } from 'react';
import { ArrowDownLeft, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import {
  PLUS_MINUS_SCALE,
  STANDARD_SCALE,
  type GradeScaleType,
  calculateFinalExamNeeded,
  formatPercent,
} from '../lib/gradeMath';

interface FinalExamCalculatorProps {
  currentGradeFromBook: number | null;
  scaleType: GradeScaleType;
}

export function FinalExamCalculator({
  currentGradeFromBook,
  scaleType,
}: FinalExamCalculatorProps) {
  const [currentGrade, setCurrentGrade] = useState('88.95');
  const [finalWeight, setFinalWeight] = useState('20');
  const [targetGrade, setTargetGrade] = useState('90');

  const result = useMemo(
    () => calculateFinalExamNeeded(currentGrade, finalWeight, targetGrade),
    [currentGrade, finalWeight, targetGrade]
  );

  const scale = scaleType === 'plusminus' ? PLUS_MINUS_SCALE : STANDARD_SCALE;

  const targetMatrix = useMemo(() => {
    const activeGrades = scale.filter((entry) => entry.minPercent > 0);
    return activeGrades.map((entry) => {
      const calc = calculateFinalExamNeeded(
        currentGrade,
        finalWeight,
        String(entry.minPercent)
      );
      return {
        ...entry,
        calc,
      };
    });
  }, [scale, currentGrade, finalWeight]);

  const handleSyncCurrent = () => {
    if (currentGradeFromBook !== null) {
      setCurrentGrade(currentGradeFromBook.toFixed(2).replace(/\.00$/, ''));
    }
  };

  return (
    <section
      id="final-exam"
      aria-labelledby="final-exam-heading"
      className="mt-24 scroll-mt-24 border-t border-slate-200 pt-20"
    >
      <div className="max-w-2xl">
        <h2
          id="final-exam-heading"
          className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
        >
          What do I need on the final?
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Enter your current course average, how heavily the final exam counts, and the overall grade you want to finish with.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Input Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5 print-card">
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="final-current-grade"
                  className="text-sm font-medium text-slate-800"
                >
                  Current grade (%)
                </label>
                {currentGradeFromBook !== null && (
                  <button
                    type="button"
                    onClick={handleSyncCurrent}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer no-print whitespace-nowrap shrink-0"
                  >
                    <ArrowDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Use {formatPercent(currentGradeFromBook, 1)}
                  </button>
                )}
              </div>
              <input
                id="final-current-grade"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={currentGrade}
                onChange={(e) => setCurrentGrade(e.target.value)}
                placeholder="88.5"
                className="mt-2 min-h-[46px] w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 font-mono text-base tabular-nums text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label
                htmlFor="final-exam-weight"
                className="block text-sm font-medium text-slate-800"
              >
                Final exam weight (%)
              </label>
              <input
                id="final-exam-weight"
                type="number"
                inputMode="decimal"
                min="0.1"
                max="100"
                step="any"
                value={finalWeight}
                onChange={(e) => setFinalWeight(e.target.value)}
                placeholder="20"
                className="mt-2 min-h-[46px] w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 font-mono text-base tabular-nums text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label
                htmlFor="final-target-grade"
                className="block text-sm font-medium text-slate-800"
              >
                Target course grade (%)
              </label>
              <input
                id="final-target-grade"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={targetGrade}
                onChange={(e) => setTargetGrade(e.target.value)}
                placeholder="90"
                className="mt-2 min-h-[46px] w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 font-mono text-base tabular-nums text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>
          </div>
        </div>

        {/* Result Stage */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 print-card">
          <div>
            {/* Dual-coded status indicator (icon + explicit text) */}
            <div className="flex items-center gap-2 text-sm font-medium">
              {result.status === 'secured' && (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span className="text-emerald-800">{result.message}</span>
                </>
              )}
              {result.status === 'impossible' && (
                <>
                  <AlertTriangle className="h-4 w-4 text-red-700 shrink-0" aria-hidden="true" />
                  <span className="text-red-800">{result.message}</span>
                </>
              )}
              {result.status === 'achievable' && (
                <>
                  <Info className="h-4 w-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                  <span className="text-[#1D4ED8]">{result.message}</span>
                </>
              )}
              {(result.status === 'empty' || result.status === 'invalid') && (
                <>
                  <Info className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                  <span className="text-slate-600">{result.message}</span>
                </>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-mono text-5xl font-semibold tracking-tight tabular-nums text-slate-900 sm:text-6xl">
                {result.requiredScore !== null ? formatPercent(result.requiredScore) : '—'}
              </p>
              <span className="text-sm text-slate-500">required on the final exam</span>
            </div>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
              {result.detail}
            </p>
          </div>

          {result.maxAchievable !== null && result.minAchievable !== null && (
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-100 pt-6">
              <div>
                <p className="text-xs font-medium text-slate-500">If you score 0%</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
                  {formatPercent(result.minAchievable)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">If you score 100%</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-900">
                  {formatPercent(result.maxAchievable)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Target Letter-Grade Breakdown */}
      {result.status !== 'empty' && result.status !== 'invalid' && (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white print-card">
          <table className="w-full min-w-[320px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="px-5 py-3.5">Letter target</th>
                <th className="px-5 py-3.5">Minimum %</th>
                <th className="px-5 py-3.5 text-right">Score needed</th>
                <th className="hidden px-5 py-3.5 text-right sm:table-cell">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {targetMatrix.map((row) => {
                const statusLabel =
                  row.calc.status === 'secured'
                    ? 'Already secured'
                    : row.calc.status === 'impossible'
                    ? 'Needs extra credit'
                    : 'Achievable';
                const statusClass =
                  row.calc.status === 'secured'
                    ? 'text-emerald-800'
                    : row.calc.status === 'impossible'
                    ? 'text-red-800'
                    : 'text-slate-700';

                return (
                  <tr
                    key={row.letter}
                    onClick={() => setTargetGrade(String(row.minPercent))}
                    className="cursor-pointer transition-colors hover:bg-slate-50"
                  >
                    <td className="px-5 py-3 font-medium text-slate-900">{row.letter}</td>
                    <td className="px-5 py-3 font-mono tabular-nums text-slate-600">
                      {row.minPercent}%
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-semibold tabular-nums text-slate-900">
                      {row.calc.requiredScore !== null
                        ? formatPercent(row.calc.requiredScore)
                        : '—'}
                    </td>
                    <td
                      className={`hidden px-5 py-3 text-right text-xs font-medium sm:table-cell ${statusClass}`}
                    >
                      {statusLabel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
