import type { PageRoute } from '../data/seoContent';

interface FooterProps {
  onNavigate: (route: PageRoute, hashAnchor?: string) => void;
  onOpenCookiePreferences: () => void;
}

export function Footer({ onNavigate, onOpenCookiePreferences }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-slate-200 bg-white no-print">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-xl font-semibold tracking-tight text-slate-900"
            >
              GradeLedger
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
              A free, privacy-first grades calculator and gradebook calculator built for students and educators. All calculations run directly in your browser.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Tools</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  href="/#calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'calculator');
                  }}
                  className="hover:text-slate-900 transition-colors"
                >
                  Gradebook Calculator
                </a>
              </li>
              <li>
                <a
                  href="/#final-exam"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'final-exam');
                  }}
                  className="hover:text-slate-900 transition-colors"
                >
                  Final Exam Calculator
                </a>
              </li>
              <li>
                <a
                  href="/#letter-grade-chart"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'letter-grade-chart');
                  }}
                  className="hover:text-slate-900 transition-colors"
                >
                  Letter Grade &amp; 4.0 GPA Chart
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'faq');
                  }}
                  className="hover:text-slate-900 transition-colors"
                >
                  Grading FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Resources</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog');
                  }}
                  className="hover:text-slate-900 transition-colors"
                >
                  Academic Blog
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="hover:text-slate-900 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-slate-900 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Legal &amp; Privacy</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy');
                  }}
                  className="hover:text-slate-900 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookiePreferences}
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} GradeLedger. All rights reserved.</p>
          <p>Client-side calculations only. No account required.</p>
        </div>
      </div>
    </footer>
  );
}
