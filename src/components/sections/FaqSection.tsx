'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '@/constants/faqs';
import { useLocale } from '@/context/LocaleContext';
import { siteEnv } from '@/config/env';
import { FaqAccordionItem } from '@/components/ui/FaqAccordionItem';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function FaqSection() {
  const { locale, t } = useLocale();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="container-mid pb-16 pt-10 sm:pb-24 sm:pt-16">
      <SectionHeader
        align="center"
        heading={t.faqTitle1}
        headingLine2={t.faqTitle2}
      />

      <div className="mx-auto mt-8 max-w-xl divide-y divide-neutral-200 border-y border-neutral-200 sm:mt-12">
        {FAQ_ITEMS.map((faq, idx) => {
          const answerText = faq.answer(siteEnv.whatsappDisplay)[locale];
          const isOpen = openId === faq.id;
          return (
            <FaqAccordionItem
              key={faq.id}
              itemId={faq.id}
              heading={faq.question[locale]}
              text={answerText}
              isOpen={isOpen}
              delayMs={idx * 50}
              onToggle={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
            />
          );
        })}
      </div>
    </section>
  );
}
