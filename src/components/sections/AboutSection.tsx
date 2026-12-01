'use client';

import { useMemo } from 'react';
import { ABOUT_PARAGRAPHS } from '@/constants/dictionary';
import { useLocale } from '@/context/LocaleContext';

interface SpellToken {
  id: string;
  word: string;
  spaceAfter: boolean;
  delayMs: number;
}

function tokenizeWords(text: string, prefixId: string, startIdx: number) {
  const parts = text.split(/(\s+)/);
  const tokens: SpellToken[] = [];
  let leadingSpace = false;
  let trailingSpace = false;
  let idx = startIdx;

  parts.forEach((part, pIdx) => {
    if (!part) return;
    if (/^\s+$/.test(part)) {
      if (tokens.length === 0 && pIdx === 0) leadingSpace = true;
      else if (tokens.length > 0) tokens[tokens.length - 1].spaceAfter = true;
      else trailingSpace = true;
      return;
    }
    tokens.push({
      id: `${prefixId}-w-${idx}`,
      word: part,
      spaceAfter: false,
      delayMs: idx * 22,
    });
    idx += 1;
  });

  return { tokens, leadingSpace, trailingSpace, nextIdx: idx };
}

export function AboutSection() {
  const { locale, t } = useLocale();

  const tokenizedParagraphs = useMemo(() => {
    type TokenizedParagraph = {
      id: string;
      toneClass: string;
      pre: ReturnType<typeof tokenizeWords>;
      hi: ReturnType<typeof tokenizeWords>;
      suf: ReturnType<typeof tokenizeWords>;
    };

    return ABOUT_PARAGRAPHS.reduce<{
      items: TokenizedParagraph[];
      nextIdx: number;
    }>(
      (acc, paragraph) => {
        const pre = tokenizeWords(
          paragraph.prefix[locale],
          `${paragraph.id}-pre`,
          acc.nextIdx
        );
        const hi = tokenizeWords(
          paragraph.highlight[locale],
          `${paragraph.id}-hi`,
          pre.nextIdx
        );
        const suf = tokenizeWords(
          paragraph.suffix[locale],
          `${paragraph.id}-suf`,
          hi.nextIdx
        );

        return {
          items: [
            ...acc.items,
            {
              id: paragraph.id,
              toneClass: paragraph.toneClass,
              pre,
              hi,
              suf,
            },
          ],
          nextIdx: suf.nextIdx,
        };
      },
      { items: [], nextIdx: 0 }
    ).items;
  }, [locale]);

  const renderTokens = (group: ReturnType<typeof tokenizeWords>) => (
    <>
      {group.leadingSpace ? ' ' : null}
      {group.tokens.map((tok) => (
        <span key={tok.id}>
          <span
            className="spell-word"
            style={{ transitionDelay: `${tok.delayMs}ms` }}
          >
            {tok.word}
          </span>
          {tok.spaceAfter ? ' ' : null}
        </span>
      ))}
      {group.trailingSpace ? ' ' : null}
    </>
  );

  return (
    <section id="tentang" className="mx-auto max-w-4xl px-4 py-24 text-center">
      <span className="reveal badge-outline">{t.aboutBadge}</span>

      <p
        data-spell-reveal
        className="mt-6 text-2xl font-medium leading-snug tracking-tight sm:text-about-lg"
      >
        {tokenizedParagraphs.map((p) => (
          <span key={p.id} className={p.toneClass}>
            {renderTokens(p.pre)}
            <b>{renderTokens(p.hi)}</b>
            {renderTokens(p.suf)}
          </span>
        ))}
      </p>
    </section>
  );
}
