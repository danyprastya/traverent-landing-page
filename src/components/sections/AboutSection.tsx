'use client';

import { ABOUT_PARAGRAPHS } from '@/constants/dictionary';
import { useLocale } from '@/context/LocaleContext';

export function AboutSection() {
  const { locale, t } = useLocale();

  return (
    <section
      id="tentang"
      className="mx-auto max-w-4xl px-4 py-14 text-center sm:py-24"
    >
      <span className="reveal badge-outline">{t.aboutBadge}</span>

      <p className="reveal mt-5 text-lg font-medium leading-relaxed tracking-tight sm:mt-6 sm:text-2xl sm:leading-snug lg:text-about-lg">
        {ABOUT_PARAGRAPHS.map((p) => (
          <span key={p.id} className={p.toneClass}>
            {p.prefix[locale]}
            <b className="font-semibold text-neutral-900">{p.highlight[locale]}</b>
            {p.suffix[locale]}
          </span>
        ))}
      </p>
    </section>
  );
}
