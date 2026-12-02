import type { BaseComponentProps } from '@/types';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps extends BaseComponentProps {
  badge?: string;
  headingLine2?: string;
  headingMuted?: string;
  headingTail?: string;
  align?: 'left' | 'center' | 'split-start' | 'split-center' | 'split-end';
}

export function SectionHeader({
  badge,
  heading,
  headingLine2,
  headingMuted,
  headingTail,
  subheading,
  text,
  children,
  align = 'left',
  className,
}: SectionHeaderProps) {
  const hasHeading = Boolean(heading || headingLine2 || headingMuted || headingTail);
  const hasLeftContent = Boolean(badge || subheading || hasHeading);
  const hasRightContent = Boolean(text || children);

  if (!hasLeftContent && !hasRightContent) return null;

  const renderHeadingInner = () => (
    <>
      {heading ? <span>{heading}</span> : null}
      {headingLine2 ? (
        <>
          <br />
          <span>{headingLine2}</span>
        </>
      ) : null}
      {headingMuted ? (
        <>
          {headingTail ? ' ' : <br />}
          <span className="text-neutral-500">{headingMuted}</span>
        </>
      ) : null}
      {headingTail ? <span> {headingTail}</span> : null}
    </>
  );

  if (align === 'split-start' || align === 'split-center' || align === 'split-end') {
    const splitAlignClass =
      align === 'split-start'
        ? 'flex flex-col justify-between gap-3 sm:gap-4 md:flex-row md:items-start'
        : align === 'split-center'
          ? 'flex flex-col justify-between gap-3 md:flex-row md:items-center'
          : 'flex items-end justify-between gap-4';

    return (
      <div className={cn(splitAlignClass, className)}>
        {hasLeftContent ? (
          <div>
            {badge ? <span className="reveal badge-outline mb-3">{badge}</span> : null}
            {subheading ? (
              <p className="reveal text-xs-tight text-neutral-600">{subheading}</p>
            ) : null}
            {hasHeading ? (
              <h2
                className={cn(
                  'dia-reveal text-2xl font-medium leading-[1.22] tracking-tight sm:text-3xl',
                  subheading && 'mt-1'
                )}
              >
                {renderHeadingInner()}
              </h2>
            ) : null}
          </div>
        ) : null}

        {text ? (
          <p className="reveal max-w-xs text-xs leading-relaxed text-neutral-600">
            {text}
          </p>
        ) : null}
        {children ? <div className="reveal shrink-0">{children}</div> : null}
      </div>
    );
  }

  return (
    <div className={cn(align === 'center' && 'text-center', className)}>
      {badge ? <span className="reveal badge-outline">{badge}</span> : null}
      {subheading ? (
        <p className="reveal mb-1 text-xs-tight text-neutral-600">{subheading}</p>
      ) : null}
      {hasHeading ? (
        <h2
          className={cn(
            'dia-reveal leading-[1.22] tracking-tight',
            align === 'center'
              ? 'text-center text-2xl font-semibold sm:text-4xl lg:text-5xl'
              : 'text-2xl font-medium sm:text-3xl'
          )}
        >
          {renderHeadingInner()}
        </h2>
      ) : null}
      {text ? (
        <p
          className={cn(
            'reveal mt-2.5 max-w-md text-xs leading-relaxed text-neutral-600 sm:mt-3',
            align === 'center' && 'mx-auto'
          )}
        >
          {text}
        </p>
      ) : null}
      {children ? <div className="reveal mt-3 sm:mt-4">{children}</div> : null}
    </div>
  );
}
