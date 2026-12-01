import type { FaqItem } from '@/types';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-requirements',
    question: {
      id: 'Apa saja syarat sewa motor?',
      en: 'What are the requirements to rent a motorbike?',
    },
    answer: () => ({
      id: 'Siapkan KTP asli dan SIM C yang masih berlaku. Detail verifikasi tambahan dikonfirmasi langsung oleh admin saat reservasi via WhatsApp.',
      en: 'Prepare your original ID card (KTP/Passport) and a valid motorcycle license (SIM C). Additional verification details are confirmed by our admin on WhatsApp.',
    }),
  },
  {
    id: 'faq-delivery',
    question: {
      id: 'Apakah ada layanan antar jemput?',
      en: 'Is delivery and pickup service available?',
    },
    answer: () => ({
      id: 'Ya, tersedia layanan antar-ambil motor ke hotel, stasiun, atau penginapan di area Kota Bandung.',
      en: 'Yes, motorbike delivery and pickup to hotels, stations, or accommodations in the Bandung area is available.',
    }),
  },
  {
    id: 'faq-equipment',
    question: {
      id: 'Apakah helm dan jas hujan disediakan?',
      en: 'Are helmets and raincoats provided?',
    },
    answer: () => ({
      id: 'Setiap unit motor sudah dilengkapi dengan 2 helm bersih, 2 jas hujan, dan gembok pengaman.',
      en: 'Every motorbike unit comes equipped with 2 clean helmets, 2 raincoats, and a padlock.',
    }),
  },
  {
    id: 'faq-late-return',
    question: {
      id: 'Bagaimana jika terlambat mengembalikan motor?',
      en: 'What if I return the motorbike late?',
    },
    answer: () => ({
      id: 'Maksimal tambahan 3 jam dengan tarif extra hours mulai Rp 10.000/jam. Lebih dari 3 jam berlaku tarif normal paket 12 jam.',
      en: 'Up to 3 extra hours are charged starting from Rp 10,000/hr. Beyond 3 hours, the standard 12-hour package rate applies.',
    }),
  },
  {
    id: 'faq-long-term',
    question: {
      id: 'Apakah bisa sewa jangka panjang?',
      en: 'Can I rent for a long-term period?',
    },
    answer: (waDisplay) => ({
      id: `Bisa. Hubungi admin kami melalui WhatsApp${waDisplay ? ` di ${waDisplay}` : ''} untuk penawaran khusus sewa mingguan atau bulanan.`,
      en: `Yes. Contact our admin via WhatsApp${waDisplay ? ` at ${waDisplay}` : ''} for special weekly or monthly rental packages.`,
    }),
  },
  {
    id: 'faq-reservation',
    question: {
      id: 'Bagaimana cara reservasi?',
      en: 'How do I make a reservation?',
    },
    answer: (waDisplay) => ({
      id: `Pilih jadwal dan klik tombol Sewa Sekarang pada unit motor pilihan Anda untuk terhubung otomatis ke WhatsApp admin${waDisplay ? ` (${waDisplay})` : ''}.`,
      en: `Select your rental schedule and click Book Now on your preferred motorbike to connect directly with our WhatsApp admin${waDisplay ? ` (${waDisplay})` : ''}.`,
    }),
  },
];
