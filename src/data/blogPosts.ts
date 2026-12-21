export interface BlogSection {
  heading: string;
  paragraphs: string[];
  formula?: string;
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-weighted-grades-actually-work',
    title: 'How Weighted Grades Actually Work (With Step-by-Step Examples)',
    excerpt:
      'Understand why earning 95% on homework can move your grade less than 5% on a midterm, and learn the exact math behind weighted syllabus categories.',
    category: 'Grading Math',
    publishedDate: 'November 18, 2026',
    readTime: '6 min read',
    author: 'Hannah Alvarez',
    image: '/src/assets/images/blog_weighted_grades_1797882677510.jpg',
    imageAlt: 'Overhead view of handwritten fraction math inside a grid notebook on an oak desk',
    sections: [
      {
        heading: 'Why Raw Points Often Mislead Students',
        paragraphs: [
          'Every semester, thousands of students add up their earned points, divide by total possible points, and wonder why their result does not match the official portal. The culprit is almost always category weighting. When a syllabus divides a course into weighted buckets—such as Homework, Quizzes, Labs, and Exams—a point earned in a lightly weighted category is worth far less than a point earned on a high-stakes exam.',
          'Think of weighted grading like a recipe measured by percentages instead of spoonfuls. Even if you complete thirty small homework worksheets totaling 600 points, their combined impact is capped strictly at the homework category weight listed in your syllabus. Meanwhile, a single 100-point midterm can carry 25% or 30% of the entire term.',
        ],
      },
      {
        heading: 'The Weighted Grade Formula Explained',
        paragraphs: [
          'To compute a weighted grade accurately by hand, treat each category as its own mini gradebook before combining them. Sum the points earned and points possible inside a category to find its average percentage, then multiply that average by the category weight expressed as a decimal.',
        ],
        formula: 'Weighted Grade = Σ (Category Average × Weight) ÷ Σ (Active Weights)',
        bullets: [
          'Step 1: Group every graded assignment into its matching syllabus category.',
          'Step 2: Calculate each category average as (earned ÷ possible) × 100.',
          'Step 3: Multiply each category average by its assigned weight (for example, 20% = 0.20).',
          'Step 4: Add those weighted products together. If some categories have no graded work yet, divide by the sum of weights that do contain grades.',
        ],
      },
      {
        heading: 'A Worked Mid-Semester Example',
        paragraphs: [
          'Suppose your biology course uses four categories so far, while a 20% final exam has not taken place yet. Because 80% of the course weight is currently active, dividing the weighted sum by 0.80 yields your true running standing rather than falsely treating the untaken final as a zero.',
        ],
        table: {
          headers: ['Category', 'Points', 'Average', 'Weight', 'Weighted Points'],
          rows: [
            ['Homework', '141 / 150', '94.0%', '20%', '18.80'],
            ['Lab Reports', '181 / 200', '90.5%', '25%', '22.63'],
            ['Quizzes', '34.5 / 40', '86.25%', '15%', '12.94'],
            ['Midterm Exam', '84 / 100', '84.0%', '20%', '16.80'],
            ['Total Active', '—', '88.95%', '80%', '71.16 ÷ 0.80 = 88.95%'],
          ],
        },
      },
      {
        heading: 'Strategic Takeaways for the Rest of the Term',
        paragraphs: [
          'Once you see the exact contribution of each bucket, studying becomes far easier to prioritize. Putting two extra hours into raising a 20% exam category by ten percentage points increases your overall course grade by two full points. Raising a 10% quiz category by the same ten points adds only one full point.',
          'Whenever you plan a study week, focus first on ungraded items sitting inside heavy categories or categories where your average sits slightly below your target letter threshold.',
        ],
      },
    ],
  },
  {
    slug: 'calculate-score-needed-on-final-exam',
    title: 'How to Calculate the Score You Need on Your Final Exam',
    excerpt:
      'Stop guessing before finals week. Use this simple equation to map realistic grade targets, spot already-secured scores, and prioritize the right classes.',
    category: 'Exam Planning',
    publishedDate: 'November 4, 2026',
    readTime: '5 min read',
    author: 'David Okafor',
    image: '/src/assets/images/blog_final_exam_1797882677771.jpg',
    imageAlt: 'Sunlit university library desk with minimalist analog clock and handwritten study index cards',
    sections: [
      {
        heading: 'Turn Exam Anxiety Into Clear Numbers',
        paragraphs: [
          'In the week before finals, uncertainty creates more stress than difficulty. Students frequently overestimate what they need on a cumulative exam—or underestimate how strongly a heavily weighted final can lift or pull down a borderline grade. A thirty-second calculation replaces vague worry with concrete study targets.',
        ],
      },
      {
        heading: 'The Exact Final Exam Formula',
        paragraphs: [
          'If you know three numbers—your current course grade before the final, the percentage of the overall grade assigned to the final exam, and the target course grade you hope to earn—you can solve for the exact exam score required.',
        ],
        formula: 'Required Score = [Target − Current × (1 − w)] ÷ w',
        bullets: [
          'Current: your running percentage before taking the final exam.',
          'w: the final exam weight as a decimal (for instance, 25% becomes 0.25).',
          'Target: the minimum overall percentage needed for your desired letter grade.',
        ],
      },
      {
        heading: 'Reading Three Common Scenarios',
        paragraphs: [
          'When you run the formula, your answer falls into one of three distinct bands. Understanding each band helps you allocate study time intelligently across all of your courses instead of spreading yourself thin.',
        ],
        table: {
          headers: ['Scenario', 'Calculated Result', 'What It Means for Studying'],
          rows: [
            ['Target already secured', '0% or negative', 'You can finish below 0% and still keep your target; focus review time on harder exams.'],
            ['Achievable target', '0.1% to 100%', 'Your goal is reachable. Compare it against your recent midterm performance to gauge effort.'],
            ['Mathematically unreachable', 'Above 100%', 'Without extra credit or a curve, check the next lower letter tier instead.'],
          ],
        },
      },
      {
        heading: 'How to Prioritize Across Four or Five Courses',
        paragraphs: [
          'Rather than calculating just one goal, check the thresholds for both your reach grade and your safety grade in every class. Suppose an A in History requires a 96% on a 20% final, while keeping an A- in Chemistry requires only a 79% on a 30% final. Putting extra hours into Chemistry protects a realistic margin, whereas History may be worth a calm, steady review aimed at locking in a solid A-.',
          'Remember to verify whether your instructor rounds borderline grades (such as 89.5% to 90%) or drops the lowest quiz before making final assumptions. Always build in a small buffer of one to two percentage points when possible.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-the-4-0-gpa-scale',
    title: 'Understanding the 4.0 GPA Scale: Plus, Minus, and Unweighted Grades',
    excerpt:
      'A practical guide to how letter grades translate into 4.0 GPA points, why minus grades change cumulative averages, and how colleges compare different scales.',
    category: 'GPA & Scales',
    publishedDate: 'October 21, 2026',
    readTime: '6 min read',
    author: 'Claire Bennett',
    image: '/src/assets/images/blog_gpa_scale_1797882677519.jpg',
    imageAlt: 'Hardcover academic books in neutral cream, slate, and navy arranged by height on a pale concrete shelf',
    sections: [
      {
        heading: 'How Letter Grades Map to Grade Points',
        paragraphs: [
          'While individual courses report performance as a percentage out of 100, schools and universities summarize multi-course performance using a Grade Point Average (GPA). On the classic unweighted 4.0 scale, each letter grade corresponds to a fixed point value that is multiplied by the credit hours of the course.',
          'Most American colleges use a plus/minus scale to distinguish between a narrow 90% A- and a dominant 97% A. However, many high schools stick to flat letter grades where any score between 90% and 100% earns the full 4.0 value. Knowing which scale your institution uses prevents surprises when checking transcripts.',
        ],
      },
      {
        heading: 'Plus/Minus vs. Flat A–F Scale Comparison',
        paragraphs: [
          'The table below compares the two most widely adopted 4.0 conversion scales in North America. Always confirm cutoff numbers against your official student handbook, because some schools set an A at 94% or decline to offer A+ above 4.0.',
        ],
        table: {
          headers: ['Letter Grade', 'Plus/Minus Range', '4.0 GPA Points', 'Flat Scale Equivalent'],
          rows: [
            ['A', '93–100%', '4.00', '90–100% (4.00)'],
            ['A−', '90–92.9%', '3.70', '—'],
            ['B+', '87–89.9%', '3.30', '—'],
            ['B', '83–86.9%', '3.00', '80–89.9% (3.00)'],
            ['B−', '80–82.9%', '2.70', '—'],
            ['C+', '77–79.9%', '2.30', '—'],
            ['C', '73–76.9%', '2.00', '70–79.9% (2.00)'],
            ['D', '63–66.9%', '1.00', '60–69.9% (1.00)'],
            ['F', 'Below 60%', '0.00', 'Below 60% (0.00)'],
          ],
        },
      },
      {
        heading: 'Why Credit Hours Matter Just as Much as Grades',
        paragraphs: [
          'A cumulative GPA is a credit-weighted average, not a simple average of your letter grades. An A (4.0) in a 4-credit chemistry lecture with lab generates 16.0 quality points, while a B (3.0) in a 1-credit seminar generates 3.0 quality points. Dividing 19.0 total quality points by 5 total credits yields a 3.80 GPA—far closer to the 4-credit course than to the 1-credit seminar.',
        ],
        formula: 'Term GPA = Σ (Course Grade Points × Credit Hours) ÷ Σ (Credit Hours)',
      },
      {
        heading: 'Unweighted vs. Weighted High School GPAs',
        paragraphs: [
          'In high school admissions, students often encounter a 5.0 weighted GPA that awards an extra point for Advanced Placement (AP), International Baccalaureate (IB), or dual-enrollment courses. Because every district designs its bonus policy differently, university admissions offices frequently recalculate incoming transcripts back onto a standard unweighted 4.0 scale so applicants are evaluated fairly side by side.',
        ],
      },
    ],
  },
  {
    slug: 'building-a-fair-transparent-gradebook',
    title: 'How Teachers Can Build a Fair, Transparent Classroom Gradebook',
    excerpt:
      'Design tips for educators structuring points, category weights, and clear grading policies that reduce student confusion and encourage steady progress.',
    category: 'For Educators',
    publishedDate: 'October 8, 2026',
    readTime: '5 min read',
    author: 'Martin Kowalski',
    image: '/src/assets/images/blog_gradebook_design_1797882678396.jpg',
    imageAlt: 'Sunlit teacher workspace with an open linen ledger notebook, brass ruler, fine pen, and pedagogy books',
    sections: [
      {
        heading: 'Clarity Reduces Grade Disputes Before They Start',
        paragraphs: [
          'A well-structured gradebook does more than produce a report card figure at the end of a term. It signals to students which skills matter most, gives families an honest picture of progress midway through the semester, and eliminates awkward end-of-year emails asking how a final percentage was computed.',
          'The best gradebooks share three traits: predictable category structure, proportional assignment weights, and straightforward language on the very first page of the syllabus.',
        ],
      },
      {
        heading: 'Choosing Between Total Points and Weighted Categories',
        paragraphs: [
          'Neither system is universally superior—the right model depends on how frequently you adjust assignments during the year.',
        ],
        bullets: [
          'Total Points works best in flexible, project-based courses where you know approximate point sizes in advance (for example, homework = 10 pts, labs = 30 pts, exams = 100 pts) and want students to see every point immediately.',
          'Weighted Categories shine when you want guaranteed balance—such as ensuring tests always represent 50% of the course even if you add two extra practice quizzes during a challenging unit.',
          'Avoid mixing the two philosophies silently. If you use a weighted gradebook, assign consistent point totals inside each category so students can tell at a glance how much each quiz counts relative to another quiz.',
        ],
      },
      {
        heading: 'Avoiding Hidden Distortions in Early Grades',
        paragraphs: [
          'One common trap in weighted gradebooks happens during weeks one and two. If a single 10-point diagnostic quiz sits inside a 30% assessment category, one missed question temporarily drops a student’s reported course grade by three full percentage points—creating unnecessary panic.',
          'Teachers can prevent this distortion by clearly marking ungraded practice work as formative (0% weight) early in the semester, or by waiting to activate heavy exam categories until the first substantial assessment is completed and returned.',
        ],
      },
      {
        heading: 'Publishing a Printable Policy Summary',
        paragraphs: [
          'At the start of every term, walk through one realistic sample student grade using the exact weights listed on your syllabus. When students see the math directly—and can test hypothetical scenarios themselves with a simple gradebook calculator—conversations shift away from point-chasing and back toward mastering the material.',
        ],
      },
    ],
  },
];
