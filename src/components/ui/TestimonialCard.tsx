import Image from 'next/image';
import type { BaseComponentProps } from '@/types';
import { cn } from '@/lib/utils';

export interface TestimonialCardProps extends BaseComponentProps {
  avatarSrc?: string;
  delayMs?: number;
}

export function TestimonialCard({
  heading,
  subheading,
  text,
  avatarSrc,
  delayMs,
  children,
  className,
}: TestimonialCardProps) {
  return (
    <figure
      className={cn(
        'reveal flex min-h-[15.5rem] w-[84%] shrink-0 snap-start flex-col justify-between rounded-md bg-blue-50 p-4 sm:min-h-[18.75rem] sm:p-5 md:w-[calc((100%-2rem)/3)]',
        className
      )}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {avatarSrc ? (
        <div className="relative h-10 w-10 overflow-hidden rounded-full">
          <Image
            src={avatarSrc}
            alt={heading || 'Pelanggan Traverent'}
            fill
            sizes="40px"
            className="object-cover"
          />
        </div>
      ) : null}

      {text ? (
        <div className="mt-3 sm:mt-4">
          <svg
            aria-hidden="true"
            className="h-5 w-5 text-blue-400 sm:h-6 sm:w-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M10 6H4v7h4a4 4 0 0 1-4 4v2a6 6 0 0 0 6-6zm10 0h-6v7h4a4 4 0 0 1-4 4v2a6 6 0 0 0 6-6z" />
          </svg>
          <blockquote className="mt-2.5 text-sm font-medium leading-snug text-neutral-900 sm:mt-3 sm:text-base">
            {text}
          </blockquote>
        </div>
      ) : null}

      {heading || subheading || children ? (
        <figcaption className="mt-5 text-xs sm:mt-6">
          {heading ? <b className="block text-sm text-neutral-900">{heading}</b> : null}
          {subheading ? <span className="text-neutral-600">{subheading}</span> : null}
          {children ? <div className="mt-2">{children}</div> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
