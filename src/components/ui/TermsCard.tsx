import type { BaseComponentProps } from '@/types';
import { cn } from '@/lib/utils';

export interface TermsCardProps extends BaseComponentProps {
  badge?: string;
  delayMs?: number;
}

export function TermsCard({
  badge,
  heading,
  subheading,
  text,
  delayMs,
  children,
  className,
}: TermsCardProps) {
  if (!heading && !subheading && !text && !children) return null;

  return (
    <section
      className={cn(
        'reveal rounded-md border border-neutral-200/80 bg-white p-5 sm:p-7',
        className
      )}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {badge || heading ? (
        <div className="flex items-center gap-3">
          {badge ? (
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded bg-blue-50 text-xs font-semibold text-blue-900">
              {badge}
            </span>
          ) : null}
          {heading ? (
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">
              {heading}
            </h2>
          ) : null}
        </div>
      ) : null}

      {subheading ? (
        <p className="mt-1 text-xs-tight font-medium text-neutral-500">{subheading}</p>
      ) : null}

      {text ? (
        <p className="mt-4 text-xs leading-relaxed text-neutral-600 sm:text-sm">
          {text}
        </p>
      ) : null}

      {children ? <div className="mt-4">{children}</div> : null}
    </section>
  );
}
