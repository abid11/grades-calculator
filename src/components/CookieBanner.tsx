import type { PageRoute } from '../data/seoContent';

export type CookieConsentValue = 'accepted' | 'declined' | null;

interface CookieBannerProps {
  visible: boolean;
  onAccept: () => void;
  onDecline: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function CookieBanner({ visible, onAccept, onDecline, onNavigate }: CookieBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/98 px-4 py-3 shadow-[0_-4px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:px-6 animate-banner-in no-print"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
          We use local storage to remember your gradebook and optional cookies to support site analytics and future advertising disclosures. Read our{' '}
          <a
            href="#privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('privacy');
            }}
            className="font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1E40AF]"
          >
            Privacy Policy
          </a>
          .
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDecline}
            className="min-h-[36px] rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] sm:text-sm"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="min-h-[36px] rounded-lg bg-[#1D4ED8] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] sm:text-sm"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
