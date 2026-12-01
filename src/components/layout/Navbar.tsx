'use client';

import Image from 'next/image';
import Link from 'next/link';
import { NAV_ITEMS } from '@/constants/navigation';
import { useLocale } from '@/context/LocaleContext';
import { cn } from '@/lib/utils';
import { siteEnv } from '@/config/env';

export interface NavbarProps {
  variant?: 'floating' | 'sticky';
  className?: string;
}

export function Navbar({ variant = 'floating', className }: NavbarProps) {
  const { locale, setLocale, t } = useLocale();

  const navInner = (
    <nav
      aria-label="Primary Navigation"
      className={cn(
        'mx-auto flex w-full max-w-4xl items-center justify-between rounded-md px-4 py-2.5 transition-all duration-300',
        variant === 'floating'
          ? 'pointer-events-auto border border-neutral-100/80 bg-white/95 shadow-md backdrop-blur-md'
          : 'border border-neutral-200/80 bg-white'
      )}
    >
      <Link
        href="/"
        className="relative flex h-7 w-28 items-center justify-center"
        aria-label={siteEnv.siteName}
      >
        <Image
          src="/images/logo-navbar.png"
          alt={siteEnv.siteName}
          fill
          priority
          sizes="112px"
          className="object-contain"
        />
      </Link>

      <div className="hidden items-center gap-6 text-xs text-neutral-600 md:flex">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="transition-colors hover:text-neutral-900"
          >
            {item.label[locale]}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <div
          role="group"
          aria-label="Language Switcher"
          className="flex items-center rounded border border-neutral-200 bg-neutral-50 p-0.5 text-xs-tight font-medium text-neutral-600"
        >
          <button
            type="button"
            onClick={() => setLocale('id')}
            aria-pressed={locale === 'id'}
            className={cn(
              'rounded px-2 py-0.5 transition-colors',
              locale === 'id'
                ? 'bg-white font-semibold text-neutral-900 shadow-sm'
                : 'text-neutral-500 hover:text-neutral-900'
            )}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => setLocale('en')}
            aria-pressed={locale === 'en'}
            className={cn(
              'rounded px-2 py-0.5 transition-colors',
              locale === 'en'
                ? 'bg-white font-semibold text-neutral-900 shadow-sm'
                : 'text-neutral-500 hover:text-neutral-900'
            )}
          >
            EN
          </button>
        </div>

        <Link href="/#unit" className="btn-nav-cta">
          {t.navStart}
        </Link>
      </div>
    </nav>
  );

  if (variant === 'sticky') {
    return (
      <header className={cn('sticky top-0 z-40 bg-white/95 backdrop-blur', className)}>
        <div className="p-3 pb-0">{navInner}</div>
      </header>
    );
  }

  return (
    <header
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-6 sm:pt-7 transition-all duration-300',
        className
      )}
    >
      {navInner}
    </header>
  );
}
