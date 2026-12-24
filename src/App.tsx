/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner, type CookieConsentValue } from './components/CookieBanner';
import { GradeCalculator } from './components/GradeCalculator';
import { FinalExamCalculator } from './components/FinalExamCalculator';
import { SeoSections } from './components/SeoSections';
import { BlogView } from './components/BlogView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { PrivacyView } from './components/PrivacyView';
import {
  type Assignment,
  type CalcMode,
  type Category,
  type GradeScaleType,
  calculateGrades,
  createBlankGradebook,
  createSampleGradebook,
} from './lib/gradeMath';
import { ROUTE_META, type PageRoute } from './data/seoContent';
import { BLOG_POSTS } from './data/blogPosts';

const GRADEBOOK_STORAGE_KEY = 'gradeledger_state_v1';
const COOKIE_CONSENT_KEY = 'gradeledger_cookie_consent';

interface PersistedState {
  courseName: string;
  mode: CalcMode;
  scaleType: GradeScaleType;
  categories: Category[];
  assignments: Assignment[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(GRADEBOOK_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.assignments) && Array.isArray(parsed.categories) && parsed.categories.length > 0) {
        return {
          courseName: typeof parsed.courseName === 'string' ? parsed.courseName : '',
          mode: parsed.mode === 'points' ? 'points' : 'weighted',
          scaleType: parsed.scaleType === 'standard' ? 'standard' : 'plusminus',
          categories: parsed.categories,
          assignments: parsed.assignments,
        };
      }
    }
  } catch {
    // Ignore storage read errors in restricted browsing contexts
  }

  const sample = createSampleGradebook();
  return {
    courseName: sample.courseName,
    mode: 'weighted',
    scaleType: 'plusminus',
    categories: sample.categories,
    assignments: sample.assignments,
  };
}

function loadCookieConsent(): CookieConsentValue {
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (value === 'accepted' || value === 'declined') {
      return value;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

function parseHash(): { route: PageRoute; blogSlug: string | null } {
  const hash = window.location.pathname.replace(/^\//, '').replace(/\/$/, '') || window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('blog/')) {
    const slug = hash.slice('blog/'.length);
    if (BLOG_POSTS.some((p) => p.slug === slug)) {
      return { route: 'blog', blogSlug: slug };
    }
    return { route: 'blog', blogSlug: null };
  }
  if (hash === 'blog') return { route: 'blog', blogSlug: null };
  if (hash === 'about') return { route: 'about', blogSlug: null };
  if (hash === 'contact') return { route: 'contact', blogSlug: null };
  if (hash === 'privacy') return { route: 'privacy', blogSlug: null };
  return { route: 'home', blogSlug: null };
}

function updateDocumentMeta(title: string, description: string) {
  document.title = title;
  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description); const canonicalUrl = window.location.origin + window.location.pathname; let canonical = document.querySelector('link[rel="canonical"]'); if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); } canonical.setAttribute('href', canonicalUrl); setMeta('meta[property="og:url"]', canonicalUrl);
}

let nextId = 100;
function makeId(prefix: string): string {
  nextId += 1;
  return `${prefix}-${Date.now()}-${nextId}`;
}

