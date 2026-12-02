'use client';

import { useRef } from 'react';
import { TESTIMONIAL_ITEMS } from '@/constants/testimonials';
import { useLocale } from '@/context/LocaleContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TestimonialCard } from '@/components/ui/TestimonialCard';

export function TestimonialsSection() {
  const { locale, t } = useLocale();
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scrollSlider = (direction: -1 | 1) => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * (el.clientWidth / 2),
      behavior: 'smooth',
    });
  };

  return (
    <section id="testimoni" className="container-wide pb-14 sm:pb-24">
      <SectionHeader
        align="split-end"
        subheading={t.testiSubtitle}
        heading={t.testiTitleLead}
        headingMuted={t.testiTitleMuted}
        headingTail={t.testiTitleTail}
      >
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={t.prevSlide}
            onClick={() => scrollSlider(-1)}
            className="btn-circle"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={t.nextSlide}
            onClick={() => scrollSlider(1)}
            className="btn-circle"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </SectionHeader>

      <div
        ref={sliderRef}
        role="region"
        aria-label={t.testiSubtitle}
        tabIndex={0}
        className="no-scrollbar mt-6 flex snap-x gap-3.5 overflow-x-auto sm:mt-8 sm:gap-4"
      >
        {TESTIMONIAL_ITEMS.map((review, idx) => (
          <TestimonialCard
            key={review.id}
            heading={review.authorName}
            subheading={review.city}
            text={review.quote[locale]}
            avatarSrc={review.avatar}
            delayMs={idx * 80}
          />
        ))}
      </div>
    </section>
  );
}
