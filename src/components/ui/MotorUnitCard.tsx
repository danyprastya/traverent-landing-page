import Image from 'next/image';
import type { BaseComponentProps } from '@/types';
import { cn } from '@/lib/utils';

export interface UnitRateRow {
  id: string;
  label: string;
  value: string;
}

export interface UnitRateGroup {
  id: string;
  title?: string;
  rows: UnitRateRow[];
}

export interface UnitBadge {
  id: string;
  label: string;
}

export interface MotorUnitCardProps extends BaseComponentProps {
  imageSrc?: string;
  imageAlt?: string;
  badges?: UnitBadge[];
  rateGroups?: UnitRateGroup[];
  estimateLabel?: string;
  estimateValue?: string;
  ctaLabel?: string;
  ctaHref?: string;
  delayMs?: number;
}

export function MotorUnitCard({
  heading,
  subheading,
  text,
  imageSrc,
  imageAlt,
  badges,
  rateGroups,
  estimateLabel,
  estimateValue,
  ctaLabel,
  ctaHref,
  delayMs,
  children,
  className,
}: MotorUnitCardProps) {
  return (
    <article
      className={cn('reveal surface-unit-card', className)}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {imageSrc ? (
        <div className="relative flex h-44 items-center justify-center overflow-hidden rounded bg-neutral-100 p-3 text-xs text-neutral-600 sm:h-52">
          <Image
            src={imageSrc}
            alt={imageAlt || heading || 'Unit Motor Traverent'}
            fill
            quality={75}
            sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 340px"
            className="object-contain p-3"
          />
        </div>
      ) : null}

      {heading ? <h3 className="mt-3 text-sm font-semibold">{heading}</h3> : null}

      {subheading ? (
        <p className="mt-0.5 text-xs-tight text-neutral-600">{subheading}</p>
      ) : null}

      {badges && badges.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {badges.map((badge) => (
            <span key={badge.id} className="chip-spec">
              {badge.label}
            </span>
          ))}
        </div>
      ) : null}

      {text ? <p className="mt-3 text-xs-tight text-neutral-600">{text}</p> : null}

      {rateGroups && rateGroups.length > 0 ? (
        <div className="mt-2 divide-y divide-neutral-100 border-t border-neutral-100">
          {rateGroups.map((group) => (
            <div key={group.id} className="divide-y divide-neutral-100">
              {group.title ? (
                <p className="pb-1 pt-2 text-xs-tight font-medium text-neutral-600">
                  {group.title}
                </p>
              ) : null}
              {group.rows.map((row) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between py-1.5 text-xs"
                >
                  <span className="text-neutral-600">{row.label}</span>
                  <span className="font-semibold text-neutral-900">{row.value}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : null}

      {estimateLabel && estimateValue ? (
        <div className="mt-2 flex items-center justify-between rounded bg-blue-50 px-2.5 py-1.5 text-xs-tight text-blue-900">
          <span>{estimateLabel}</span>
          <strong className="font-semibold">{estimateValue}</strong>
        </div>
      ) : null}

      {children ? <div className="mt-3">{children}</div> : null}

      {ctaLabel && ctaHref ? (
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-unit-cta mt-3"
        >
          <span>{ctaLabel}</span>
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
      ) : null}
    </article>
  );
}
