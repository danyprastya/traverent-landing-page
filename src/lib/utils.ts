import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Locale } from '@/types';
import { DAYS_FULL, MONTHS_FULL } from '@/constants/dictionary';

/**
 * Merges default Tailwind classes with custom override classes without style collisions.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export function formatShortDate(date: Date, locale: Locale): string {
  const days = DAYS_FULL[locale];
  const months = MONTHS_FULL[locale];
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
}

export function isSameDay(a: Date | null, b: Date | null): boolean {
  return Boolean(a && b && a.getTime() === b.getTime());
}
