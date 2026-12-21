import { useState } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/blogPosts';

interface BlogViewProps {
  selectedSlug: string | null;
  onSelectPost: (slug: string | null) => void;
  onGoToCalculator: () => void;
}

function ArticleImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400 ${className ?? ''}`}
        aria-label={alt}
      >
        <BookOpen className="h-8 w-8" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function BlogView({ selectedSlug, onSelectPost, onGoToCalculator }: BlogViewProps) {
  const activePost: BlogPost | undefined = selectedSlug
    ? BLOG_POSTS.find((p) => p.slug === selectedSlug)
    : undefined;

  if (activePost) {
    const related = BLOG_POSTS.filter((p) => p.slug !== activePost.slug).slice(0, 2);

    return (
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 animate-fade-rise">
        <button
          type="button"
          onClick={() => onSelectPost(null)}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all guides
        </button>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{activePost.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activePost.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{activePost.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            {activePost.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            {activePost.excerpt}
          </p>

          <p className="mt-5 text-sm text-slate-500">By {activePost.author}</p>
        </header>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 aspect-[4/3]">
          <ArticleImage
            src={activePost.image}
            alt={activePost.imageAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-12 space-y-10">
          {activePost.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900">
                {section.heading}
              </h2>

              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {section.formula && (
                <div className="mt-5 rounded-xl border border-slate-200 bg-[#F2F5F9] px-5 py-4 font-mono text-sm text-slate-900 overflow-x-auto">
                  {section.formula}
                </div>
              )}

              {section.bullets && (
                <ul className="mt-5 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-slate-700">
                  {section.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                        {section.table.headers.map((header) => (
                          <th key={header} className="px-4 py-3">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {section.table.rows.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className={`px-4 py-3 ${
                                cellIndex === 0
                                  ? 'font-medium text-slate-900'
                                  : 'font-mono text-xs text-slate-700 sm:text-sm'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Contextual CTA back to calculator */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Try the numbers with your own syllabus
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Plug your assignments or exam weights into our free calculator.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToCalculator}
            className="min-h-[42px] rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Calculator
          </button>
        </div>

        {/* Related Guides */}
        <section className="mt-16 border-t border-slate-200 pt-12">
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            More grading guides
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((post) => (
              <button
                key={post.slug}
                type="button"
                onClick={() => onSelectPost(post.slug)}
                className="group text-left rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 cursor-pointer"
              >
                <p className="text-xs text-slate-500">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
                  {post.title}
                </h3>
              </button>
            ))}
          </div>
        </section>
      </article>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 animate-fade-rise">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Grading guides &amp; articles
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Practical, math-backed articles on weighted gradebooks, final exam planning, 4.0 GPA conversions, and fair classroom assessment.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="group flex flex-col">
            <button
              type="button"
              onClick={() => onSelectPost(post.slug)}
              className="flex h-full flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-2xl"
            >
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 aspect-[4/3]">
                <ArticleImage
                  src={post.image}
                  alt={post.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="mt-2 font-display text-2xl font-semibold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#1D4ED8]">
                {post.title}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {post.excerpt}
              </p>

              <span className="mt-4 text-sm font-medium text-[#1D4ED8] underline-offset-4 group-hover:underline">
                Read article
              </span>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
