'use client';

import { useState } from 'react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navInner = (
    <>
      <nav
        aria-label="Primary Navigation"
        className={cn(
          'mx-auto flex w-full max-w-4xl items-center justify-between rounded-md px-3 py-2 transition-all duration-300 sm:px-4 sm:py-2.5',
          variant === 'floating'
            ? 'pointer-events-auto border border-neutral-100/80 bg-white/95 shadow-md backdrop-blur-md'
            : 'border border-neutral-200/80 bg-white'
        )}
      >
        <Link
          href="/"
          className="relative flex h-6 w-24 shrink-0 items-center sm:h-7 sm:w-28"
          aria-label={siteEnv.siteName}
        >
          <Image
            src="/images/logo-navbar.png"
            alt={siteEnv.siteName}
            fill
            priority
            sizes="(max-width: 640px) 96px, 112px"
            className="object-contain object-left"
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

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label="Language Switcher"
            className="flex items-center rounded border border-neutral-200 bg-neutral-50 p-0.5 text-2xs font-medium text-neutral-700 sm:text-xs-tight"
          >
            <button
              type="button"
              onClick={() => setLocale('id')}
              aria-pressed={locale === 'id'}
              className={cn(
                'rounded px-2 py-0.5 transition-colors',
                locale === 'id'
                  ? 'bg-white font-semibold text-neutral-900 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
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
                  : 'text-neutral-600 hover:text-neutral-900'
              )}
            >
              EN
            </button>
          </div>

          <Link href="/#unit" className="btn-nav-cta">
            {t.navStart}
          </Link>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-neutral-200 text-neutral-700 transition-colors hover:bg-neutral-100 md:hidden"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav-panel"
          className="pointer-events-auto mx-auto mt-2 w-full max-w-4xl rounded-md border border-neutral-200/80 bg-white/95 p-3 shadow-md backdrop-blur-md md:hidden"
        >
          <ul className="space-y-1 text-xs font-medium text-neutral-700">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded px-3 py-2 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                >
                  {item.label[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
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
        'pointer-events-none fixed inset-x-0 top-0 z-50 px-5 pt-5 transition-all duration-300 sm:px-6 sm:pt-7',
        className
      )}
    >
      {navInner}
    </header>
  );
}
