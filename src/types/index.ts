import type { ReactNode } from 'react';

export type Locale = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

/**
 * Strict baseline reusable component contract required across all modular UI components.
 */
export interface BaseComponentProps {
  heading?: string;
  subheading?: string;
  text?: string;
  children?: ReactNode;
  className?: string;
}

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export type SocialIconType = 'whatsapp' | 'email' | 'instagram' | 'facebook';

export interface SocialLinkItem {
  id: string;
  icon: SocialIconType;
  label: string;
  href: string;
  external?: boolean;
}

export type BenefitIconType = 'helmet' | 'bike' | 'pin';

export interface BenefitItem {
  id: string;
  icon: BenefitIconType;
  heading: LocalizedText;
  text: LocalizedText;
  highlightBrand?: boolean;
}

export interface MotorUnitItem {
  id: string;
  name: string;
  yearRange: string;
  transmission: string;
  cc: number;
  /** [12h, 24h] weekday in IDR */
  weekdayRates: [number, number];
  /** [12h, 24h] weekend/holiday in IDR */
  weekendRates: [number, number];
  /** [weekdayExtraPerHour, weekendExtraPerHour] in IDR */
  extraHourRates: [number, number];
  image: string;
  /** Demo booked day-offset ranges [startOffset, endOffset] */
  bookedRanges: [number, number][];
}

export interface ScheduleState {
  startDate: Date | null;
  endDate: Date | null;
  pickupTime: string | null;
  returnTime: string | null;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  city: string;
  avatar: string;
  quote: LocalizedText;
}

export interface BlogBulletItem {
  id: string;
  text: string;
}

export interface BlogSection {
  id: string;
  heading?: string;
  subheading?: string;
  paragraphs?: { id: string; text: string }[];
  bulletsLabel?: string;
  bullets?: BlogBulletItem[];
  recommendation?: string;
  ctaLabel?: string;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  publishedIso: string;
  publishedLabel: LocalizedText;
  readTime: LocalizedText;
  category: LocalizedText;
  author: string;
  authorAvatar: string;
  coverImage: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  keywords: string[];
  content: {
    id: BlogSection[];
    en: BlogSection[];
  };
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: (whatsappDisplay: string) => LocalizedText;
}

export interface AboutParagraphItem {
  id: string;
  prefix: LocalizedText;
  highlight: LocalizedText;
  suffix: LocalizedText;
  toneClass: string;
}

export interface TimePresetItem {
  id: string;
  value: string;
}
