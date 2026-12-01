import type { BenefitItem } from '@/types';

export const BENEFIT_ITEMS: BenefitItem[] = [
  {
    id: 'benefit-gear',
    icon: 'helmet',
    heading: {
      id: 'Helm, Jas Hujan, & Gembok',
      en: 'Helmets, Raincoats & Padlock',
    },
    text: {
      id: 'Setiap unit dilengkapi dengan 2 helm, 2 jas hujan & gembok (berdasarkan permintaan untuk periode sewa jangka panjang).',
      en: 'Each unit includes 2 helmets, 2 raincoats & a padlock (upon request for long-term rentals).',
    },
  },
  {
    id: 'benefit-condition',
    icon: 'bike',
    heading: {
      id: 'Motor Baru & Terawat',
      en: 'New & Well-Maintained Bikes',
    },
    text: {
      id: ' menyediakan unit Honda terbaru & terawat.',
      en: ' provides the latest & well-maintained Honda units.',
    },
    highlightBrand: true,
  },
  {
    id: 'benefit-delivery',
    icon: 'pin',
    heading: {
      id: 'Antar Jemput Hotel',
      en: 'Hotel Delivery & Pickup',
    },
    text: {
      id: 'Tersedia layanan antar-ambil ke hotel.',
      en: 'Hotel delivery and pickup service is available.',
    },
  },
];
