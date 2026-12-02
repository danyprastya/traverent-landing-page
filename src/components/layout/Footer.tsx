'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_NAV_ITEMS, getSocialLinks } from '@/constants/navigation';
import { useLocale } from '@/context/LocaleContext';
import { siteEnv } from '@/config/env';
import type { SocialIconType } from '@/types';

function SocialSvg({ icon }: { icon: SocialIconType }) {
  if (icon === 'whatsapp') {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.688-.641-2.969-1.281-4.906-4.266-5.063-4.469-.141-.203-1.203-1.594-1.203-3.047 0-1.453.766-2.172 1.031-2.469.266-.297.594-.375.797-.375.203 0 .391.016.563.016.188 0 .438-.063.672.516.25.609.844 2.063.922 2.219.078.156.125.344.016.547-.094.203-.156.328-.297.5-.156.172-.313.391-.453.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
      </svg>
    );
  }
  if (icon === 'email') {
    return (
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    );
  }
  if (icon === 'instagram') {
    return (
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

export function Footer() {
  const { locale, t } = useLocale();
  const socialLinks = getSocialLinks(locale);

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-10 sm:gap-10 sm:px-6 sm:py-14 md:grid-cols-[2fr_1fr_1.2fr]">
        <div>
          <Link
            href="/"
            className="relative inline-flex h-7 w-32 items-center justify-start sm:h-8 sm:w-36"
            aria-label={siteEnv.siteName}
          >
            <Image
              src="/images/logo-footer.png"
              alt={siteEnv.siteName}
              fill
              sizes="144px"
              className="object-contain object-left"
            />
          </Link>
          <p className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
            <span>{t.footerTitleLead}</span>
            <br />
            <span className="text-neutral-400">{t.footerTitleMuted}</span>
          </p>
        </div>

        <div className="text-xs">
          <h2 className="mb-3 text-2xs font-medium uppercase tracking-wider text-neutral-400">
            {t.footerNav}
          </h2>
          <ul className="space-y-2">
            {FOOTER_NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className="text-neutral-300 hover:text-white">
                  {item.label[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-xs">
          <h2 className="mb-3 text-2xs font-medium uppercase tracking-wider text-neutral-400">
            {t.footerContact}
          </h2>
          <ul className="space-y-2.5">
            {socialLinks.length > 0 ? (
              <li className="flex items-center gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="btn-social"
                  >
                    <SocialSvg icon={social.icon} />
                  </a>
                ))}
              </li>
            ) : null}

            {siteEnv.businessAddress ? (
              <li className="pt-1 leading-relaxed text-neutral-300">
                {siteEnv.businessAddress}
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-xs-tight text-neutral-400">
        {t.footerCopy}
      </div>
    </footer>
  );
}
