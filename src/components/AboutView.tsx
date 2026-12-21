import type { PageRoute } from '../data/seoContent';

interface AboutViewProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 animate-fade-rise">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
        About GradeLedger
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        GradeLedger is a free, browser-based grades calculator and gradebook calculator built to give students and teachers clear, verifiable numbers without sign-ups or clutter.
      </p>

      <div className="mt-12 space-y-10 border-t border-slate-200 pt-10">
        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Why we built it
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Checking your standing in a course should not require spreadsheets, confusing LMS menus, or handing over an email address. Whether you are a student verifying what score you need on a final exam or a teacher double-checking weighted syllabus totals, every calculation here updates immediately and shows its exact math.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            How we approach accuracy
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Our calculator supports both Total Points and Weighted Categories models, plus standard 4.0 GPA scales with and without plus/minus modifiers. When categories have no graded assignments yet mid-semester, we scale running averages strictly across active graded weights so you never see an artificially deflated score.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Private by design
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Every assignment name, score, and weight stays strictly inside your own web browser using local storage. There is no user account, no cloud database storing student grades, and no server processing your academic records. Read our{' '}
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1E40AF]"
            >
              Privacy Policy
            </a>{' '}
            for full details on cookies and storage.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Educational resources
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Beyond the calculator itself, we publish practical articles on grading formulas, final exam preparation, and transparent classroom assessment. Visit our{' '}
            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
              className="font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1E40AF]"
            >
              Blog
            </a>{' '}
            to browse all guides, or{' '}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1E40AF]"
            >
              contact us
            </a>{' '}
            with feedback.
          </p>
        </section>
      </div>
    </div>
  );
}