export default function App() {
  const [routeState, setRouteState] = useState<{ route: PageRoute; blogSlug: string | null }>(() =>
    parseHash()
  );

  const [initial] = useState<PersistedState>(() => loadInitialState());
  const [courseName, setCourseName] = useState<string>(initial.courseName);
  const [mode, setMode] = useState<CalcMode>(initial.mode);
  const [scaleType, setScaleType] = useState<GradeScaleType>(initial.scaleType);
  const [categories, setCategories] = useState<Category[]>(initial.categories);
  const [assignments, setAssignments] = useState<Assignment[]>(initial.assignments);

  const [cookieConsent, setCookieConsent] = useState<CookieConsentValue>(() => loadCookieConsent());
  const [bannerForcedOpen, setBannerForcedOpen] = useState(false);

  // Sync URL hash changes (browser Back / Forward)
  useEffect(() => {
    const handleHashChange = () => {
      setRouteState(parseHash());
    };
    if (/^#\/?(blog(\/.*)?|about|contact|privacy|home)$/.test(window.location.hash)) { const p = window.location.hash.replace(/^#\/?/, ''); window.history.replaceState(null, '', p === 'home' ? '/' : '/' + p); } window.addEventListener('popstate', handleHashChange); window.addEventListener('hashchange', handleHashChange); const handleClick = (event: MouseEvent) => { const link = (event.target as HTMLElement).closest('a'); const href = link?.getAttribute('href'); if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !href || !/^\/(blog(\/.*)?|about|contact|privacy)?$/.test(href)) return; event.preventDefault(); if (window.location.pathname !== href) window.history.pushState(null, '', href); setRouteState(parseHash()); window.scrollTo({ top: 0, behavior: 'smooth' }); }; document.addEventListener('click', handleClick);
    return () => { window.removeEventListener('hashchange', handleHashChange); window.removeEventListener('popstate', handleHashChange); document.removeEventListener('click', handleClick); };
  }, []);

  // Sync dynamic document title & meta description for SEO
  useEffect(() => {
    if (routeState.route === 'blog' && routeState.blogSlug) {
      const post = BLOG_POSTS.find((p) => p.slug === routeState.blogSlug);
      if (post) {
        updateDocumentMeta(`${post.title} | GradeLedger`, post.excerpt);
        return;
      }
    }
    const meta = ROUTE_META[routeState.route];
    updateDocumentMeta(meta.title, meta.description);
  }, [routeState]);

  // Persist gradebook state locally
  useEffect(() => {
    try {
      const payload: PersistedState = {
        courseName,
        mode,
        scaleType,
        categories,
        assignments,
      };
      window.localStorage.setItem(GRADEBOOK_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota / privacy mode errors
    }
  }, [courseName, mode, scaleType, categories, assignments]);

  const summary = useMemo(
    () => calculateGrades(assignments, categories, mode, scaleType),
    [assignments, categories, mode, scaleType]
  );

  const navigate = (route: PageRoute, hashAnchor?: string) => {
    setRouteState({ route, blogSlug: null });
    const nextHash = route === 'home' && hashAnchor ? `/#${hashAnchor}` : route === 'home' ? '/' : `/${route}`;
    if (window.location.pathname + window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (route === 'home' && hashAnchor) {
      window.setTimeout(() => {
        const target = document.getElementById(hashAnchor);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const selectBlogPost = (slug: string | null) => {
    setRouteState({ route: 'blog', blogSlug: slug });
    const nextHash = slug ? `/blog/${slug}` : '/blog';
    if (window.location.pathname + window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadSample = () => {
    const sample = createSampleGradebook();
    setCourseName(sample.courseName);
    setMode('weighted');
    setCategories(sample.categories);
    setAssignments(sample.assignments);
    if (routeState.route !== 'home') {
      navigate('home', 'calculator');
    } else {
      const el = document.getElementById('calculator');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearAll = () => {
    const blank = createBlankGradebook();
    setCourseName(blank.courseName);
    setCategories(blank.categories);
    setAssignments(blank.assignments);
  };

  const handleUpdateAssignment = (
    id: string,
    field: keyof Omit<Assignment, 'id'>,
    value: string
  ) => {
    setAssignments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleAddAssignment = () => {
    const fallbackCategoryId = categories[0]?.id ?? '';
    setAssignments((prev) => [
      ...prev,
      {
        id: makeId('a'),
        name: '',
        categoryId: fallbackCategoryId,
        earned: '',
        possible: '100',
      },
    ]);
  };

  const handleRemoveAssignment = (id: string) => {
    setAssignments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateCategory = (
    id: string,
    field: keyof Omit<Category, 'id'>,
    value: string
  ) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, [field]: value } : cat))
    );
  };

  const handleAddCategory = () => {
    setCategories((prev) => [
      ...prev,
      { id: makeId('cat'), name: 'New Category', weight: '0' },
    ]);
  };

  const handleRemoveCategory = (id: string) => {
    if (categories.length <= 1) return;
    const remaining = categories.filter((c) => c.id !== id);
    setCategories(remaining);
    const fallbackId = remaining[0]?.id ?? '';
    setAssignments((prev) =>
      prev.map((a) => (a.categoryId === id ? { ...a, categoryId: fallbackId } : a))
    );
  };

  const handleCookieChoice = (choice: 'accepted' | 'declined') => {
    setCookieConsent(choice);
    setBannerForcedOpen(false);
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors
    }
  };

  const showCookieBanner = cookieConsent === null || bannerForcedOpen;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFBFD] text-slate-900">
      <Header
        currentRoute={routeState.route}
        onNavigate={navigate}
        onLoadSample={handleLoadSample}
      />

      <main className={`flex-1 ${showCookieBanner ? 'pb-24 sm:pb-16' : ''}`}>
        {routeState.route === 'home' && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Hero Section — Extreme negative space, huge headline, single primary CTA */}
            <section className="pb-12 pt-14 text-center sm:pb-16 sm:pt-20 lg:pt-24 no-print">
              <div className="mx-auto max-w-3xl">
                <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                  Calculate your grade and final exam score with clarity
                </h1>
                <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  A free grades calculator and gradebook calculator for students and teachers. Track weighted assignments, letter grades, and 4.0 GPA live in your browser.
                </p>
                <div className="mt-8 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('final-exam');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="min-h-[46px] rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    Check Final Exam Score
                  </button>
                </div>
              </div>
            </section>

            {/* Hero Interactive Tool */}
            <GradeCalculator
              courseName={courseName}
              onCourseNameChange={setCourseName}
              mode={mode}
              onModeChange={setMode}
              scaleType={scaleType}
              onScaleTypeChange={setScaleType}
              categories={categories}
              assignments={assignments}
              summary={summary}
              onUpdateAssignment={handleUpdateAssignment}
              onAddAssignment={handleAddAssignment}
              onRemoveAssignment={handleRemoveAssignment}
              onUpdateCategory={handleUpdateCategory}
              onAddCategory={handleAddCategory}
              onRemoveCategory={handleRemoveCategory}
              onLoadSample={handleLoadSample}
              onClearAll={handleClearAll}
            />

            {/* What Do I Need on the Final Calculator */}
            <FinalExamCalculator
              currentGradeFromBook={summary.overallPercent}
              scaleType={scaleType}
            />

            {/* SEO Guides, Letter Grade Chart & FAQ */}
            <SeoSections />
          </div>
        )}

        {routeState.route === 'blog' && (
          <BlogView
            selectedSlug={routeState.blogSlug}
            onSelectPost={selectBlogPost}
            onGoToCalculator={() => navigate('home', 'calculator')}
            onGoToFinalExam={() => navigate('home', 'final-exam')}
          />
        )}

        {routeState.route === 'about' && <AboutView onNavigate={navigate} />}

        {routeState.route === 'contact' && <ContactView />}

        {routeState.route === 'privacy' && (
          <PrivacyView onOpenCookiePreferences={() => setBannerForcedOpen(true)} />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenCookiePreferences={() => setBannerForcedOpen(true)}
      />

      <CookieBanner
        visible={showCookieBanner}
        onAccept={() => handleCookieChoice('accepted')}
        onDecline={() => handleCookieChoice('declined')}
        onNavigate={(route) => navigate(route)}
      />
    </div>
  );
}
