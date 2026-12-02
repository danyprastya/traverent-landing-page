'use client';

import { type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BENEFIT_ITEMS } from '@/constants/benefits';
import { MOTOR_UNITS } from '@/constants/units';
import { useLocale } from '@/context/LocaleContext';
import { useRevealObserver } from '@/hooks/useRevealObserver';
import { BenefitCard } from '@/components/ui/BenefitCard';
import { MotorUnitCard } from '@/components/ui/MotorUnitCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { formatRupiah } from '@/lib/utils';
import { buildWhatsAppBookingUrl } from '@/lib/whatsapp';

export function HeroAndFleetSection() {
  const { locale, t } = useLocale();

  useRevealObserver([locale]);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="p-2.5 sm:p-3">
        <div className="relative flex min-h-[34rem] flex-col overflow-hidden rounded-md bg-neutral-800 px-4 pb-10 pt-20 sm:min-h-[40rem] sm:p-6 sm:pt-28 lg:min-h-[43.75rem]">
          <Image
            src="/images/hero-section.png"
            alt={t.heroTitle}
            fill
            priority
            fetchPriority="high"
            quality={70}
            sizes="(max-width: 640px) 96vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

          {/* Centered Headline + Mulai Sewa CTA (Zero-CLS CSS keyframes for fast LCP) */}
          <div className="relative z-10 mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-2 py-10 text-center text-white sm:px-4 sm:py-16">
            <span className="reveal rounded border border-white/30 bg-white/15 px-2.5 py-1 text-2xs backdrop-blur sm:px-3 sm:text-xs-tight">
              {t.heroPill}
            </span>
            <h1
              className="dia-reveal mt-4 text-3xl font-medium leading-[1.15] tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl"
              style={{ '--dia-end': '#ffffff' } as CSSProperties}
            >
              {t.heroTitle}
            </h1>
            <p
              className="reveal mt-3 max-w-xs text-xs leading-relaxed text-white/90 sm:mt-4 sm:max-w-md sm:text-sm"
              style={{ transitionDelay: '120ms' }}
            >
              {t.heroDesc}
            </p>
            <div className="reveal mt-5 sm:mt-7" style={{ transitionDelay: '180ms' }}>
              <Link href="/#unit" className="btn-primary">
                <span>{t.navStart}</span>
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
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BENEFIT + UNIT MOTOR ================= */}
      <div className="bg-neutral-100">
        {/* Benefit */}
        <section className="container-wide pb-6 pt-12 sm:pt-20">
          <SectionHeader
            align="split-start"
            heading={t.benefitTitle1}
            headingLine2={t.benefitTitle2}
            text={t.benefitDesc}
          />
          <div className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-4 md:grid-cols-3">
            {BENEFIT_ITEMS.map((benefit, idx) => (
              <BenefitCard
                key={benefit.id}
                icon={benefit.icon}
                heading={benefit.heading[locale]}
                boldPrefix={benefit.highlightBrand ? 'Traverent' : undefined}
                text={benefit.text[locale]}
                delayMs={idx * 80}
              />
            ))}
          </div>
        </section>

        {/* Unit Motor */}
        <section id="unit" className="container-wide pb-14 pt-10 sm:pb-20 sm:pt-12">
          <SectionHeader align="center" heading={t.unitTitle}>
            <p className="badge-outline mx-auto text-center">{t.unitNote}</p>
          </SectionHeader>

          <div className="mt-5 grid gap-3.5 sm:mt-6 sm:gap-4 md:grid-cols-3">
            {MOTOR_UNITS.map((unit, idx) => {
              const waUrl = buildWhatsAppBookingUrl({
                unit,
                locale,
              });

              return (
                <MotorUnitCard
                  key={unit.id}
                  heading={unit.name}
                  text={t.rateLabel}
                  imageSrc={unit.image}
                  imageAlt={unit.name}
                  delayMs={idx * 70}
                  badges={[
                    { id: `${unit.id}-yr`, label: `${t.yearPrefix}${unit.yearRange}` },
                    { id: `${unit.id}-tr`, label: unit.transmission },
                    { id: `${unit.id}-cc`, label: `${unit.cc} cc` },
                  ]}
                  rateGroups={[
                    {
                      id: `${unit.id}-wd`,
                      title: t.wdLabel,
                      rows: [
                        {
                          id: `${unit.id}-wd-12`,
                          label: t.h12,
                          value: formatRupiah(unit.weekdayRates[0]),
                        },
                        {
                          id: `${unit.id}-wd-24`,
                          label: t.h24,
                          value: formatRupiah(unit.weekdayRates[1]),
                        },
                        {
                          id: `${unit.id}-wd-ex`,
                          label: t.extraWdLabel,
                          value: `${formatRupiah(unit.extraHourRates[0])}${t.perHr}`,
                        },
                      ],
                    },
                    {
                      id: `${unit.id}-we`,
                      title: t.weLabel,
                      rows: [
                        {
                          id: `${unit.id}-we-12`,
                          label: t.h12,
                          value: formatRupiah(unit.weekendRates[0]),
                        },
                        {
                          id: `${unit.id}-we-24`,
                          label: t.h24,
                          value: formatRupiah(unit.weekendRates[1]),
                        },
                        {
                          id: `${unit.id}-we-ex`,
                          label: t.extraWeLabel,
                          value: `${formatRupiah(unit.extraHourRates[1])}${t.perHr}`,
                        },
                      ],
                    },
                  ]}
                  ctaLabel={t.rentNow}
                  ctaHref={waUrl}
                />
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
