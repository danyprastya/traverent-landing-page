'use client';

import { ABOUT_PARAGRAPHS } from '@/constants/dictionary';
import { useLocale } from '@/context/LocaleContext';

export function AboutSection() {
  const { locale, t } = useLocale();
  let wordIndex = 0;

  const renderSpellWords = (text: string, keyPrefix: string) =>
    text.split(/(\s+)/).map((part, idx) => {
      if (!part) return null;
      if (/^\s+$/.test(part)) return part;

      const delay = wordIndex++ * 22;
      return (
        <span
          key={`${keyPrefix}-${idx}`}
          className="spell-word"
          style={{ transitionDelay: `${delay}ms` }}
        >
          {part}
        </span>
      );
    });

  return (
    <section
      id="tentang"
      className="mx-auto max-w-4xl px-4 py-14 text-center sm:py-24"
    >
      <span className="reveal badge-outline">{t.aboutBadge}</span>

      <p
        id="about-spell"
        className="mt-5 text-lg font-medium leading-relaxed tracking-tight sm:mt-6 sm:text-2xl sm:leading-snug lg:text-about-lg"
      >
        {ABOUT_PARAGRAPHS.map((p) => (
          <span key={p.id} className={p.toneClass}>
            {renderSpellWords(p.prefix[locale], `${p.id}-prefix`)}
            <b className="font-semibold text-neutral-900">
              {renderSpellWords(p.highlight[locale], `${p.id}-highlight`)}
            </b>
            {renderSpellWords(p.suffix[locale], `${p.id}-suffix`)}
          </span>
        ))}
      </p>
    </section>
  );
}
