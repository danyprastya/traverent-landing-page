import { siteEnv } from '@/config/env';
import type { Locale, MotorUnitItem, ScheduleState } from '@/types';
import { calculateRentalEstimate } from '@/lib/pricing';
import { formatRupiah, formatShortDate } from '@/lib/utils';

/**
 * Generates a direct WhatsApp URL replacing all legacy booking-form redirects.
 */
export function buildWhatsAppBookingUrl(options?: {
  unit?: MotorUnitItem;
  schedule?: ScheduleState;
  locale?: Locale;
}): string {
  const locale = options?.locale ?? 'id';
  const unit = options?.unit;
  const schedule = options?.schedule;
  const phone = siteEnv.whatsappNumber;

  let message: string;

  if (unit && schedule?.startDate && schedule?.endDate) {
    const startStr = `${formatShortDate(schedule.startDate, locale)}${
      schedule.pickupTime ? ` (${schedule.pickupTime})` : ''
    }`;
    const endStr = `${formatShortDate(schedule.endDate, locale)}${
      schedule.returnTime ? ` (${schedule.returnTime})` : ''
    }`;
    const estimate = calculateRentalEstimate(unit, schedule, locale);

    if (locale === 'en') {
      const lines = [
        `Hello ${siteEnv.siteName}, I would like to book a motorbike:`,
        `- Unit: ${unit.name} (${unit.cc} cc)`,
        `- Pickup: ${startStr}`,
        `- Return: ${endStr}`,
      ];
      if (estimate) {
        lines.push(`- Duration: ${estimate.durationLabel}`);
        lines.push(`- Estimated Rate: ${formatRupiah(estimate.subtotal)}`);
      }
      lines.push('', 'Could you confirm unit availability? Thank you!');
      message = lines.join('\n');
    } else {
      const lines = [
        `Halo ${siteEnv.siteName}, saya ingin menyewa motor:`,
        `- Unit: ${unit.name} (${unit.cc} cc)`,
        `- Mulai Sewa: ${startStr}`,
        `- Selesai Sewa: ${endStr}`,
      ];
      if (estimate) {
        lines.push(`- Durasi: ${estimate.durationLabel}`);
        lines.push(`- Estimasi Biaya: ${formatRupiah(estimate.subtotal)}`);
      }
      lines.push('', 'Apakah unit tersebut tersedia untuk jadwal ini? Terima kasih!');
      message = lines.join('\n');
    }
  } else if (unit) {
    message =
      locale === 'en'
        ? `Hello ${siteEnv.siteName}, I am interested in renting ${unit.name} (${unit.cc} cc). Could I check its availability?`
        : `Halo ${siteEnv.siteName}, saya tertarik untuk menyewa unit ${unit.name} (${unit.cc} cc). Boleh info ketersediaannya?`;
  } else {
    message =
      locale === 'en'
        ? `Hello ${siteEnv.siteName}, I am interested in renting a motorbike in Bandung. Could I check unit availability?`
        : `Halo ${siteEnv.siteName}, saya tertarik untuk sewa motor di Bandung. Boleh tanya ketersediaan unitnya?`;
  }

  const baseUrl = phone ? `https://wa.me/${phone}` : 'https://wa.me/';
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
