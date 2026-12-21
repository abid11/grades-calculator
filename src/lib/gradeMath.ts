export type CalcMode = 'weighted' | 'points';
export type GradeScaleType = 'plusminus' | 'standard';

export interface Category {
  id: string;
  name: string;
  weight: string; // Stored as string for smooth decimal/empty editing
}

export interface Assignment {
  id: string;
  name: string;
  categoryId: string;
  earned: string;
  possible: string;
}

export interface LetterGradeEntry {
  letter: string;
  minPercent: number;
  rangeLabel: string;
  gpa: number;
  standing: string;
}

export const PLUS_MINUS_SCALE: LetterGradeEntry[] = [
  { letter: 'A', minPercent: 93, rangeLabel: '93–100%', gpa: 4.0, standing: 'Excellent' },
  { letter: 'A−', minPercent: 90, rangeLabel: '90–92.9%', gpa: 3.7, standing: 'Superior' },
  { letter: 'B+', minPercent: 87, rangeLabel: '87–89.9%', gpa: 3.3, standing: 'Very Good' },
  { letter: 'B', minPercent: 83, rangeLabel: '83–86.9%', gpa: 3.0, standing: 'Good' },
  { letter: 'B−', minPercent: 80, rangeLabel: '80–82.9%', gpa: 2.7, standing: 'Above Average' },
  { letter: 'C+', minPercent: 77, rangeLabel: '77–79.9%', gpa: 2.3, standing: 'Satisfactory' },
  { letter: 'C', minPercent: 73, rangeLabel: '73–76.9%', gpa: 2.0, standing: 'Average' },
  { letter: 'C−', minPercent: 70, rangeLabel: '70–72.9%', gpa: 1.7, standing: 'Fair' },
  { letter: 'D+', minPercent: 67, rangeLabel: '67–69.9%', gpa: 1.3, standing: 'Below Average' },
  { letter: 'D', minPercent: 63, rangeLabel: '63–66.9%', gpa: 1.0, standing: 'Passing Minimum' },
  { letter: 'D−', minPercent: 60, rangeLabel: '60–62.9%', gpa: 0.7, standing: 'Low Pass' },
  { letter: 'F', minPercent: 0, rangeLabel: 'Below 60%', gpa: 0.0, standing: 'Not Passing' },
];

export const STANDARD_SCALE: LetterGradeEntry[] = [
  { letter: 'A', minPercent: 90, rangeLabel: '90–100%', gpa: 4.0, standing: 'Excellent' },
  { letter: 'B', minPercent: 80, rangeLabel: '80–89.9%', gpa: 3.0, standing: 'Good' },
  { letter: 'C', minPercent: 70, rangeLabel: '70–79.9%', gpa: 2.0, standing: 'Satisfactory' },
  { letter: 'D', minPercent: 60, rangeLabel: '60–69.9%', gpa: 1.0, standing: 'Passing Minimum' },
  { letter: 'F', minPercent: 0, rangeLabel: 'Below 60%', gpa: 0.0, standing: 'Not Passing' },
];

export function parseNonNegative(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === '') return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0) return null;
  return num;
}

export function getLetterGrade(
  percent: number | null,
  scaleType: GradeScaleType
): LetterGradeEntry | null {
  if (percent === null || !Number.isFinite(percent)) return null;
  const scale = scaleType === 'plusminus' ? PLUS_MINUS_SCALE : STANDARD_SCALE;
  for (const entry of scale) {
    if (percent >= entry.minPercent) {
      return entry;
    }
  }
  return scale[scale.length - 1];
}

export interface CategoryBreakdown {
  id: string;
  name: string;
  weight: number;
  earned: number;
  possible: number;
  percent: number | null;
  assignmentCount: number;
  weightedContribution: number; // Contribution using raw weight out of 100
  normalizedShare: number; // Contribution when scaled across active graded weight
}

export interface GradeSummary {
  overallPercent: number | null;
  letter: LetterGradeEntry | null;
  totalEarned: number;
  totalPossible: number;
  validAssignmentCount: number;
  totalDeclaredWeight: number;
  gradedWeight: number;
  categoryBreakdowns: CategoryBreakdown[];
  hasUnassignedWeights: boolean;
  warnings: string[];
}

