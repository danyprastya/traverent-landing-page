'use client';

import Link from 'next/link';
import { TERMS_PAGE_META, TERMS_SECTIONS } from '@/constants/terms';
import { useLocale } from '@/context/LocaleContext';
import { useRevealObserver } from '@/hooks/useRevealObserver';
import { buildWhatsAppBookingUrl } from '@/lib/whatsapp';
import { TermsCard } from '@/components/ui/TermsCard';
import { cn } from '@/lib/utils';

export function TermsView() {
  const { locale, t } = useLocale();
  useRevealObserver([locale]);

  const waHref = buildWhatsAppBookingUrl({ locale });

  return (
    <main className="bg-neutral-100 pb-20 pt-10 sm:pb-24 sm:pt-14">
      <div className="mx-auto max-w-3xl px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded bg-white px-3 py-1.5 text-xs-tight font-medium text-neutral-600 transition-colors hover:bg-neutral-900 hover:text-white"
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

        <div className="mt-6 text-center">
          <span className="reveal badge-outline bg-white">
            {TERMS_PAGE_META.badge[locale]}
          </span>
          <h1 className="dia-reveal mt-4 text-3xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-5xl">
            {TERMS_PAGE_META.title[locale]}
          </h1>
          <p className="reveal mx-auto mt-3 max-w-xl text-xs leading-relaxed text-neutral-600 sm:text-sm">
            {TERMS_PAGE_META.subtitle[locale]}
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {TERMS_SECTIONS.map((section, idx) => (
            <TermsCard
              key={section.id}
              badge={section.number}
              heading={section.heading[locale]}
              text={section.intro ? section.intro[locale] : undefined}
              delayMs={idx * 70}
            >
              {section.items && section.items.length > 0 ? (
                <ul className="list-disc space-y-2.5 pl-5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                  {section.items.map((item) => (
                    <li key={item.id}>
                      {item.leadBold ? (
                        <strong className="font-semibold text-neutral-900">
                          {item.leadBold[locale]}{' '}
                        </strong>
                      ) : null}
                      <span>{item.text[locale]}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.outroParagraphs && section.outroParagraphs.length > 0 ? (
                <div className="mt-4 space-y-2.5 border-t border-neutral-100 pt-4 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                  {section.outroParagraphs.map((para) => (
                    <p
                      key={para.id}
                      className={cn(
                        para.italicQuote &&
                          'rounded bg-blue-50 px-3.5 py-2.5 font-medium italic text-blue-900'
                      )}
                    >
                      {para.text[locale]}
                    </p>
                  ))}
                </div>
              ) : null}
            </TermsCard>
          ))}
        </div>

        <div className="reveal mt-8 rounded-md bg-white p-6 text-center sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-neutral-900">
            {TERMS_PAGE_META.ctaHeading[locale]}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-neutral-500">
            {TERMS_PAGE_META.ctaText[locale]}
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-5"
          >
            <span>{TERMS_PAGE_META.ctaButton[locale]}</span>
            <svg
              aria-hidden="true"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </main>
  );
}
