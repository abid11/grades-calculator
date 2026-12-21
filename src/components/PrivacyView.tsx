interface PrivacyViewProps {
  onOpenCookiePreferences: () => void;
}

export function PrivacyView({ onOpenCookiePreferences }: PrivacyViewProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 animate-fade-rise">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: December 21, 2026</p>

      <p className="mt-6 text-base leading-relaxed text-slate-600">
        Your privacy matters to us. This Privacy Policy explains how GradeLedger handles information when you visit and use our free online grades calculator and gradebook calculator.
      </p>

      <div className="mt-10 space-y-10 border-t border-slate-200 pt-10 text-base leading-relaxed text-slate-700">
        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            1. Client-side gradebook storage
          </h2>
          <p className="mt-3">
            GradeLedger performs all grade, GPA, and final exam calculations directly inside your web browser. We do not require account registration and do not send your assignment names, scores, or category weights to our servers. To save you from re-entering your work, your gradebook state and cookie consent preference are stored locally on your device using browser <span className="font-mono text-sm">localStorage</span>. You may clear this data at any time using the calculator’s Clear button or your browser settings.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            2. Cookies and similar technologies
          </h2>
          <p className="mt-3">
            Cookies are small text files stored by your browser when you visit websites. GradeLedger may use cookies or local browser storage to remember your preferences (such as your Accept or Decline cookie consent choice) and, where applicable on a live deployment, to measure aggregate site traffic and support advertising services.
          </p>
          <p className="mt-3">
            You can revisit or change your cookie selection on this site at any time using the button below.
          </p>
          <button
            type="button"
            onClick={onOpenCookiePreferences}
            className="mt-4 min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
          >
            Update Cookie Preferences
          </button>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            3. Third-party advertising and Google AdSense
          </h2>
          <p className="mt-3">
            When advertising is enabled on a published website, third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites on the internet.
          </p>
          <p className="mt-3">
            Google’s use of advertising cookies enables it and its partners to serve ads to visitors based on their visit to this site and/or other sites on the internet. (This is commonly referred to as interest-based or personalized advertising, including Google’s advertising cookies.)
          </p>
          <p className="mt-3 text-sm text-slate-600">
            Note: This current application does not load live advertising scripts, tracking pixels, or an active Google AdSense publisher account. This disclosure is included so visitors clearly understand how third-party cookies function if advertising is later activated.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            4. How to opt out of personalized cookies
          </h2>
          <p className="mt-3">
            Users may opt out of personalized advertising through any of the following official channels:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              Visit{' '}
              <span className="font-medium text-slate-900">Google Ads Settings</span>{' '}
              (<span className="font-mono text-sm">adssettings.google.com</span>) to review and turn off ad personalization.
            </li>
            <li>
              Visit{' '}
              <span className="font-medium text-slate-900">aboutads.info</span>{' '}
              (Digital Advertising Alliance) or{' '}
              <span className="font-medium text-slate-900">youronlinechoices.eu</span>{' '}
              (for visitors in the European Economic Area) to opt out of some third-party vendors’ uses of cookies for personalized advertising.
            </li>
            <li>
              Configure your web browser settings to refuse all cookies or notify you whenever a cookie is sent. Disabling local storage may prevent your gradebook from persisting between page refreshes.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            5. Contact form data
          </h2>
          <p className="mt-3">
            The contact form on GradeLedger runs purely client-side and does not transmit or store submitted messages on a remote server.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            6. Children’s privacy
          </h2>
          <p className="mt-3">
            Because GradeLedger collects no personal accounts or server-side student records, students may use the calculator without submitting personally identifiable information. Parents and educators with privacy questions may reach out via the contact details below.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            7. Changes and contact information
          </h2>
          <p className="mt-3">
            We may update this Privacy Policy periodically as features evolve. Revisions will appear on this page with an updated effective date. For questions regarding this policy, contact{' '}
            <span className="font-mono text-sm text-slate-900">contact@gradeledger.example</span>{' '}
            (placeholder email address).
          </p>
        </section>
      </div>
    </div>
  );
}