export function calculateGrades(
  assignments: Assignment[],
  categories: Category[],
  mode: CalcMode,
  scaleType: GradeScaleType
): GradeSummary {
  const warnings: string[] = [];
  let totalEarned = 0;
  let totalPossible = 0;
  let validAssignmentCount = 0;

  for (const a of assignments) {
    const e = parseNonNegative(a.earned);
    const p = parseNonNegative(a.possible);
    if (e !== null && p !== null && p > 0) {
      totalEarned += e;
      totalPossible += p;
      validAssignmentCount += 1;
    }
  }

  const totalDeclaredWeight = categories.reduce((sum, cat) => {
    const w = parseNonNegative(cat.weight);
    return sum + (w ?? 0);
  }, 0);

  if (mode === 'points') {
    const overallPercent = totalPossible > 0 ? (totalEarned / totalPossible) * 100 : null;
    return {
      overallPercent,
      letter: getLetterGrade(overallPercent, scaleType),
      totalEarned,
      totalPossible,
      validAssignmentCount,
      totalDeclaredWeight,
      gradedWeight: overallPercent !== null ? 100 : 0,
      categoryBreakdowns: [],
      hasUnassignedWeights: false,
      warnings,
    };
  }

  // Weighted category calculation
  let weightedSum = 0;
  let gradedWeight = 0;
  const breakdowns: CategoryBreakdown[] = [];

  for (const cat of categories) {
    const weight = parseNonNegative(cat.weight) ?? 0;
    let catEarned = 0;
    let catPossible = 0;
    let catCount = 0;

    for (const a of assignments) {
      if (a.categoryId !== cat.id) continue;
      const e = parseNonNegative(a.earned);
      const p = parseNonNegative(a.possible);
      if (e !== null && p !== null && p > 0) {
        catEarned += e;
        catPossible += p;
        catCount += 1;
      }
    }

    const percent = catPossible > 0 ? (catEarned / catPossible) * 100 : null;
    if (percent !== null && weight > 0) {
      weightedSum += percent * weight;
      gradedWeight += weight;
    }

    breakdowns.push({
      id: cat.id,
      name: cat.name.trim() || 'Untitled category',
      weight,
      earned: catEarned,
      possible: catPossible,
      percent,
      assignmentCount: catCount,
      weightedContribution: percent !== null ? (percent * weight) / 100 : 0,
      normalizedShare: 0,
    });
  }

  const overallPercent = gradedWeight > 0 ? weightedSum / gradedWeight : null;

  for (const b of breakdowns) {
    b.normalizedShare =
      b.percent !== null && gradedWeight > 0 ? (b.percent * b.weight) / gradedWeight : 0;
  }

  const roundedDeclared = Math.round(totalDeclaredWeight * 100) / 100;
  if (categories.length > 0 && Math.abs(roundedDeclared - 100) > 0.01) {
    warnings.push(
      `Category weights total ${formatNumber(roundedDeclared)}% instead of 100%. Current grade is scaled across your graded categories.`
    );
  }

  const orphanedValid = assignments.some((a) => {
    const e = parseNonNegative(a.earned);
    const p = parseNonNegative(a.possible);
    if (e === null || p === null || p <= 0) return false;
    return !categories.some((c) => c.id === a.categoryId);
  });

  if (orphanedValid) {
    warnings.push('Some assignments do not belong to a category and are excluded from weighted scoring.');
  }

  const hasGradedZeroWeight = breakdowns.some((b) => b.assignmentCount > 0 && b.weight === 0);
  if (hasGradedZeroWeight) {
    warnings.push('One or more categories have graded assignments but a 0% weight.');
  }

  return {
    overallPercent,
    letter: getLetterGrade(overallPercent, scaleType),
    totalEarned,
    totalPossible,
    validAssignmentCount,
    totalDeclaredWeight,
    gradedWeight,
    categoryBreakdowns: breakdowns,
    hasUnassignedWeights: Math.abs(roundedDeclared - 100) > 0.01,
    warnings,
  };
}

