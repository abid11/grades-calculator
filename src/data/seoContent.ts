export type PageRoute = 'home' | 'blog' | 'about' | 'contact' | 'privacy';

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<PageRoute, RouteMeta> = {
  home: {
    title: 'Grades Calculator — Calculate Your Grade & Final Exam Score Free',
    description:
      'Free online grades calculator and gradebook calculator for students and teachers. Track weighted assignments, letter grades, 4.0 GPA, and what you need on your final exam.',
  },
  blog: {
    title: 'Academic Grading Guides & Blog | GradeLedger',
    description:
      'Original guides on weighted grades, final exam score formulas, 4.0 GPA conversions, and fair classroom gradebook design.',
  },
  about: {
    title: 'About Us | GradeLedger Grades Calculator',
    description:
      'Learn why we built GradeLedger — a fast, private, browser-based grades calculator and gradebook calculator designed for students and teachers.',
  },
  contact: {
    title: 'Contact Us | GradeLedger Grades Calculator',
    description:
      'Get in touch with the GradeLedger team to report a calculation edge case, suggest a feature, or ask a question about our free gradebook calculator.',
  },
  privacy: {
    title: 'Privacy Policy & Cookie Notice | GradeLedger',
    description:
      'Read how GradeLedger handles local browser storage, cookies, third-party advertising disclosures including Google AdSense, and how to opt out.',
  },
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do you calculate a weighted grade?',
    answer:
      'First compute the percentage average inside each category (total earned points in that category divided by total possible points). Multiply each category average by its syllabus weight, add those results together, and divide by the sum of weights that currently have graded assignments.',
  },
  {
    question: 'What happens if my category weights do not add up to 100% yet?',
    answer:
      'During the middle of a semester, categories like the final exam often have no scores entered yet. Our gradebook calculator automatically scales your grade across the categories that have at least one graded assignment so you always see an accurate running average.',
  },
  {
    question: 'How do I find out what score I need on my final exam?',
    answer:
      'Enter your current course grade, the percentage weight of the final exam, and your target grade. The calculator solves Required Score = (Target − Current × (1 − Final Weight)) ÷ Final Weight. It also tells you if your goal is already secured or mathematically unreachable without extra credit.',
  },
  {
    question: 'What is the difference between Total Points and Weighted Categories?',
    answer:
      'In a Total Points system, every point carries equal value—your grade is simply all points earned divided by all points possible. In a Weighted system, categories like Exams (50%) and Homework (20%) govern how much each group counts regardless of how many raw points an assignment is worth.',
  },
  {
    question: 'Are my assignments and scores stored privately?',
    answer:
      'Yes. GradeLedger runs entirely inside your browser with no backend database or user account. Your assignments, category weights, and course name are saved locally on your own device via localStorage so they remain available the next time you visit.',
  },
  {
    question: 'Can teachers use this as a quick gradebook calculator?',
    answer:
      'Yes. Teachers can use either Total Points or Weighted Categories to check student averages, test what-if exam weights, verify syllabus math, and print or copy clean plain-text grade summaries.',
  },
];

export interface WorkedExampleRow {
  category: string;
  average: string;
  weight: string;
  contribution: string;
}

export const WEIGHTED_EXAMPLE_ROWS: WorkedExampleRow[] = [
  { category: 'Homework', average: '94.0%', weight: '20%', contribution: '18.80 pts' },
  { category: 'Lab Reports', average: '90.5%', weight: '25%', contribution: '22.63 pts' },
  { category: 'Quizzes', average: '86.25%', weight: '15%', contribution: '12.94 pts' },
  { category: 'Midterm Exam', average: '84.0%', weight: '20%', contribution: '16.80 pts' },
];
