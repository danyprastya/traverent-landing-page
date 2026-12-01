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
          <div className="relative h-52 overflow-hidden rounded bg-neutral-100">
            <Image
              src={imageSrc}
              alt={heading || 'Artikel Traverent Bandung'}
              fill
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 31vw, 360px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : null}

        {subheading || dateLabel ? (
          <div className="mt-3 flex justify-between text-xs-tight text-neutral-500">
            {subheading ? <span>{subheading}</span> : <span />}
            {dateLabel ? <span>{dateLabel}</span> : null}
          </div>
        ) : null}

        {heading ? (
          <h3 className="mt-1 text-sm font-medium leading-snug group-hover:text-neutral-600">
            {heading}
          </h3>
        ) : null}

        {text ? (
          <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">{text}</p>
        ) : null}

        {authorName ? (
          <div className="mt-3 flex items-center gap-2 text-xs-tight">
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