export type FinalExamStatus = 'empty' | 'invalid' | 'secured' | 'achievable' | 'impossible';

export interface FinalExamResult {
  status: FinalExamStatus;
  requiredScore: number | null;
  maxAchievable: number | null;
  minAchievable: number | null;
  message: string;
  detail: string;
}

export function calculateFinalExamNeeded(
  currentGradeStr: string,
  finalWeightStr: string,
  targetGradeStr: string
): FinalExamResult {
  const cTrim = currentGradeStr.trim();
  const wTrim = finalWeightStr.trim();
  const tTrim = targetGradeStr.trim();

  if (cTrim === '' || wTrim === '' || tTrim === '') {
    return {
      status: 'empty',
      requiredScore: null,
      maxAchievable: null,
      minAchievable: null,
      message: 'Enter your current grade, final weight, and target grade.',
      detail: 'Results update automatically as you type.',
    };
  }

  const current = Number(cTrim);
  const weightPct = Number(wTrim);
  const target = Number(tTrim);

  if (
    !Number.isFinite(current) ||
    !Number.isFinite(weightPct) ||
    !Number.isFinite(target) ||
    current < 0 ||
    target < 0
  ) {
    return {
      status: 'invalid',
      requiredScore: null,
      maxAchievable: null,
      minAchievable: null,
      message: 'Please enter valid non-negative numbers.',
      detail: 'Percentages should be plain numbers without a % sign (for example, 88.5).',
    };
  }

  if (weightPct <= 0 || weightPct > 100) {
    return {
      status: 'invalid',
      requiredScore: null,
      maxAchievable: null,
      minAchievable: null,
      message: 'Final exam weight must be between 0.1% and 100%.',
      detail: 'Check your syllabus for the exact percentage assigned to the final exam.',
    };
  }

  const w = weightPct / 100;
  const maxAchievable = current * (1 - w) + 100 * w;
  const minAchievable = current * (1 - w);
  const required = (target - current * (1 - w)) / w;

  if (required <= 0) {
    return {
      status: 'secured',
      requiredScore: 0,
      maxAchievable,
      minAchievable,
      message: 'Target already secured',
      detail: `Even with a 0% on the final, your course grade would stay at ${formatPercent(minAchievable)}.`,
    };
  }

  if (required > 100) {
    return {
      status: 'impossible',
      requiredScore: required,
      maxAchievable,
      minAchievable,
      message: 'Above 100% — unreachable without extra credit',
      detail: `You would need ${formatPercent(required)} on the final. A perfect 100% raises your course grade to ${formatPercent(maxAchievable)}.`,
    };
  }

  return {
    status: 'achievable',
    requiredScore: required,
    maxAchievable,
    minAchievable,
    message: 'Within reach',
    detail: `Scoring ${formatPercent(required)} on the final brings your course grade from ${formatPercent(current)} to ${formatPercent(target)}.`,
  };
}

export function formatPercent(value: number | null, decimals = 2): string {
  if (value === null || !Number.isFinite(value)) return '—';
  const fixed = value.toFixed(decimals);
  return `${parseFloat(fixed)}%`;
}

export function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  return String(parseFloat(value.toFixed(decimals)));
}

