'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { ScheduleState } from '@/types';
import { BENEFIT_ITEMS } from '@/constants/benefits';
import { MOTOR_UNITS } from '@/constants/units';
import { useLocale } from '@/context/LocaleContext';
import { useRevealObserver } from '@/hooks/useRevealObserver';
import { BenefitCard } from '@/components/ui/BenefitCard';
import { MotorUnitCard } from '@/components/ui/MotorUnitCard';
import { SchedulePicker } from '@/components/ui/SchedulePicker';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { calculateRentalEstimate } from '@/lib/pricing';
import { formatRupiah } from '@/lib/utils';
import { buildWhatsAppBookingUrl } from '@/lib/whatsapp';

export function HeroAndFleetSection() {
  const { locale, t } = useLocale();

  const [schedule, setSchedule] = useState<ScheduleState>({
    startDate: null,
    endDate: null,
    pickupTime: null,
    returnTime: null,
  });
  const [searchQuery, setSearchQuery] = useState('');

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const hasDateFilter = Boolean(schedule.startDate && schedule.endDate);

  const filteredUnits = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const startOffset =
      hasDateFilter && schedule.startDate
        ? Math.round((schedule.startDate.getTime() - today.getTime()) / 86_400_000)
        : 0;
    const endOffset =
      hasDateFilter && schedule.endDate
        ? Math.round((schedule.endDate.getTime() - today.getTime()) / 86_400_000)
        : 0;

    return MOTOR_UNITS.filter((unit) => {
      const matchesName = unit.name.toLowerCase().includes(query);
      const isAvailable =
        !hasDateFilter ||
        unit.bookedRanges.every(
          ([bookedStart, bookedEnd]) =>
            endOffset < bookedStart || startOffset > bookedEnd
        );
      return matchesName && isAvailable;
    });
  }, [hasDateFilter, schedule.endDate, schedule.startDate, searchQuery, today]);

  useRevealObserver([locale, filteredUnits.length, searchQuery]);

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
            <span className="hero-anim-1 rounded border border-white/30 bg-white/15 px-2.5 py-1 text-2xs backdrop-blur sm:px-3 sm:text-xs-tight">
              {t.heroPill}
            </span>
            <h1 className="hero-anim-2 mt-4 text-3xl font-medium leading-[1.15] tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="hero-anim-2 mt-3 max-w-xs text-xs leading-relaxed text-white/90 sm:mt-4 sm:max-w-md sm:text-sm">
              {t.heroDesc}
            </p>
            <div className="hero-anim-3 mt-5 sm:mt-7">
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
                delayMs={idx * 70}
              />
            ))}
          </div>
        </section>

        {/* Unit Motor */}
        <section id="unit" className="container-wide pb-14 pt-10 sm:pb-20 sm:pt-12">
          <SectionHeader align="center" heading={t.unitTitle}>
            <p className="badge-note mx-auto text-center">{t.unitNote}</p>
          </SectionHeader>

          {/* Filter */}
          <div className="reveal mt-5 grid gap-2 rounded-md bg-white p-2 sm:mt-6 md:grid-cols-3">
            <SchedulePicker
              asContents
              schedule={schedule}
              onChange={setSchedule}
            />
            <div>
              <label htmlFor="q" className="sr-only">
                {t.searchLabel}
              </label>
              <input
                id="q"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPh}
                className="input-search"
              />
            </div>
          </div>

          {filteredUnits.length > 0 ? (
            <div className="mt-5 grid gap-3.5 sm:mt-6 sm:gap-4 md:grid-cols-3">
              {filteredUnits.map((unit, idx) => {
                const estimate = calculateRentalEstimate(unit, schedule, locale);
                const waUrl = buildWhatsAppBookingUrl({
                  unit,
                  schedule,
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
                    estimateLabel={
                      estimate ? `${t.estBadgeLabel} (${estimate.durationLabel})` : undefined
                    }
                    estimateValue={estimate ? formatRupiah(estimate.subtotal) : undefined}
                    ctaLabel={t.rentNow}
                    ctaHref={waUrl}
                  />
                );
              })}
            </div>
          ) : (
            <p className="mt-5 rounded-md bg-white p-6 text-center text-xs text-neutral-600 sm:mt-6 sm:p-8">
              {t.emptyUnit}
            </p>
          )}
        </section>
      </div>
    </>
  );
}
