import type { MotorUnitItem, TimePresetItem } from '@/types';

export const EXTRA_MAX_HOURS = 3;

export const PUBLIC_HOLIDAYS: string[] = ['01-01', '05-01', '06-01', '08-17', '12-25'];

export const TIME_PRESETS: TimePresetItem[] = [
  { id: 'preset-0800', value: '08:00' },
  { id: 'preset-0900', value: '09:00' },
  { id: 'preset-1200', value: '12:00' },
  { id: 'preset-1600', value: '16:00' },
  { id: 'preset-1800', value: '18:00' },
];

export const MOTOR_UNITS: MotorUnitItem[] = [
  {
    id: 'unit-honda-new-beat',
    name: 'Honda New Beat',
    yearRange: '2022–2026',
    transmission: 'Matic',
    cc: 110,
    weekdayRates: [85000, 95000],
    weekendRates: [105000, 120000],
    extraHourRates: [10000, 15000],
    image: '/images/honda-new-beat-110cc.png',
    bookedRanges: [[2, 4]],
  },
  {
    id: 'unit-honda-new-vario',
    name: 'Honda New Vario',
    yearRange: '2022–2026',
    transmission: 'Matic',
    cc: 125,
    weekdayRates: [105000, 115000],
    weekendRates: [130000, 145000],
    extraHourRates: [15000, 20000],
    image: '/images/honda-new-vario-125cc.png',
    bookedRanges: [
      [0, 1],
      [6, 8],
    ],
  },
  {
    id: 'unit-yamaha-new-gear',
    name: 'Yamaha New Gear',
    yearRange: '2022–2026',
    transmission: 'Matic',
    cc: 125,
    weekdayRates: [95000, 105000],
    weekendRates: [115000, 130000],
    extraHourRates: [10000, 15000],
    image: '/images/yamaha-new-gear-125cc.png',
    bookedRanges: [],
  },
];
