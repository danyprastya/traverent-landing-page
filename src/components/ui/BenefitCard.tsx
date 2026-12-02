import type { BaseComponentProps, BenefitIconType } from '@/types';
import { cn } from '@/lib/utils';

export interface BenefitCardProps extends BaseComponentProps {
  icon?: BenefitIconType;
  boldPrefix?: string;
  delayMs?: number;
}

function BenefitGlyph({ icon }: { icon: BenefitIconType }) {
  if (icon === 'helmet') {
    return (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d="M4 15a8 8 0 0 1 16 0v2a2 2 0 0 1-2 2h-3l-2-3H8a4 4 0 0 1-4-4z" />
      </svg>
    );
  }
  if (icon === 'bike') {
    return (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <circle cx="6" cy="17" r="3" />
        <circle cx="18" cy="17" r="3" />
        <path d="M9 17h6l-3-8h-3M14 9h3l1 8" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function BenefitCard({
  heading,
  subheading,
  text,
  icon,
  boldPrefix,
  delayMs,
  children,
  className,
}: BenefitCardProps) {
  return (
    <article
      className={cn('reveal surface-card', className)}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {icon || children ? (
        <div className="relative h-24 sm:h-32">
          <div aria-hidden="true" className="rings absolute inset-0" />
          <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow">
            {children ? children : icon ? <BenefitGlyph icon={icon} /> : null}
          </span>
        </div>
      ) : null}

      {subheading ? (
        <p className="mt-2 text-xs-tight font-medium text-blue-900">{subheading}</p>
      ) : null}

      {heading ? <h3 className="mt-2 text-sm font-semibold">{heading}</h3> : null}

      {text || boldPrefix ? (
        <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
          {boldPrefix ? (
            <strong className="font-semibold text-neutral-800">{boldPrefix}</strong>
          ) : null}
          {text}
        </p>
      ) : null}
    </article>
  );
}
