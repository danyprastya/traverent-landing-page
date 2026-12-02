import Image from 'next/image';
import Link from 'next/link';
import type { BaseComponentProps } from '@/types';
import { cn } from '@/lib/utils';

export interface BlogCardProps extends BaseComponentProps {
  slug: string;
  imageSrc?: string;
  dateLabel?: string;
  authorName?: string;
  authorAvatar?: string;
  delayMs?: number;
}

export function BlogCard({
  slug,
  heading,
  subheading,
  text,
  imageSrc,
  dateLabel,
  authorName,
  authorAvatar,
  delayMs,
  children,
  className,
}: BlogCardProps) {
  return (
    <article
      className={cn('reveal', className)}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      <Link href={`/blog/${slug}`} className="group block">
        {imageSrc ? (
          <div className="relative h-44 overflow-hidden rounded bg-neutral-100 sm:h-52">
            <Image
              src={imageSrc}
              alt={heading || 'Artikel Traverent Bandung'}
              fill
              quality={75}
              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 45vw, 350px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : null}

        {subheading || dateLabel ? (
          <div className="mt-3 flex justify-between text-xs-tight text-neutral-600">
            {subheading ? <span>{subheading}</span> : <span />}
            {dateLabel ? <span>{dateLabel}</span> : null}
          </div>
        ) : null}

        {heading ? (
          <h3 className="mt-1 text-sm font-medium leading-snug text-neutral-900 group-hover:text-neutral-600">
            {heading}
          </h3>
        ) : null}

        {text ? (
          <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{text}</p>
        ) : null}

        {authorName ? (
          <div className="mt-2.5 flex items-center gap-2 text-xs-tight text-neutral-700 sm:mt-3">
            {authorAvatar ? (
              <span className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full">
                <Image
                  src={authorAvatar}
                  alt={authorName}
                  fill
                  sizes="20px"
                  className="object-cover"
                />
              </span>
            ) : null}
            <span>{authorName}</span>
          </div>
        ) : null}
      </Link>
      {children ? <div className="mt-2">{children}</div> : null}
    </article>
  );
}
