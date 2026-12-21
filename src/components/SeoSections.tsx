import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PLUS_MINUS_SCALE, STANDARD_SCALE } from '../lib/gradeMath';
import { FAQ_ITEMS, WEIGHTED_EXAMPLE_ROWS } from '../data/seoContent';

export function SeoSections() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [chartView, setChartView] = useState<'plusminus' | 'standard'>('plusminus');

  const chartRows = chartView === 'plusminus' ? PLUS_MINUS_SCALE : STANDARD_SCALE;

  return (
    <div className="mt-24 space-y-24 no-print">
      {/* 1. How grades are calculated */}
      <section aria-labelledby="how-calculated-heading" className="border-t border-slate-200 pt-20">
        <div className="max-w-2xl">
          <h2
            id="how-calculated-heading"
            className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            How grades are calculated
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Most classrooms and universities rely on one of three formulas. Understanding which one appears in your syllabus helps you read every score accurately.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-base font-semibold text-slate-900">01. Total points</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every point has the same value regardless of category. Add all points earned and divide by total points possible.
            </p>
            <p className="mt-4 rounded-lg bg-[#F2F5F9] px-3.5 py-2.5 font-mono text-xs text-slate-800">
              Grade = (Earned ÷ Possible) × 100
            </p>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-base font-semibold text-slate-900">02. Weighted categories</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Assignments are grouped into weighted buckets such as homework, quizzes, and exams. Each bucket contributes its set share.
            </p>
            <p className="mt-4 rounded-lg bg-[#F2F5F9] px-3.5 py-2.5 font-mono text-xs text-slate-800">
              Grade = Σ(Avg × Weight) ÷ Σ(Weights)
            </p>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-base font-semibold text-slate-900">03. Final exam target</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Solves for the exact score needed on a weighted final exam to reach a desired overall course percentage.
            </p>
            <p className="mt-4 rounded-lg bg-[#F2F5F9] px-3.5 py-2.5 font-mono text-xs text-slate-800">
              Need = [Target − Current×(1−w)] ÷ w
            </p>
          </div>
        </div>
      </section>

      {/* 2. Weighted grades explained */}
      <section aria-labelledby="weighted-explained-heading" className="border-t border-slate-200 pt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2
              id="weighted-explained-heading"
              className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
            >
              Weighted grades explained
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              In a weighted gradebook, a 20-point quiz inside a 15% category affects your standing very differently than a 20-point homework worksheet inside a 20% category.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              In the example shown, 80% of the syllabus has been graded so far (the 20% final exam is still upcoming). The weighted points sum to <span className="font-mono font-medium text-slate-900">71.16</span>. Dividing <span className="font-mono font-medium text-slate-900">71.16 ÷ 0.80</span> gives a current running grade of <span className="font-mono font-semibold text-slate-900">88.95% (B+)</span>.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white lg:col-span-7">
            <table className="w-full min-w-[360px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5 text-right">Average</th>
                  <th className="px-5 py-3.5 text-right">Weight</th>
                  <th className="px-5 py-3.5 text-right">Contribution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {WEIGHTED_EXAMPLE_ROWS.map((row) => (
                  <tr key={row.category}>
                    <td className="px-5 py-3.5 font-medium text-slate-900">{row.category}</td>
                    <td className="px-5 py-3.5 text-right font-mono tabular-nums text-slate-700">
                      {row.average}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono tabular-nums text-slate-700">
                      {row.weight}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono tabular-nums text-slate-900">
                      {row.contribution}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#FAFBFD] font-semibold">
                  <td className="px-5 py-3.5 text-slate-900">Active total</td>
                  <td className="px-5 py-3.5 text-right font-mono tabular-nums text-slate-900">
                    88.95%
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono tabular-nums text-slate-900">
                    80%
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#1D4ED8]">
                    71.16 pts
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Letter Grade & 4.0 GPA Chart */}
      <section
        id="letter-grade-chart"
        aria-labelledby="letter-chart-heading"
        className="scroll-mt-24 border-t border-slate-200 pt-20"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2
              id="letter-chart-heading"
              className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
            >
              Letter grade &amp; 4.0 GPA chart
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Standard US percentage-to-letter conversions. Some schools apply slight variations, so always verify your course syllabus.
            </p>
          </div>

          <div
            role="group"
            aria-label="Chart grading scale"
            className="inline-flex self-start rounded-lg bg-[#EEF2F7] p-1"
          >
            <button
              type="button"
              onClick={() => setChartView('plusminus')}
              className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                chartView === 'plusminus'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              + / − Scale
            </button>
            <button
              type="button"
              onClick={() => setChartView('standard')}
              className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                chartView === 'standard'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Flat A–F
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[320px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="px-5 py-3.5">Letter grade</th>
                <th className="px-5 py-3.5">Percentage range</th>
                <th className="px-5 py-3.5 text-right">4.0 GPA points</th>
                <th className="hidden px-5 py-3.5 sm:table-cell">Standing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {chartRows.map((row) => (
                <tr key={row.letter}>
                  <td className="px-5 py-3 font-semibold text-slate-900">{row.letter}</td>
                  <td className="px-5 py-3 font-mono tabular-nums text-slate-700">
                    {row.rangeLabel}
                  </td>
                  <td className="px-5 py-3 text-right font-mono tabular-nums text-slate-900">
                    {row.gpa.toFixed(2)}
                  </td>
                  <td className="hidden px-5 py-3 text-slate-600 sm:table-cell">
                    {row.standing}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. FAQ Accordion */}
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 border-t border-slate-200 pt-20">
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Quick answers on how our grades calculator and gradebook calculator work.
          </p>
        </div>

        <div className="mt-10 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-slate-900 transition-colors hover:text-[#1D4ED8] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-6 pr-6 text-sm leading-relaxed text-slate-600 animate-fade-rise sm:text-base">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
