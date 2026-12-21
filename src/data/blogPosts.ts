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
  relatedSlugs?: string[];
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
  {
    slug: 'grade-boundaries-explained',
    title: 'Grade Boundaries Explained: How Close Is Close Enough?',
    excerpt:
      'Learn how percentage cutoffs, rounding rules, and plus/minus thresholds determine your final letter grade—and what to verify in your syllabus before emailing a teacher.',
    category: 'Grading Math',
    publishedDate: 'December 18, 2026',
    readTime: '6 min read',
    author: 'Hannah Alvarez',
    image: '/src/assets/images/blog_grade_boundaries_1797888200571.jpg',
    imageAlt: 'Overhead photograph of a brushed brass ruler aligned across cream index cards beside a navy pen on pale stone',
    relatedSlugs: ['letter-grades-explained', 'how-weighted-grades-actually-work'],
    sections: [
      {
        heading: 'Why 89.5% Is Not Always an A−',
        paragraphs: [
          'Few moments feel more tense than finishing a term at 89.4%, 89.5%, or 89.8% and wondering which letter will appear on your transcript. Students often assume that every school follows the standard arithmetic rule of rounding 0.5 and above upward to the next whole percentage. In reality, grade rounding is a policy choice set by each instructor, department, or school district—not a universal law.',
          'Some courses apply strict cutoffs, meaning an A− begins at exactly 90.00% and an 89.95% remains a B+. Others round to the nearest whole integer only at the end of the term, so 89.50% becomes 90% while 89.49% stays at 89%. A smaller group uses intermediate precision such as one decimal place or reserves discretionary bumps for demonstrated improvement. Because the rules vary so widely, checking your syllabus early prevents surprises during finals week.',
        ],
      },
      {
        heading: 'Three Common Rounding and Cutoff Policies',
        paragraphs: [
          'Before assuming how close is close enough, identify which of the three common rounding approaches governs your course. Each policy treats decimal remainders differently, and learning management systems can be configured to display rounded numbers on screen while storing exact unrounded decimals underneath.',
        ],
        table: {
          headers: ['Policy Type', '89.49%', '89.50%', '89.92%', 'How It Works'],
          rows: [
            ['Strict cutoff (no rounding)', 'B+', 'B+', 'B+', 'Must reach 90.00% exactly; decimals are never rounded up.'],
            ['Nearest whole percent', 'B+ (89%)', 'A− (90%)', 'A− (90%)', 'Final average rounds .50 and above to the next integer.'],
            ['One-decimal rounding', 'B+ (89.5%)', 'B+ (89.5%)', 'B+ (89.9%)', 'Rounds to tenths; still requires 89.95% to hit 90.0%.'],
          ],
        },
        bullets: [
          'Watch out for double rounding: instructors almost never round individual assignment scores before averaging, and then round again at the end. Unrounded raw scores carry through until the final letter is assigned.',
          'Plus/minus boundaries create more borderlines than flat A–F scales. On a plus/minus system, cutoffs commonly appear every three to four percentage points (such as 87%, 90%, and 93%), which makes tiny decimals matter more often.',
          'If you are unsure which scale your course uses, review our guide to [letter grades explained](#blog/letter-grades-explained) to compare flat and plus/minus ranges.',
        ],
      },
      {
        heading: 'Worked Example: How Many Points Separate Two Letters?',
        paragraphs: [
          'Seeing a grade expressed in raw points often makes a borderline feel much clearer than looking at a percentage alone. Imagine a course with 1,000 total possible points and a B+ / A− cutoff at 90% (900 points). Under a strict cutoff, earning 894 points leaves you at 89.40%—six full points short of an A−. Earning 895 points gives 89.50%, which clears the line only if your syllabus explicitly rounds half-percent scores upward. Even 899 points (89.90%) is still one point short without rounding.',
          'In a weighted course, the distance depends on the weight of the remaining graded work. To understand the underlying mechanics, revisit [how weighted grades actually work](#blog/how-weighted-grades-actually-work). Suppose you enter a 20%-weighted final exam with an 89.00% average across the first 80% of the course. Every extra 1 point you earn on the final exam adds 0.20 points to your final course grade.',
        ],
        formula: 'Course Grade Change = Final Exam Change × Final Weight',
        table: {
          headers: ['Final Exam Score', 'Exam Contribution (20%)', 'Pre-Final (80%)', 'Final Course Grade', 'Result (Strict Cutoff)'],
          rows: [
            ['91%', '18.20', '71.20', '89.40%', 'B+ (0.60 pts short)'],
            ['91.5%', '18.30', '71.20', '89.50%', 'B+ strict / A− if rounded'],
            ['94%', '18.80', '71.20', '90.00%', 'A− (clears exact cutoff)'],
          ],
        },
      },
      {
        heading: 'Checking Your Numbers Before Reaching Out',
        paragraphs: [
          'Most teachers welcome polite, factual verification emails, especially when a student catches a genuine transcription error. They are far less receptive to open-ended requests asking for a free bump simply because a number looks close. Before sending a message, run a complete audit of your recorded grades in the [gradebook calculator](#calculator) or test your remaining target using our [final exam calculator](#final-exam).',
        ],
        bullets: [
          'Confirm every individual score entered in the school portal matches the paper or digital feedback returned to you.',
          'Re-read the syllabus sections on rounding, dropped lowest scores, attendance adjustments, and late-work penalties.',
          'Check whether any graded assignment was accidentally placed in the wrong weighted category or marked missing when submitted on time.',
          'If you genuinely find a math or entry error, email concisely with the assignment name, date, and exact documented discrepancy. If the syllabus states no rounding and your math matches, respect the posted boundary.',
        ],
      },
      {
        heading: 'Why Planning a Buffer Beats Hoping for a Round-Up',
        paragraphs: [
          'The most reliable strategy for grade boundaries is aiming slightly above the literal cutoff before the last assignment is due. Building a half-point to one-point cushion eliminates anxiety over whether 89.48% stays a B+. On a 20% final exam, that extra 0.50 course point is equivalent to just 2.5 additional exam points—often one correctly answered short-answer question. Plan for the exact threshold written in your syllabus, treat rounding as an unexpected bonus if offered, and double-check your totals calmly once final scores post.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-plan-your-semester-grades',
    title: 'How to Plan Your Semester Grades Week by Week',
    excerpt:
      'Turn a static course syllabus into a practical 15-week grading roadmap with weekly checkpoints, a mid-semester audit, and workload triage.',
    category: 'Study Strategy',
    publishedDate: 'December 15, 2026',
    readTime: '7 min read',
    author: 'David Okafor',
    image: '/src/assets/images/blog_semester_plan_1797888200360.jpg',
    imageAlt: 'Open linen-bound weekly planner notebook with clean ruled lines and a wooden pencil on a sunlit oak desk',
    relatedSlugs: ['how-to-recover-from-a-bad-test-score', 'calculate-score-needed-on-final-exam'],
    sections: [
      {
        heading: 'Start With the Syllabus, Not the Calendar Alone',
        paragraphs: [
          'Many students fill a planner with due dates on the first day of class and never look closely at how much each task actually affects their final grade. Two assignments due on the same Friday rarely carry equal stakes: a routine reading response might represent 1% of the semester, while a lab report or midterm can carry 15% to 25%. Planning your semester around syllabus weights keeps high-impact work from sneaking up on you.',
          'During week one, enter every category and percentage weight from each syllabus into the [gradebook calculator](#calculator). Knowing that your course divides into 15% Homework, 20% Labs, 15% Quizzes, 25% Midterm, and 25% Final gives you a clear scoring map long before the first grade is posted. If category math still feels unfamiliar, review the [weighted grade formula](#blog/how-weighted-grades-actually-work) before setting your targets.',
        ],
      },
      {
        heading: 'Setting Realistic Course Targets and Checkpoints',
        paragraphs: [
          'Rather than aiming vaguely to "do well," pick a concrete target percentage for each course—plus a practical floor you refuse to drop below. For example, your primary major course might carry an A− target (90%) with a B+ floor (87%), while a demanding elective outside your core strengths might carry a solid B target (83%).',
          'Write down two formal checkpoint dates in your calendar: one just before your midterm exam and one roughly three weeks before finals. At each checkpoint, update your actual scores, check whether your target stays reachable, and shift study hours toward the classes where effort yields the biggest grade return.',
        ],
      },
      {
        heading: 'A Sample 15-Week Grade Planning Roadmap',
        paragraphs: [
          'Most college semesters run about 15 instructional weeks before finals. The table below outlines a steady rhythm you can adapt to any course load, pairing recurring weekly habits with targeted grade reviews.',
        ],
        table: {
          headers: ['Weeks', 'Primary Focus', 'Gradebook Checkpoint'],
          rows: [
            ['Weeks 1–2', 'Collect syllabi, set target grades, map heavy exam weeks.', 'Enter categories and weights totaling 100% into your tracker.'],
            ['Weeks 3–5', 'Build consistent homework and quiz habits early.', 'Record first quiz/lab averages; flag any course below target early.'],
            ['Weeks 6–7', 'Midterm preparation and focused review on weak units.', 'Verify which chapters carry the largest share of upcoming points.'],
            ['Week 8', 'Midterm exam and honest mid-semester audit.', 'Recalculate running grade across active graded weights only.'],
            ['Weeks 9–11', 'Rebalance workload; protect heavily weighted labs/papers.', 'Shift hours toward classes sitting closest to a letter boundary.'],
            ['Weeks 12–13', 'Draft major projects early; audit missing or dropped items.', 'Run target scenarios using the final exam formula.'],
            ['Weeks 14–15', 'Cumulative review prioritized by weight and realistic margin.', 'Lock in safety targets first, then push stretch goals.'],
          ],
        },
      },
      {
        heading: 'Worked Week-8 Checkpoint: Course Correction in Action',
        paragraphs: [
          'Consider a student auditing a course at Week 8 with the syllabus weights listed earlier (15% Homework, 20% Labs, 15% Quizzes, 25% Midterm, and 25% Final). Suppose current averages stand at 92% on Homework, 88% on Labs, 84% on Quizzes, and 82% on the Midterm. Across the 75% active weight, the weighted sum equals (92 × 0.15) + (88 × 0.20) + (84 × 0.15) + (82 × 0.25) = 13.80 + 17.60 + 12.60 + 20.50 = 64.50, giving a running grade of 64.50 ÷ 0.75 = 86.00%.',
          'Checking the 90.00% A− target right away exposes a critical reality: keeping those same pre-final averages would require (90 − 64.50) ÷ 0.25 = 102% on the final—mathematically unreachable without extra credit. By spotting that in Week 8 instead of Week 15, the student can raise Homework to 95% (14.25), Labs to 92% (18.40), and Quizzes to 90% (13.50) over the remaining weeks while the 82% Midterm stays at 20.50. The new pre-final sum climbs to 66.65 (an 88.87% running grade), lowering the final exam target for an A− from 102% down to (90 − 66.65) ÷ 0.25 = 93.40%.',
        ],
        formula: 'Required Final = [90.00 − 66.65] ÷ 0.25 = 93.40%',
      },
      {
        heading: 'Workload Triage and Contingency Planning',
        paragraphs: [
          'When deadlines collide in the same week, protect your semester using simple triage rather than pulling an all-nighter for every assignment equally. Rank pending tasks by percentage impact multiplied by how far they can move your letter grade. A quick check with our [final exam calculator](#final-exam) and our guide on [how to calculate the score you need on your final exam](#blog/calculate-score-needed-on-final-exam) clarifies which courses need peak focus and which already sit safely above your goal.',
        ],
        bullets: [
          'Keep a buffer week in mind: plan to complete major drafts 48 hours before submission so one unexpected illness or technical issue does not trigger late penalties.',
          'If a major exam goes badly mid-term, resist guessing and run the real damage calculation immediately using our step-by-step guide on [how to recover from a bad test score](#blog/how-to-recover-from-a-bad-test-score).',
          'Review each course for just ten minutes every Sunday night: log newly posted grades, preview the next two weeks of weighted deadlines, and adjust one single study priority for the week ahead.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-raise-your-gpa',
    title: 'How to Raise Your GPA: A Realistic Semester Plan',
    excerpt:
      'Discover why cumulative GPA moves more slowly with each completed term, compare credit-hour impact with real math, and build an achievable plan to raise yours.',
    category: 'GPA & Scales',
    publishedDate: 'December 12, 2026',
    readTime: '6 min read',
    author: 'Claire Bennett',
    image: '/src/assets/images/blog_raise_gpa_1797888201104.jpg',
    imageAlt: 'Five matte hardcover notebooks stacked in an ascending staircase progression from navy to ivory on concrete',
    relatedSlugs: ['understanding-the-4-0-gpa-scale', 'grade-boundaries-explained'],
    sections: [
      {
        heading: 'Why One Great Semester Moves Cumulative GPA Slowly',
        paragraphs: [
          'One of the most common frustrations in college is earning a dramatically better term GPA—say a 3.80—and discovering that your cumulative GPA only rose by a tenth of a point. That slow movement is not a calculation error; it is the natural inertia of a credit-weighted average. Every new semester adds fresh credits to a growing denominator that already holds all of your completed coursework.',
          'Understanding this math early prevents both unrealistic promises and unnecessary discouragement. Before planning next semester, make sure you know how your school maps letters to grade points by reading our overview of [understanding the 4.0 GPA scale](#blog/understanding-the-4-0-gpa-scale).',
        ],
        formula: 'New Cumulative GPA = (Prior Quality Points + Term Quality Points) ÷ (Prior Credits + Term Credits)',
      },
      {
        heading: 'Worked Example: 60 Completed Credits vs. 15 Completed Credits',
        paragraphs: [
          'Suppose two students both start with a 3.10 cumulative GPA and both take a full 15-credit term next semester. Student A is a junior who already completed 60 credits (60 × 3.10 = 186.00 quality points). Student B is a second-semester freshman with 15 completed credits (15 × 3.10 = 46.50 quality points). Notice how dramatically the same strong semester affects each student.',
        ],
        table: {
          headers: ['Term GPA (15 Credits)', 'Term Quality Points', 'Student A (60 Prior Credits)', 'Student B (15 Prior Credits)'],
          rows: [
            ['3.50 GPA', '52.50', '(186.00 + 52.50) ÷ 75 = 3.18 (+0.08)', '(46.50 + 52.50) ÷ 30 = 3.30 (+0.20)'],
            ['3.80 GPA', '57.00', '(186.00 + 57.00) ÷ 75 = 3.24 (+0.14)', '(46.50 + 57.00) ÷ 30 = 3.45 (+0.35)'],
            ['4.00 GPA', '60.00', '(186.00 + 60.00) ÷ 75 = 3.28 (+0.18)', '(46.50 + 60.00) ÷ 30 = 3.55 (+0.45)'],
          ],
        },
        bullets: [
          'Student A’s jump is smaller per semester simply because 60 earlier credits anchor the average; raising a cumulative GPA by 0.40 points later in a degree typically requires multiple strong terms in a row.',
          'Student B still has a light denominator, making the first two years of high school or college the highest-leverage window for shaping a transcript.',
        ],
      },
      {
        heading: 'Focus First on High-Credit Courses',
        paragraphs: [
          'Because cumulative GPA multiplies each letter grade by its credit hours, every hour of study is not equal across your schedule. Lifting a 4-credit science course with lab from a B (3.0) to an A− (3.7) adds 4 × 0.7 = 2.80 quality points. Lifting a 1-credit seminar by the exact same grade step adds only 1 × 0.7 = 0.70 quality points—one-quarter as much.',
          'Use the [grades calculator](#calculator) to monitor your percentage in every high-credit course weekly, paying special attention to borderline thresholds explained in [grade boundaries explained](#blog/grade-boundaries-explained). Turning two borderline B+ courses (3.3) into A− courses (3.7) adds 2.40 quality points on a pair of 3-credit classes—often enough to push a term GPA up by 0.16 points on a 15-credit load.',
        ],
      },
      {
        heading: 'Course-Load and Repeat-Policy Cautions',
        paragraphs: [
          'Students eager to raise a GPA fast sometimes try overloading to 18 or 21 credits. That strategy often backfires: dividing limited weekly study hours across too many classes can lower performance across the board, leaving you with a larger denominator of mediocre grades. A balanced, sustainable load where you can reliably earn strong marks usually outperforms an overloaded schedule.',
          'Similarly, retaking a low-grade course does not automatically erase the earlier attempt everywhere. Some universities practice grade replacement (counting only the newer grade toward institutional GPA), while others average both attempts together—and professional or graduate school application services may recalculate transcripts using all attempted credits. Always check your official school registrar policy and speak with an academic advisor before enrolling in a repeat solely to raise your GPA.',
        ],
      },
      {
        heading: 'A Practical Four-Step Action Plan for Next Term',
        paragraphs: [
          'Consistent execution across one full semester beats last-minute cramming every time. Build your next term around a calm, measurable sequence:',
        ],
        bullets: [
          'Calculate your baseline: multiply your current cumulative GPA by completed credits so you know your exact starting quality points and realistic ceiling for the next term.',
          'Select a sustainable schedule that balances demanding high-credit prerequisites with manageable electives rather than stacking every heavy lab simultaneously.',
          'Follow a structured weekly rhythm from day one—our guide on [how to plan your semester grades week by week](#blog/how-to-plan-your-semester-grades) walks through a complete 15-week schedule.',
          'Celebrate trend lines alongside cumulative numbers. Many advisors, scholarship committees, and hiring teams pay close attention to your recent semester GPA and major GPA, not just your overall cumulative figure.',
        ],
      },
      {
        heading: 'Setting Milestones Across Multiple Semesters',
        paragraphs: [
          'If your target GPA sits more than 0.25 points above your current standing with two or more years already completed, plan in semester milestones rather than chasing a single dramatic turnaround. Raising a 3.10 across 60 credits to a 3.30 over the next 30 credits (two 15-credit terms) requires earning an average 3.70 term GPA across both semesters: (186.00 + 30 × 3.70) ÷ 90 = 297.00 ÷ 90 = 3.30. Breaking a multi-term goal into concrete semester targets keeps your workload healthy and progress measurable.',
        ],
      },
    ],
  },
  {
    slug: 'letter-grades-explained',
    title: 'Letter Grades Explained: What A, B, C, D, and F Really Mean',
    excerpt:
      'A clear reference to standard A–F and plus/minus percentage ranges, GPA values, non-graded transcript marks like P/F, I, and W, and why schools set their own scales.',
    category: 'GPA & Scales',
    publishedDate: 'December 9, 2026',
    readTime: '6 min read',
    author: 'Claire Bennett',
    image: '/src/assets/images/blog_letter_grades_1797888200962.jpg',
    imageAlt: 'Five minimalist linen stationery folders arranged in a row from ivory to deep navy beside a silver pen',
    relatedSlugs: ['understanding-the-4-0-gpa-scale', 'grade-boundaries-explained'],
    sections: [
      {
        heading: 'Schools Set Their Own Grading Scales',
        paragraphs: [
          'When students search for what percentage equals an A or a B, they often expect one official national chart. In practice, there is no single universal grading scale across schools, districts, or universities. Each institution—and occasionally individual departments within the same university—sets its own percentage cutoffs, rounding rules, and GPA point values.',
          'Even so, most North American schools cluster around familiar percentage bands and a 4.0 unweighted scale. Treat the tables below as a widely used starting reference, and always verify your course syllabus or official student handbook before relying on a specific cutoff.',
        ],
      },
      {
        heading: 'Complete Reference: A, B, C, D, and F Ranges',
        paragraphs: [
          'The chart below pairs common plus/minus percentage thresholds with typical 4.0 GPA points and their flat A–F equivalents, along with the general academic interpretation each band communicates.',
        ],
        table: {
          headers: ['Letter', 'Common +/− Range', '4.0 GPA', 'Flat A–F Range', 'General Meaning'],
          rows: [
            ['A', '93–100%', '4.00', '90–100% (4.00)', 'Strong mastery of course concepts and standards.'],
            ['A−', '90–92.9%', '3.70', '—', 'High achievement just below full A cutoff.'],
            ['B+', '87–89.9%', '3.30', '—', 'Solid above-average command of material.'],
            ['B', '83–86.9%', '3.00', '80–89.9% (3.00)', 'Good, consistent understanding and execution.'],
            ['B−', '80–82.9%', '2.70', '—', 'Competent work with minor gaps remaining.'],
            ['C+', '77–79.9%', '2.30', '—', 'Satisfactory progress above baseline expectations.'],
            ['C', '73–76.9%', '2.00', '70–79.9% (2.00)', 'Average completion; often minimum for prerequisites.'],
            ['C−', '70–72.9%', '1.70', '—', 'Marginal pass; verify major requirement minimums.'],
            ['D+', '67–69.9%', '1.30', '—', 'Below average; may not satisfy prerequisite rules.'],
            ['D', '63–66.9%', '1.00', '60–69.9% (1.00)', 'Minimal passing credit in many general courses.'],
            ['D−', '60–62.9%', '0.70', '—', 'Lowest passing mark where offered.'],
            ['F', 'Below 60%', '0.00', 'Below 60% (0.00)', 'Not passing; no course credit earned.'],
          ],
        },
      },
      {
        heading: 'Worked Example: Plus/Minus vs. Flat Scale GPA',
        paragraphs: [
          'Whether a school uses plus/minus grading can shift your term GPA up or down depending on where your percentages land inside each decade. To explore the GPA conversion math in more detail, see [understanding the 4.0 GPA scale](#blog/understanding-the-4-0-gpa-scale). Compare two realistic four-course semesters (each course worth 3 credits):',
        ],
        bullets: [
          'Student 1 earns 90% in all four courses. On a flat A–F scale (90%+ = 4.0), their GPA is 4.00. On a plus/minus scale (90% = A− = 3.7), their GPA is 3.70—a difference of −0.30 points.',
          'Student 2 earns 94%, 88%, 88%, and 88%. On a flat scale (one A and three B’s), their GPA is (4.0 + 3.0 + 3.0 + 3.0) ÷ 4 = 3.25. On a plus/minus scale (one A and three B+’s), their GPA is (4.0 + 3.3 + 3.3 + 3.3) ÷ 4 = 13.9 ÷ 4 = 3.475 (rounds to 3.48)—a gain of +0.23 points.',
          'You can toggle directly between + / − Scale and A–F Flat inside our [grades calculator](#calculator) to see how your current percentage maps under both conventions.',
        ],
      },
      {
        heading: 'Transcript Marks Beyond A–F: P/F, I, W, and AU',
        paragraphs: [
          'Not every row on an academic transcript carries a traditional letter grade or enters your GPA calculation. While exact definitions vary by institution, these common administrative marks serve distinct purposes:',
        ],
        bullets: [
          'Pass / Fail (P/F) or Satisfactory / Unsatisfactory (S/U): awards credit for meeting a minimum passing threshold without factoring into GPA. Schools often limit how many required major courses may be taken this way.',
          'Incomplete (I): a temporary placeholder granted when documented circumstances prevent a student from completing final coursework on time. It typically converts to an F if remaining work is not finished by a set deadline.',
          'Withdrawal (W): indicates a course was dropped officially after the add/drop window. A W generally carries zero GPA penalty and earns no credit, though repeated withdrawals can affect financial aid or degree timelines.',
          'Audit (AU): records attendance or participation in a course without graded exams, credit hours, or GPA impact.',
        ],
      },
      {
        heading: 'International Grading Variation Caution',
        paragraphs: [
          'Direct percentage comparisons across countries can be very misleading. For instance, many universities in the United Kingdom classify a 70% average as First-Class Honours—a top academic distinction—whereas 70% on a typical US scale sits near a C− or C. Likewise, grading systems in Canada, Australia, Germany, and European Credit Transfer System (ECTS) institutions follow distinct distributions and letter meanings. Never convert foreign percentages linearly onto a US 4.0 scale; use your institution’s official credential evaluation table or registrar guidance instead.',
          'If you sit right near a cutoff between two letters on your own scale, our article on [grade boundaries explained](#blog/grade-boundaries-explained) outlines how rounding rules apply, and [how to raise your GPA](#blog/how-to-raise-your-gpa) shows how each letter step influences your cumulative standing.',
          'When applying for scholarships, graduate programs, or internships across school boundaries, always share both the official letter grade and your institution’s transcript key (usually printed on the back page or PDF legend). Including that key lets reviewers read a 3.70 A−, a 91% flat A, or an honours classification accurately without guessing your local cutoff rules.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-recover-from-a-bad-test-score',
    title: 'How to Recover From a Bad Test Score',
    excerpt:
      'Replace panic with math. Learn how to measure a low exam’s true impact by category weight, calculate what remains, diagnose errors, and run a two-week recovery plan.',
    category: 'Exam Planning',
    publishedDate: 'December 5, 2026',
    readTime: '6 min read',
    author: 'David Okafor',
    image: '/src/assets/images/blog_test_recovery_1797888202193.jpg',
    imageAlt: 'Quiet sunlit university desk with open grid notebook, wooden pencil, glass of water, and soft leaf shadows',
    relatedSlugs: ['extra-credit-and-dropped-scores-explained', 'calculate-score-needed-on-final-exam'],
    sections: [
      {
        heading: 'Step One: Measure the Real Course Impact, Not the Shock',
        paragraphs: [
          'Seeing a 62% on an exam hurts, especially when you are used to higher scores. The fastest way to regain perspective is to calculate how many actual overall course percentage points that test cost you—because a single midterm rarely carries as much power as it feels in the moment.',
          'Suppose your syllabus uses 20% Homework, 15% Quizzes, 15% Midterm 1, 20% Midterm 2, and 30% Final Exam. Assume your Homework sits at 92% and Quizzes sit at 88%. Scoring 62% on Midterm 1 instead of 90% reduces your overall course grade by (90 − 62) × 0.15 = 28 × 0.15 = 4.20 percentage points—painful, certainly, yet far from ruining your semester.',
        ],
        formula: 'Course Points Lost = (Expected Score − Actual Score) × Exam Weight',
      },
      {
        heading: 'Worked Example: What Remains to Finish Strong',
        paragraphs: [
          'Using those exact numbers, half of the course (50% weight) is graded so far: Homework contributes 92 × 0.20 = 18.40 points, Quizzes contribute 88 × 0.15 = 13.20 points, and Midterm 1 contributes 62 × 0.15 = 9.30 points. Together, that totals 40.90 weighted points out of 50, or an 81.80% running grade (B−).',
          'Because 50% of the syllabus still lies ahead across Midterm 2 (20%) and the Final Exam (30%), several solid finishes remain open. Plug your own numbers into the [gradebook calculator](#calculator) or check single-exam scenarios with our [final exam calculator](#final-exam) to see your exact targets.',
        ],
        table: {
          headers: ['Final Course Goal', 'Weighted Points Needed', 'Remaining Weight', 'Required Avg (Midterm 2 + Final)'],
          rows: [
            ['80.0% (B−)', '80.00 − 40.90 = 39.10', '50%', '39.10 ÷ 0.50 = 78.20%'],
            ['83.0% (B)', '83.00 − 40.90 = 42.10', '50%', '42.10 ÷ 0.50 = 84.20%'],
            ['85.0% (B)', '85.00 − 40.90 = 44.10', '50%', '44.10 ÷ 0.50 = 88.20%'],
            ['90.0% (A−)', '90.00 − 40.90 = 49.10', '50%', '49.10 ÷ 0.50 = 98.20%'],
          ],
        },
        bullets: [
          'Before assuming worst-case math, check your syllabus for dropped-score, test-correction, or replacement policies—our guide on [extra credit and dropped scores](#blog/extra-credit-and-dropped-scores-explained) shows how those change the calculation.',
          'Remember that this example keeps Homework at 92% and Quizzes at 88%; raising either smaller category lifts your margin even further.',
        ],
      },
      {
        heading: 'Perform an Honest Error Analysis Before Studying More',
        paragraphs: [
          'Studying harder with the same habits that produced a 62% usually creates burnout rather than better scores. Instead, spend 30 focused minutes sorting every missed question into one of four buckets so you diagnose the true root cause:',
        ],
        bullets: [
          'Concept gap: you did not understand the underlying idea well enough to apply it in a new phrasing.',
          'Execution or careless error: you understood the concept but rushed algebra, misread a negative sign, or skipped a prompt constraint.',
          'Time pressure: you left questions blank or rushed the final section because earlier items took too long.',
          'Study mismatch: you re-read notes passively instead of practicing timed, closed-book retrieval questions.',
        ],
      },
      {
        heading: 'Use Office Hours Effectively',
        paragraphs: [
          'Bringing an error-sorted exam directly to office hours transforms the conversation. Rather than asking "what can I do to raise my grade?", ask focused questions about the two concepts that caused the largest point loss. Most instructors appreciate students who arrive prepared with specific attempted steps and are much more willing to share effective review strategies or sample practice sets.',
        ],
      },
      {
        heading: 'A Structured Two-Week Recovery Plan',
        paragraphs: [
          'Use the two weeks immediately after a disappointing exam to reset fundamentals while the missed material is still fresh and relevant for cumulative finals.',
        ],
        table: {
          headers: ['Window', 'Action Step', 'Goal'],
          rows: [
            ['Days 1–2', 'Recalculate course impact and classify every missed exam point.', 'Replace worry with clear remaining targets.'],
            ['Days 3–4', 'Rework every missed problem from scratch without looking at solutions.', 'Close immediate concept gaps before new units build on them.'],
            ['Days 5–6', 'Attend office hours or tutoring with 2–3 prepared questions.', 'Confirm your corrected reasoning with an expert.'],
            ['Days 7–10', 'Shift daily practice to closed-book problems instead of passive re-reading.', 'Build real exam retrieval speed and accuracy.'],
            ['Days 11–14', 'Complete one timed mini-quiz covering both old errors and current unit work.', 'Verify recovery habits stick before the next major test.'],
          ],
        },
        formula: 'Recovery Rule: Fix old weak concepts first, then stay ahead of new units.',
      },
      {
        heading: 'Keep Your Whole Semester in Balance',
        paragraphs: [
          'A single rough test should sharpen your routine, not consume the hours needed for your other classes. Update your overall tracker using [how to plan your semester grades week by week](#blog/how-to-plan-your-semester-grades), and review [how to calculate the score you need on your final exam](#blog/calculate-score-needed-on-final-exam) as soon as Midterm 2 scores arrive. Most students who catch a dip early and adjust their practice method finish far stronger than their lowest exam score suggested.',
          'If you find after running the numbers that your original reach grade now requires an unrealistic score above 97% on remaining exams, recalibrate without guilt. Shift energy toward locking in the highest achievable letter grade in that class while protecting A-level progress across the rest of your schedule—steady term-wide execution always outperforms burning out over one course.',
        ],
      },
    ],
  },
  {
    slug: 'extra-credit-and-dropped-scores-explained',
    title: 'Extra Credit and Dropped Scores: How They Change Your Grade',
    excerpt:
      'Not all bonus points are equal. Compare added points, category boosts, replacement credit, and dropped-lowest-score math with clear worked examples.',
    category: 'Grading Math',
    publishedDate: 'December 2, 2026',
    readTime: '6 min read',
    author: 'Martin Kowalski',
    image: '/src/assets/images/blog_extra_credit_1797888202245.jpg',
    imageAlt: 'Overhead photograph of six cream index cards on a slate desk mat with one card set cleanly aside beside a navy pen',
    relatedSlugs: ['how-weighted-grades-actually-work', 'building-a-fair-transparent-gradebook'],
    sections: [
      {
        heading: 'Why "Extra Credit" Means Different Things in Different Courses',
        paragraphs: [
          'Students frequently hear that an optional assignment offers "10 points of extra credit" and assume their overall course grade will jump noticeably. Yet in a weighted gradebook, those 10 points might lift a final average by 3%, by 1%, or by less than a quarter of a percent depending on where the points land. Understanding the exact mechanism tells you whether an optional task is genuinely worth your time.',
          'For background on how categories interact with raw points, revisit [how weighted grades actually work](#blog/how-weighted-grades-actually-work) before comparing bonus options.',
        ],
      },
      {
        heading: 'Comparing Three Common Extra-Credit Models',
        paragraphs: [
          'Nearly all classroom bonus policies fall into one of three mathematical structures. Notice how dramatically the same apparent bonus shifts your final course percentage across each model.',
        ],
        table: {
          headers: ['Model', 'Example Bonus', 'How Math Works', 'Effect on Overall Course'],
          rows: [
            ['Direct course bonus', '+2% to final grade', 'Added straight onto the overall percentage after weighting.', '+2.00 percentage points'],
            ['Category point boost', '+10 pts in 200-pt Homework (20% weight)', '10 ÷ 200 = +5.0% inside Homework; 5.0 × 0.20 = +1.00%.', '+1.00 percentage point'],
            ['Zero replacement', 'Replace missed 0/20 quiz in 100-pt Quizzes (15% weight)', '20 ÷ 100 = +20.0% inside Quizzes; 20.0 × 0.15 = +3.00%.', '+3.00 percentage points'],
          ],
        },
        bullets: [
          'Direct course bonuses are always the most transparent—and usually the strongest—because they bypass category dilution.',
          'Category point boosts depend heavily on the category denominator. Ten bonus points inside a 1,000-point homework category weighted 10% add only (10 ÷ 1,000) × 10 = +0.10 course points.',
          'Replacement credit helps most when it overwrites a very low score or zero inside a meaningful category.',
        ],
      },
      {
        heading: 'Worked Example: Dropped Lowest Score Math',
        paragraphs: [
          'Many instructors drop the lowest quiz or homework score to protect students against one unavoidable bad week. Consider five equal 20-point quizzes (100 points total) inside a category weighted at 15% of the course. Suppose a student earns 19, 18, 17, 16, and 10.',
        ],
        bullets: [
          'Before dropping: (19 + 18 + 17 + 16 + 10) ÷ 100 = 80 ÷ 100 = 80.00%. Weighted course contribution = 80.00 × 0.15 = 12.00 points.',
          'After dropping the lowest (10/20): (19 + 18 + 17 + 16) ÷ 80 = 70 ÷ 80 = 87.50%. Weighted course contribution = 87.50 × 0.15 = 13.125 (13.13) points.',
          'Total gain from dropping the 10/20 quiz: +1.13 percentage points on the final course grade.',
          'Compare a consistent student scoring 19, 18, 18, 17, and 16 (88 ÷ 100 = 88.00%). Dropping the 16/20 leaves 72 ÷ 80 = 90.00%, lifting the overall course grade by only 2.00 × 0.15 = +0.30 points. Drops reward recovery from one outlier far more than they inflate steady records.',
        ],
      },
      {
        heading: 'The Hidden Trap in Mixed-Point Categories',
        paragraphs: [
          'When every assignment in a category has the same point value, dropping the lowest score is completely straightforward. When point values differ, dropping the lowest percentage does not always match dropping the assignment that hurts most. Consider three quizzes: Quiz A is 10/20 (50%), Quiz B is 45/60 (75%), and Quiz C is 20/20 (100%). Keeping all three gives 75 ÷ 100 = 75.00%. Dropping Quiz A leaves 65 ÷ 80 = 81.25% (+6.25 points in the category), whereas dropping Quiz B leaves 30 ÷ 40 = 75.00% (+0.00 points). You can simulate both outcomes quickly by toggling entries inside our [gradebook calculator](#calculator).',
        ],
        formula: 'Category Average After Drop = (Earned Total − Dropped Earned) ÷ (Possible Total − Dropped Possible)',
      },
      {
        heading: 'Policy Questions to Confirm With Your Syllabus',
        paragraphs: [
          'Whether you are a student planning recovery after a tough week (see [how to recover from a bad test score](#blog/how-to-recover-from-a-bad-test-score)) or an educator designing fair grading rules (see [how teachers can build a fair, transparent classroom gradebook](#blog/building-a-fair-transparent-gradebook)), confirming five concrete details avoids confusion at the end of the term:',
        ],
        bullets: [
          'Can extra credit push a category average above 100%, or is each category capped at 100%?',
          'Are extra-credit points added before category weighting or directly to the final course percentage?',
          'Does the dropped-score rule apply to missing zeroes, or only to completed assignments submitted on time?',
          'Inside a mixed-point category, does the gradebook drop the lowest percentage or the score that maximizes your weighted average?',
          'Does a score drop apply automatically after every quiz, or only once all semester assessments are recorded?',
        ],
      },
      {
        heading: 'Deciding Whether an Optional Bonus Task Is Worth Your Time',
        paragraphs: [
          'Before spending three evenings on an optional extra-credit essay or problem set, run a quick return-on-time comparison. First calculate how many overall course percentage points the bonus can actually add. Then compare that gain against spending the same three hours studying for an upcoming weighted exam or revising a major paper. If the bonus adds only 0.25 course points while reviewing weak midterm chapters could lift a 25% final exam by six points (+1.50 course points), focusing on the regular exam produces six times the impact.',
        ],
      },
    ],
  },
];