export function createSampleGradebook(): {
  courseName: string;
  categories: Category[];
  assignments: Assignment[];
} {
  return {
    courseName: 'General Chemistry I',
    categories: [
      { id: 'cat-homework', name: 'Homework', weight: '20' },
      { id: 'cat-labs', name: 'Lab Reports', weight: '25' },
      { id: 'cat-quizzes', name: 'Quizzes', weight: '15' },
      { id: 'cat-midterm', name: 'Midterm Exam', weight: '20' },
      { id: 'cat-final', name: 'Final Exam', weight: '20' },
    ],
    assignments: [
      { id: 'a-1', name: 'Problem Set 1: Stoichiometry', categoryId: 'cat-homework', earned: '48', possible: '50' },
      { id: 'a-2', name: 'Problem Set 2: Gas Laws', categoryId: 'cat-homework', earned: '46', possible: '50' },
      { id: 'a-3', name: 'Problem Set 3: Thermochemistry', categoryId: 'cat-homework', earned: '47', possible: '50' },
      { id: 'a-4', name: 'Lab 1: Density & Measurement', categoryId: 'cat-labs', earned: '92', possible: '100' },
      { id: 'a-5', name: 'Lab 2: Titration Analysis', categoryId: 'cat-labs', earned: '89', possible: '100' },
      { id: 'a-6', name: 'Quiz 1: Atomic Structure', categoryId: 'cat-quizzes', earned: '18', possible: '20' },
      { id: 'a-7', name: 'Quiz 2: Chemical Bonding', categoryId: 'cat-quizzes', earned: '16.5', possible: '20' },
      { id: 'a-8', name: 'Midterm Exam', categoryId: 'cat-midterm', earned: '84', possible: '100' },
    ],
  };
}

export function createBlankGradebook(): {
  courseName: string;
  categories: Category[];
  assignments: Assignment[];
} {
  return {
    courseName: '',
    categories: [
      { id: 'cat-homework', name: 'Homework', weight: '25' },
      { id: 'cat-quizzes', name: 'Quizzes', weight: '25' },
      { id: 'cat-exams', name: 'Exams', weight: '50' },
    ],
    assignments: [
      { id: 'a-init-1', name: '', categoryId: 'cat-homework', earned: '', possible: '100' },
      { id: 'a-init-2', name: '', categoryId: 'cat-quizzes', earned: '', possible: '50' },
      { id: 'a-init-3', name: '', categoryId: 'cat-exams', earned: '', possible: '100' },
    ],
  };
}

export function buildSummaryText(
  courseName: string,
  mode: CalcMode,
  scaleType: GradeScaleType,
  summary: GradeSummary,
  assignments: Assignment[],
  categories: Category[]
): string {
  const title = courseName.trim() ? `Grade Report — ${courseName.trim()}` : 'Grade Report';
  const lines: string[] = [
    title,
    `Generated with GradeLedger (${new Date().toLocaleDateString()})`,
    '----------------------------------------',
    `Mode: ${mode === 'weighted' ? 'Weighted Categories' : 'Total Points'}`,
    `Scale: ${scaleType === 'plusminus' ? '4.0 Scale (with +/−)' : 'Standard 4.0 Scale (A–F)'}`,
    `Overall Grade: ${formatPercent(summary.overallPercent)}`,
    `Letter Grade: ${summary.letter ? summary.letter.letter : '—'}`,
    `GPA Points: ${summary.letter ? summary.letter.gpa.toFixed(2) : '—'} / 4.00`,
    `Points Total: ${formatNumber(summary.totalEarned)} / ${formatNumber(summary.totalPossible)}`,
  ];

  if (mode === 'weighted' && summary.categoryBreakdowns.length > 0) {
    lines.push('', 'Category Breakdown:');
    for (const b of summary.categoryBreakdowns) {
      lines.push(
        `- ${b.name} (${formatNumber(b.weight)}% weight): ${formatPercent(b.percent)} (${formatNumber(b.earned)}/${formatNumber(b.possible)})`
      );
    }
  }

  const validRows = assignments.filter((a) => {
    const e = parseNonNegative(a.earned);
    const p = parseNonNegative(a.possible);
    return e !== null && p !== null && p > 0;
  });

  if (validRows.length > 0) {
    lines.push('', 'Assignments:');
    for (const a of validRows) {
      const cat = categories.find((c) => c.id === a.categoryId)?.name;
      const e = parseNonNegative(a.earned) ?? 0;
      const p = parseNonNegative(a.possible) ?? 1;
      const pct = formatPercent((e / p) * 100, 1);
      const label = a.name.trim() || 'Untitled assignment';
      const catSuffix = mode === 'weighted' && cat ? ` [${cat}]` : '';
      lines.push(`- ${label}${catSuffix}: ${formatNumber(e)}/${formatNumber(p)} (${pct})`);
    }
  }

  return lines.join('\n');
}
