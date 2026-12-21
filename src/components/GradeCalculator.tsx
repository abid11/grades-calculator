import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  type Assignment,
  type CalcMode,
  type Category,
  type GradeScaleType,
  type GradeSummary,
  buildSummaryText,
  formatNumber,
  formatPercent,
  parseNonNegative,
} from '../lib/gradeMath';

interface GradeCalculatorProps {
  courseName: string;
  onCourseNameChange: (name: string) => void;
  mode: CalcMode;
  onModeChange: (mode: CalcMode) => void;
  scaleType: GradeScaleType;
  onScaleTypeChange: (scale: GradeScaleType) => void;
  categories: Category[];
  assignments: Assignment[];
  summary: GradeSummary;
  onUpdateAssignment: (id: string, field: keyof Omit<Assignment, 'id'>, value: string) => void;
  onAddAssignment: () => void;
  onRemoveAssignment: (id: string) => void;
  onUpdateCategory: (id: string, field: keyof Omit<Category, 'id'>, value: string) => void;
  onAddCategory: () => void;
  onRemoveCategory: (id: string) => void;
  onLoadSample: () => void;
  onClearAll: () => void;
}

export function GradeCalculator({
  courseName,
  onCourseNameChange,
  mode,
  onModeChange,
  scaleType,
  onScaleTypeChange,
  categories,
  assignments,
  summary,
  onUpdateAssignment,
  onAddAssignment,
  onRemoveAssignment,
  onUpdateCategory,
  onAddCategory,
  onRemoveCategory,
  onLoadSample,
  onClearAll,
}: GradeCalculatorProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(true);

  const handleCopy = async () => {
    const text = buildSummaryText(
      courseName,
      mode,
      scaleType,
      summary,
      assignments,
      categories
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const roundedDeclaredWeight = Math.round(summary.totalDeclaredWeight * 100) / 100;
  const barPercent =
    summary.overallPercent !== null
      ? Math.max(0, Math.min(100, summary.overallPercent))
      : 0;

  return (
    <section id="calculator" aria-labelledby="calculator-heading" className="scroll-mt-24">
      {/* Print-only report title */}
      <div className="hidden print-only mb-6 border-b border-slate-300 pb-4">
        <p className="font-display text-2xl font-semibold text-slate-900">
          {courseName.trim() ? courseName.trim() : 'Course Grade Report'}
        </p>
        <p className="mt-1 text-sm text-slate-600">
          Generated with GradeLedger · {new Date().toLocaleDateString()} ·{' '}
          {mode === 'weighted' ? 'Weighted Categories' : 'Total Points'}
        </p>
      </div>

      {/* Tool Controls Bar */}
      <div className="flex flex-col gap-4 pb-6 md:flex-row md:items-center md:justify-between no-print">
        <div className="flex flex-wrap items-center gap-3">
          {/* Grading Mode Segmented Control */}
          <div
            role="group"
            aria-label="Grading calculation mode"
            className="inline-flex rounded-lg bg-[#EEF2F7] p-1"
          >
            <button
              type="button"
              onClick={() => onModeChange('weighted')}
              className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                mode === 'weighted'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Weighted Categories
            </button>
            <button
              type="button"
              onClick={() => onModeChange('points')}
              className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                mode === 'points'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Total Points
            </button>
          </div>

          {/* GPA Scale Segmented Control */}
          <div
            role="group"
            aria-label="Letter grade scale"
            className="inline-flex rounded-lg bg-[#EEF2F7] p-1"
          >
            <button
              type="button"
              onClick={() => onScaleTypeChange('plusminus')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] sm:text-sm ${
                scaleType === 'plusminus'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              + / − Scale
            </button>
            <button
              type="button"
              onClick={() => onScaleTypeChange('standard')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] sm:text-sm ${
                scaleType === 'standard'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              A–F Flat
            </button>
          </div>
        </div>

        {/* Quiet utility actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onLoadSample}
            className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            Sample Gradebook
          </button>
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>
      </div>

      {/* Main 2-Zone Layout: Gradebook Editor + Live Summary */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Zone: Course, Assignments & Categories */}
        <div className="min-w-0 space-y-8 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 print-card">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="w-full sm:max-w-sm">
                <h2 id="calculator-heading" className="text-lg font-semibold text-slate-900">
                  Assignments
                </h2>
                <label htmlFor="course-name-input" className="sr-only">
                  Course name (optional)
                </label>
                <input
                  id="course-name-input"
                  type="text"
                  value={courseName}
                  onChange={(e) => onCourseNameChange(e.target.value)}
                  placeholder="Course name (optional, e.g. Biology 101)"
                  className="mt-2 w-full border-0 border-b border-slate-200 bg-transparent px-0 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
              <p className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                {summary.validAssignmentCount}{' '}
                {summary.validAssignmentCount === 1 ? 'assignment' : 'assignments'} graded
              </p>
            </div>

            {/* Desktop table headers */}
            <div
              className={`hidden md:grid items-center gap-3 border-b border-slate-100 py-3 text-xs font-medium text-slate-500 ${
                mode === 'weighted'
                  ? 'grid-cols-[minmax(0,1.6fr)_minmax(0,1.15fr)_86px_86px_68px_36px]'
                  : 'grid-cols-[minmax(0,1.9fr)_96px_96px_72px_36px]'
              }`}
            >
              <span>Assignment name</span>
              {mode === 'weighted' && <span>Category</span>}
              <span className="text-right">Earned</span>
              <span className="text-right">Possible</span>
              <span className="text-right">Score</span>
              <span className="sr-only">Remove</span>
            </div>

            {/* Assignment rows */}
            <div className="divide-y divide-slate-100">
              {assignments.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-slate-600">
                    No assignments yet. Add an assignment or load the sample gradebook to see live calculations.
                  </p>
                </div>
              ) : (
                assignments.map((assignment, idx) => {
                  const earnedNum = parseNonNegative(assignment.earned);
                  const possibleNum = parseNonNegative(assignment.possible);
                  const hasInvalidEarned =
                    assignment.earned.trim() !== '' && earnedNum === null;
                  const hasInvalidPossible =
                    assignment.possible.trim() !== '' &&
                    (possibleNum === null || possibleNum <= 0);
                  const rowPercent =
                    earnedNum !== null && possibleNum !== null && possibleNum > 0
                      ? (earnedNum / possibleNum) * 100
                      : null;

                  return (
                    <div
                      key={assignment.id}
                      className={`py-4 md:py-3 md:grid md:items-center md:gap-3 ${
                        mode === 'weighted'
                          ? 'md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.15fr)_86px_86px_68px_36px]'
                          : 'md:grid-cols-[minmax(0,1.9fr)_96px_96px_72px_36px]'
                      }`}
                    >
                      {/* Assignment name */}
                      <div className="min-w-0">
                        <label
                          htmlFor={`name-${assignment.id}`}
                          className="mb-1 block text-xs font-medium text-slate-500 md:sr-only"
                        >
                          Assignment {idx + 1}
                        </label>
                        <input
                          id={`name-${assignment.id}`}
                          type="text"
                          value={assignment.name}
                          onChange={(e) =>
                            onUpdateAssignment(assignment.id, 'name', e.target.value)
                          }
                          placeholder={`Assignment ${idx + 1}`}
                          className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 md:min-h-[38px]"
                        />
                      </div>

                      {/* Category dropdown (weighted mode) */}
                      {mode === 'weighted' && (
                        <div className="mt-3 min-w-0 md:mt-0">
                          <label
                            htmlFor={`cat-${assignment.id}`}
                            className="mb-1 block text-xs font-medium text-slate-500 md:sr-only"
                          >
                            Category
                          </label>
                          <select
                            id={`cat-${assignment.id}`}
                            value={assignment.categoryId}
                            onChange={(e) =>
                              onUpdateAssignment(assignment.id, 'categoryId', e.target.value)
                            }
                            className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-2.5 py-2 text-sm text-slate-900 transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 md:min-h-[38px]"
                          >
                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name.trim() || 'Untitled'} ({formatNumber(parseNonNegative(cat.weight) ?? 0)}%)
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Points earned + possible (2-column grid on mobile) */}
                      <div className="mt-3 grid grid-cols-[1fr_1fr_auto] items-end gap-2.5 md:mt-0 md:contents">
                        <div>
                          <label
                            htmlFor={`earned-${assignment.id}`}
                            className="mb-1 block text-xs font-medium text-slate-500 md:sr-only"
                          >
                            Earned
                          </label>
                          <input
                            id={`earned-${assignment.id}`}
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="any"
                            value={assignment.earned}
                            onChange={(e) =>
                              onUpdateAssignment(assignment.id, 'earned', e.target.value)
                            }
                            placeholder="0"
                            aria-invalid={hasInvalidEarned}
                            className={`min-h-[42px] w-full rounded-lg border px-2.5 py-2 text-right font-mono text-sm tabular-nums text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 md:min-h-[38px] ${
                              hasInvalidEarned
                                ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
                                : 'border-slate-200 bg-[#FAFBFD] focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
                            }`}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`possible-${assignment.id}`}
                            className="mb-1 block text-xs font-medium text-slate-500 md:sr-only"
                          >
                            Possible
                          </label>
                          <input
                            id={`possible-${assignment.id}`}
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="any"
                            value={assignment.possible}
                            onChange={(e) =>
                              onUpdateAssignment(assignment.id, 'possible', e.target.value)
                            }
                            placeholder="100"
                            aria-invalid={hasInvalidPossible}
                            className={`min-h-[42px] w-full rounded-lg border px-2.5 py-2 text-right font-mono text-sm tabular-nums text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 md:min-h-[38px] ${
                              hasInvalidPossible
                                ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200'
                                : 'border-slate-200 bg-[#FAFBFD] focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
                            }`}
                          />
                        </div>

                        {/* Live Row Percentage + Mobile Delete */}
                        <div className="flex items-center justify-end gap-1.5 md:contents">
                          <span className="min-w-[54px] text-right font-mono text-sm font-medium tabular-nums text-slate-700 md:min-w-0">
                            {rowPercent !== null ? formatPercent(rowPercent, 1) : '—'}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveAssignment(assignment.id)}
                            aria-label={`Remove ${assignment.name.trim() || `assignment ${idx + 1}`}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer no-print shrink-0"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 no-print">
              <button
                type="button"
                onClick={onAddAssignment}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Assignment
              </button>

              <p className="text-xs text-slate-500">
                Extra credit works automatically when points earned exceed possible.
              </p>
            </div>
          </div>

          {/* Optional Weighted Categories Editor */}
          {mode === 'weighted' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 print-card">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Category Weights
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    Total weight declared: {formatNumber(roundedDeclaredWeight)}%
                    {Math.abs(roundedDeclaredWeight - 100) <= 0.01
                      ? ' · Balanced at 100%'
                      : ' · Running grade scales across graded weights'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCategoriesOpen((prev) => !prev)}
                  aria-expanded={categoriesOpen}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer no-print"
                >
                  {categoriesOpen ? 'Hide' : 'Edit'}
                  {categoriesOpen ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {categoriesOpen && (
                <div className="mt-5">
                  <div className="hidden sm:grid sm:grid-cols-[minmax(0,1.5fr)_100px_110px_36px] items-center gap-3 border-b border-slate-100 pb-2.5 text-xs font-medium text-slate-500">
                    <span>Category name</span>
                    <span className="text-right">Weight (%)</span>
                    <span className="text-right">Current avg</span>
                    <span className="sr-only">Remove</span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {categories.map((cat) => {
                      const breakdown = summary.categoryBreakdowns.find(
                        (b) => b.id === cat.id
                      );
                      const weightVal = parseNonNegative(cat.weight);
                      const invalidWeight =
                        cat.weight.trim() !== '' && weightVal === null;

                      return (
                        <div
                          key={cat.id}
                          className="grid grid-cols-1 gap-2.5 py-3 sm:grid-cols-[minmax(0,1.5fr)_100px_110px_36px] sm:items-center sm:gap-3"
                        >
                          <div className="min-w-0">
                            <label
                              htmlFor={`cat-name-${cat.id}`}
                              className="sr-only"
                            >
                              Category name
                            </label>
                            <input
                              id={`cat-name-${cat.id}`}
                              type="text"
                              value={cat.name}
                              onChange={(e) =>
                                onUpdateCategory(cat.id, 'name', e.target.value)
                              }
                              placeholder="Category name"
                              className="min-h-[40px] w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-3 py-1.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 sm:min-h-[36px]"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-3 sm:contents">
                            <div className="flex items-center gap-1.5 sm:justify-end">
                              <label
                                htmlFor={`cat-weight-${cat.id}`}
                                className="text-xs text-slate-500 sm:sr-only"
                              >
                                Weight %
                              </label>
                              <input
                                id={`cat-weight-${cat.id}`}
                                type="number"
                                inputMode="decimal"
                                min="0"
                                max="100"
                                step="any"
                                value={cat.weight}
                                onChange={(e) =>
                                  onUpdateCategory(cat.id, 'weight', e.target.value)
                                }
                                placeholder="0"
                                aria-invalid={invalidWeight}
                                className={`min-h-[40px] w-24 rounded-lg border px-2.5 py-1.5 text-right font-mono text-sm tabular-nums text-slate-900 focus:bg-white focus:outline-none focus:ring-2 sm:min-h-[36px] sm:w-full ${
                                  invalidWeight
                                    ? 'border-red-400 bg-red-50/40 focus:ring-red-200'
                                    : 'border-slate-200 bg-[#FAFBFD] focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15'
                                }`}
                              />
                            </div>

                            <span className="font-mono text-sm tabular-nums text-slate-700 sm:text-right">
                              {breakdown && breakdown.percent !== null
                                ? formatPercent(breakdown.percent, 1)
                                : 'No scores'}
                            </span>

                            <button
                              type="button"
                              onClick={() => onRemoveCategory(cat.id)}
                              disabled={categories.length <= 1}
                              aria-label={`Remove category ${cat.name || 'untitled'}`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer no-print shrink-0"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 no-print">
                    <button
                      type="button"
                      onClick={onAddCategory}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-[#1D4ED8] hover:bg-[#1D4ED8]/6 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add Category
                    </button>
                  </div>
                </div>
              )}

              {summary.warnings.length > 0 && (
                <div className="mt-5 space-y-1.5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-900">
                  {summary.warnings.map((w) => (
                    <p key={w}>{w}</p>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Zone: Live Overall Grade Summary */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 print-card">
            <p className="text-xs font-medium text-slate-500">Current Overall Grade</p>

            <div className="mt-3 flex items-baseline justify-between gap-4">
              <div className="font-mono text-4xl font-semibold tracking-tight tabular-nums text-slate-900 sm:text-5xl">
                {formatPercent(summary.overallPercent)}
              </div>
              <div className="text-right">
                <div className="font-display text-3xl font-semibold text-[#1D4ED8] sm:text-4xl">
                  {summary.letter ? summary.letter.letter : '—'}
                </div>
                <p className="text-xs text-slate-500">
                  {summary.letter ? summary.letter.standing : 'Add scores'}
                </p>
              </div>
            </div>

            {/* Clean linear progress track */}
            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full origin-left bg-[#1D4ED8] transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${barPercent / 100})` }}
                aria-hidden="true"
              />
            </div>

            {/* Key Metrics Divider List */}
            <dl className="mt-6 divide-y divide-slate-100 border-t border-slate-100 text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">GPA (4.0 scale)</dt>
                <dd className="font-mono font-semibold tabular-nums text-slate-900">
                  {summary.letter ? `${summary.letter.gpa.toFixed(2)} / 4.00` : '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Raw points</dt>
                <dd className="font-mono font-medium tabular-nums text-slate-900">
                  {summary.totalPossible > 0
                    ? `${formatNumber(summary.totalEarned)} / ${formatNumber(summary.totalPossible)}`
                    : '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">
                  {mode === 'weighted' ? 'Graded weight' : 'Calculation mode'}
                </dt>
                <dd className="font-mono font-medium tabular-nums text-slate-900">
                  {mode === 'weighted'
                    ? `${formatNumber(summary.gradedWeight)}%`
                    : 'Total Points'}
                </dd>
              </div>
            </dl>

            {/* Category contribution summary in weighted mode */}
            {mode === 'weighted' && summary.categoryBreakdowns.length > 0 && (
              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="mb-2.5 text-xs font-medium text-slate-500">
                  Breakdown by category
                </p>
                <ul className="space-y-2 text-xs">
                  {summary.categoryBreakdowns.map((b) => (
                    <li
                      key={b.id}
                      className="flex items-center justify-between gap-2 text-slate-700"
                    >
                      <span className="truncate">
                        {b.name}{' '}
                        <span className="text-slate-400">({formatNumber(b.weight)}%)</span>
                      </span>
                      <span className="font-mono tabular-nums text-slate-900 shrink-0">
                        {b.percent !== null ? formatPercent(b.percent, 1) : '—'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Buttons: Copy & Print */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-5 no-print">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <Printer className="h-4 w-4 text-slate-500" aria-hidden="true" />
                Print
              </button>
            </div>

            {copyError && (
              <p role="alert" className="mt-2.5 text-center text-xs text-red-700">
                Clipboard access was blocked. Use Print instead.
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
