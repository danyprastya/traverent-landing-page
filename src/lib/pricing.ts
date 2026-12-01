import type { Locale, MotorUnitItem, ScheduleState } from '@/types';
import { PUBLIC_HOLIDAYS, EXTRA_MAX_HOURS } from '@/constants/units';
import { padTwo } from '@/lib/utils';

function combineDateTime(date: Date, time: string): Date {
  const [h, m] = time.split(':').map(Number);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), h || 0, m || 0, 0, 0);
}

function isHoliday(date: Date): boolean {
  const ymd = `${date.getFullYear()}-${padTwo(date.getMonth() + 1)}-${padTwo(date.getDate())}`;
  return PUBLIC_HOLIDAYS.includes(ymd) || PUBLIC_HOLIDAYS.includes(ymd.slice(5));
}

function isWeekendOrHoliday(date: Date): boolean {
  return [0, 5, 6].includes(date.getDay()) || isHoliday(date);
}

export interface RentalCalculation {
  valid: boolean;
  totalHours: number;
  durationLabel: string;
  subtotal: number;
}

export function calculateRentalEstimate(
  unit: MotorUnitItem,
  schedule: ScheduleState,
  locale: Locale
): RentalCalculation | null {
  const { startDate, endDate, pickupTime, returnTime } = schedule;
  if (!startDate || !endDate || !pickupTime || !returnTime) return null;

  const start = combineDateTime(startDate, pickupTime);
  const end = combineDateTime(endDate, returnTime);
  if (end <= start) return null;

  const totalHours = Math.ceil((end.getTime() - start.getTime()) / 3_600_000 - 1e-9);
  const fullDays = Math.floor(totalHours / 24);
  const remHours = totalHours - fullDays * 24;

  let subtotal = 0;
  for (let i = 0; i < fullDays; i++) {
    const dayDate = new Date(start.getTime() + i * 86_400_000);
    const rates = isWeekendOrHoliday(dayDate) ? unit.weekendRates : unit.weekdayRates;
    subtotal += rates[1];
  }

  if (remHours > 0) {
    const remDate = new Date(start.getTime() + fullDays * 86_400_000);
    const weekend = isWeekendOrHoliday(remDate);
    const rates = weekend ? unit.weekendRates : unit.weekdayRates;
    const extraRate = weekend ? unit.extraHourRates[1] : unit.extraHourRates[0];

    if (fullDays > 0 && remHours <= EXTRA_MAX_HOURS) {
      subtotal += remHours * extraRate;
    } else if (remHours <= 12) {
      subtotal += rates[0];
    } else if (remHours <= 12 + EXTRA_MAX_HOURS) {
      subtotal += rates[0] + (remHours - 12) * extraRate;
    } else {
      subtotal += rates[1];
    }
  }

  const dayWord = locale === 'en' ? 'days' : 'hari';
  const hrWord = locale === 'en' ? 'hrs' : 'jam';
  const durationLabel =
    fullDays > 0
      ? `${fullDays} ${dayWord}${remHours > 0 ? ` ${remHours} ${hrWord}` : ''}`
      : `${totalHours} ${hrWord}`;

  return {
    valid: true,
    totalHours,
    durationLabel,
    subtotal,
  };
}
