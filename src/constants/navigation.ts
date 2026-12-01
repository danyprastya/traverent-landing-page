import { siteEnv } from '@/config/env';
import { buildWhatsAppBookingUrl } from '@/lib/whatsapp';
import type { NavItem, SocialLinkItem } from '@/types';

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'nav-about',
    href: '/#tentang',
    label: { id: 'Tentang Kami', en: 'About Us' },
  },
  {
    id: 'nav-testimoni',
    href: '/#testimoni',
    label: { id: 'Testimoni', en: 'Testimonials' },
  },
  {
    id: 'nav-terms',
    href: '/syarat-dan-ketentuan',
    label: { id: 'Syarat & Ketentuan', en: 'Terms & Conditions' },
  },
  {
    id: 'nav-faq',
    href: '/#faq',
    label: { id: 'FAQ', en: 'FAQ' },
  },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  {
    id: 'footer-unit',
    href: '/#unit',
    label: { id: 'Unit Motor', en: 'Motorbikes' },
  },
  {
    id: 'footer-about',
    href: '/#tentang',
    label: { id: 'Tentang Kami', en: 'About Us' },
  },
  {
    id: 'footer-testimoni',
    href: '/#testimoni',
    label: { id: 'Testimoni', en: 'Testimonials' },
  },
  {
    id: 'footer-blog',
    href: '/#blog',
    label: { id: 'Blogs', en: 'Blogs' },
  },
  {
    id: 'footer-terms',
    href: '/syarat-dan-ketentuan',
    label: { id: 'Syarat & Ketentuan', en: 'Terms & Conditions' },
  },
  {
    id: 'footer-faq',
    href: '/#faq',
    label: { id: 'FAQ', en: 'FAQ' },
  },
];

export function getSocialLinks(locale: 'id' | 'en' = 'id'): SocialLinkItem[] {
  const links: SocialLinkItem[] = [
    {
      id: 'social-whatsapp',
      icon: 'whatsapp',
      label: 'WhatsApp Traverent Bandung',
      href: buildWhatsAppBookingUrl({ locale }),
      external: true,
    },
  ];

  if (siteEnv.contactEmail) {
    links.push({
      id: 'social-email',
      icon: 'email',
      label: 'Email Traverent Bandung',
      href: `mailto:${siteEnv.contactEmail}`,
      external: false,
    });
  }

  if (siteEnv.instagramUrl) {
    links.push({
      id: 'social-instagram',
      icon: 'instagram',
      label: 'Instagram Traverent Bandung',
      href: siteEnv.instagramUrl,
      external: true,
    });
  }

  if (siteEnv.facebookUrl) {
    links.push({
      id: 'social-facebook',
      icon: 'facebook',
      label: 'Facebook Traverent Bandung',
      href: siteEnv.facebookUrl,
      external: true,
    });
  }

  return links;
}
