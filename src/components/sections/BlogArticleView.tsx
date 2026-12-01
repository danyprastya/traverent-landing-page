'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { BlogPostItem } from '@/types';
import { useLocale } from '@/context/LocaleContext';
import { useRevealObserver } from '@/hooks/useRevealObserver';
import { buildWhatsAppBookingUrl } from '@/lib/whatsapp';
import { BlogSection } from '@/components/sections/BlogSection';

export interface BlogArticleViewProps {
  post: BlogPostItem;
}

export function BlogArticleView({ post }: BlogArticleViewProps) {
  const { locale, t } = useLocale();
  const articleRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useRevealObserver([locale, post.slug]);

  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const pct =
        scrollable <= 0
          ? rect.bottom <= window.innerHeight
            ? 100
            : 0
          : Math.min(100, Math.max(0, (-rect.top / scrollable) * 100));
      setProgress(pct);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateProgress);
    };
  }, [post.slug]);

  const sections = post.content[locale];
  const waHref = buildWhatsAppBookingUrl({ locale });

  return (
    <>
      <main>
        <article ref={articleRef}>
          {/* Header Artikel */}
          <div className="container-narrow pb-8 pt-10 sm:pb-10 sm:pt-14">
            <Link
              href="/#blog"
              className="inline-flex items-center gap-1.5 rounded bg-neutral-100 px-2.5 py-1 text-xs-tight font-medium text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900"
            >
              <svg
                aria-hidden="true"
                className="h-3 w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              <span>{t.goBack}</span>
            </Link>

            <h1 className="dia-reveal mt-6 text-3xl font-medium leading-[1.15] tracking-tight text-neutral-900 sm:text-4xl">
              {post.title[locale]}
            </h1>

            <div className="reveal mt-5 space-y-2.5">
              <p className="text-xs-tight text-neutral-400">{post.readTime[locale]}</p>
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-700">
                <span className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={post.authorAvatar}
                    alt={post.author}
                    fill
                    sizes="20px"
                    className="object-cover"
                  />
                </span>
                <span>{post.author}</span>
              </div>
            </div>
          </div>

          {/* Full-Width Hero Image */}
          <div className="relative h-64 w-full bg-neutral-100 sm:h-80 lg:h-[26.25rem]">
            <Image
              src={post.coverImage}
              alt={post.title[locale]}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>

          {/* Isi Artikel */}
          <div className="reveal container-narrow pb-20 pt-10 text-sm leading-relaxed text-neutral-600 sm:pb-24 sm:pt-12 sm:text-[0.9375rem] sm:leading-[1.8]">
            {sections.map((section) => (
              <section key={section.id}>
                {section.heading ? (
                  <h2 className="mb-3 mt-10 text-2xl font-medium tracking-tight text-neutral-900 first:mt-0">
                    {section.heading}
                  </h2>
                ) : null}

                {section.subheading ? (
                  <h3 className="mb-2 mt-7 text-lg font-semibold text-neutral-900">
                    {section.subheading}
                  </h3>
                ) : null}

                {section.paragraphs && section.paragraphs.length > 0
                  ? section.paragraphs.map((p) => (
                      <p key={p.id} className="mb-4 leading-relaxed text-neutral-600">
                        {p.text}
                      </p>
                    ))
                  : null}

                {section.bulletsLabel ? (
                  <h4 className="mb-1.5 mt-4 text-sm font-semibold text-neutral-800">
                    {section.bulletsLabel}
                  </h4>
                ) : null}

                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mb-4 list-disc space-y-1.5 pl-5 text-neutral-600">
                    {section.bullets.map((b) => (
                      <li key={b.id}>{b.text}</li>
                    ))}
                  </ul>
                ) : null}

                {section.recommendation ? (
                  <p className="mb-4 leading-relaxed text-neutral-600">
                    {section.recommendation}
                  </p>
                ) : null}

                {section.ctaLabel ? (
                  <p className="mt-6 leading-relaxed text-neutral-600">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-neutral-900 underline underline-offset-2 hover:text-neutral-600"
                    >
                      {section.ctaLabel}
                    </a>
                  </p>
                ) : null}
              </section>
            ))}
          </div>
        </article>
      </main>

      <BlogSection excludeSlug={post.slug} />

      {/* Bottom Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-1 bg-neutral-200/70"
      >
        <div
          className="h-full bg-blue-600 transition-[width] duration-75 ease-out"
          style={{ width: `${progress.toFixed(1)}%` }}
        />
      </div>
    </>
  );
}
