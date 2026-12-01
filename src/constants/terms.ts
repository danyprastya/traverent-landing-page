import type { LocalizedText } from '@/types';

export interface TermsListItem {
  id: string;
  leadBold?: LocalizedText;
  text: LocalizedText;
  subline?: LocalizedText;
}

export interface TermsParagraphItem {
  id: string;
  text: LocalizedText;
  italicQuote?: boolean;
}

export interface TermsSectionItem {
  id: string;
  number: string;
  heading: LocalizedText;
  intro?: LocalizedText;
  items?: TermsListItem[];
  outroParagraphs?: TermsParagraphItem[];
}

export const TERMS_PAGE_META = {
  badge: {
    id: 'Dokumen Resmi Penyewaan',
    en: 'Official Rental Policy',
  },
  title: {
    id: 'Syarat & Ketentuan',
    en: 'Terms & Conditions',
  },
  subtitle: {
    id: 'Berikut ini adalah Syarat & Ketentuan resmi jika kamu ingin menyewa motor di Traverent Bandung.',
    en: 'Below are the official Terms & Conditions for renting a motorbike at Traverent Bandung.',
  },
  ctaHeading: {
    id: 'Sudah siap menyewa motor di Bandung?',
    en: 'Ready to rent a motorbike in Bandung?',
  },
  ctaText: {
    id: 'Jika masih ada pertanyaan mengenai persyaratan dokumen atau jaminan identitas, silakan hubungi admin kami via WhatsApp.',
    en: 'If you have any questions regarding required documents or ID deposits, feel free to chat with our admin on WhatsApp.',
  },
  ctaButton: {
    id: 'Hubungi Admin via WhatsApp',
    en: 'Chat Admin on WhatsApp',
  },
} as const;

export const TERMS_SECTIONS: TermsSectionItem[] = [
  {
    id: 'terms-operating-hours',
    number: '01',
    heading: {
      id: 'Jam Operasional',
      en: 'Operating Hours',
    },
    items: [
      {
        id: 'op-daily',
        leadBold: { id: 'Setiap Hari', en: 'Daily Service Hours' },
        text: { id: 'Pukul 08.00 – 21.00 WIB', en: '08:00 – 21:00 WIB (GMT+7)' },
      },
      {
        id: 'op-reservation',
        leadBold: { id: 'Layanan Reservasi', en: 'Reservation Hours' },
        text: { id: 'Pukul 08.00 – 22.00 WIB', en: '08:00 – 22:00 WIB (GMT+7)' },
      },
    ],
  },
  {
    id: 'terms-id-verification',
    number: '02',
    heading: {
      id: 'ID Jaminan dan Verifikasi Keamanan',
      en: 'ID Deposit & Security Verification',
    },
    intro: {
      id: 'Penyewa wajib menyerahkan minimal 2 ID Jaminan asli, yaitu:',
      en: 'Renters are required to provide at least 2 original ID documents as security deposit:',
    },
    items: [
      {
        id: 'id-ektp',
        leadBold: { id: 'E-KTP', en: 'National ID Card (E-KTP)' },
        text: { id: '(Wajib)', en: '(Mandatory for Indonesian citizens)' },
      },
      {
        id: 'id-secondary',
        leadBold: { id: 'Satu ID Pendukung Lainnya', en: 'One Secondary Official ID' },
        text: {
          id: '(SIM A | NPWP | KIS | PASSPORT | STNK Pribadi) – pilih salah satu',
          en: '(Driver License SIM A | Tax ID NPWP | KIS | Passport | Personal Vehicle Registration) – choose one',
        },
      },
    ],
    outroParagraphs: [
      {
        id: 'id-note-original',
        text: {
          id: 'Kedua ID harus ASLI, bukan fotokopi.',
          en: 'Both IDs must be ORIGINAL physical documents, not photocopies.',
        },
      },
      {
        id: 'id-note-hold',
        text: {
          id: 'ID jaminan adalah identitas yang akan kami tahan selama masa sewa berlangsung dan dikembalikan utuh setelah sewa selesai.',
          en: 'The deposit IDs are held securely during the rental period and returned immediately upon motorbike return.',
        },
      },
      {
        id: 'id-note-foreigner',
        text: {
          id: '“For you who are International Tourist please prepare the original and also the copy of your passport.”',
          en: '“For International Tourists, please prepare both your original passport and a copy of your passport.”',
        },
        italicQuote: true,
      },
      {
        id: 'id-note-privacy',
        text: {
          id: 'Semua data akan diverifikasi oleh tim verifikasi & admin WhatsApp (seluruh data yang masuk dijamin keamanannya).',
          en: 'All submitted information is verified by our verification team & WhatsApp admin (your personal data security is strictly protected).',
        },
      },
      {
        id: 'id-note-right-to-refuse',
        text: {
          id: 'Apabila tim verifikasi menemukan hal yang janggal, maka Traverent Bandung berhak menolak reservasi demi alasan keamanan.',
          en: 'If our verification team identifies any irregularities, Traverent Bandung reserves the right to decline the reservation for security reasons.',
        },
      },
    ],
  },
  {
    id: 'terms-general-rules',
    number: '03',
    heading: {
      id: 'Ketentuan Umum',
      en: 'General Terms & Conditions',
    },
    items: [
      {
        id: 'gen-age',
        text: {
          id: 'Berusia minimal 17 tahun.',
          en: 'Minimum renter age is 17 years old.',
        },
      },
      {
        id: 'gen-license',
        text: {
          id: 'Wajib memiliki SIM C / surat izin mengemudi sah yang masih berlaku. Jika tidak, maka segala risiko di jalan raya ditanggung sepenuhnya oleh penyewa.',
          en: 'Must hold a valid motorcycle driving license (SIM C / International Driving Permit). Otherwise, all road risks are borne entirely by the renter.',
        },
      },
      {
        id: 'gen-identity',
        text: {
          id: 'Memiliki E-KTP atau Passport bagi WNA, serta identitas pendukung lainnya.',
          en: 'Must hold a valid E-KTP (or Passport for foreign nationals) along with a supporting ID.',
        },
      },
      {
        id: 'gen-deposit',
        text: {
          id: 'Menyerahkan 2 ID Jaminan berupa E-KTP + Identitas lainnya sesuai ketentuan pada bagian ID Jaminan.',
          en: 'Submit 2 original deposit IDs (E-KTP + 1 supporting ID) as detailed in the ID Deposit section above.',
        },
      },
      {
        id: 'gen-traffic-law',
        text: {
          id: 'Penyewa motor wajib menjaga dan menggunakan motor sebaik-baiknya sesuai dengan peraturan lalu lintas dan hukum yang berlaku di Negara Republik Indonesia.',
          en: 'Renters must take proper care of the motorbike and ride in full compliance with Indonesian traffic regulations and laws.',
        },
      },
      {
        id: 'gen-liability',
        text: {
          id: 'Selama masa sewa motor, segala hal yang berkaitan dengan penggunaan sepeda motor menjadi tanggung jawab pribadi penyewa.',
          en: 'Throughout the rental period, all matters arising from the operation and use of the motorbike are the personal responsibility of the renter.',
        },
      },
      {
        id: 'gen-misuse',
        text: {
          id: 'Traverent Bandung tidak bertanggung jawab atas penyalahgunaan kendaraan selama masa sewa.',
          en: 'Traverent Bandung is not liable for any misuse of the vehicle during the rental period.',
        },
      },
      {
        id: 'gen-damage-loss',
        text: {
          id: 'Jika terjadi kerusakan atau kehilangan pada unit motor maupun perlengkapan yang disewa, maka penyewa (atau keluarga penyewa) wajib mengganti sesuai dengan jumlah kerugian yang ditimbulkan.',
          en: 'In the event of damage or loss to the motorbike or included accessories, the renter (or renter’s family/guarantor) must compensate the full cost of the loss incurred.',
        },
      },
      {
        id: 'gen-no-refund',
        leadBold: { id: 'Kebijakan No Refund:', en: 'No-Refund Policy:' },
        text: {
          id: 'Jika terjadi pengembalian unit mendadak sebelum masa sewa berakhir, maka tidak akan ada refund / uang kembali. Kami menerapkan sistem no refund, sehingga seluruh transaksi harap dicermati terlebih dahulu.',
          en: 'Early motorbike returns prior to the agreed end time are non-refundable. Please review your rental schedule carefully before confirming.',
        },
      },
      {
        id: 'gen-reschedule',
        text: {
          id: 'Jika terjadi perubahan jadwal, perpanjangan sewa, dan/atau penggantian lokasi antar-ambil secara mendadak, maka Traverent Bandung berhak menerima atau menolaknya demi kelancaran jadwal sewa bersama.',
          en: 'Sudden requests for schedule changes, rental extensions, or delivery/pickup location changes are subject to approval based on fleet schedule availability.',
        },
      },
      {
        id: 'gen-agreement',
        text: {
          id: 'Dengan ditandatanganinya formulir serah-terima sewa, maka pihak penyewa dianggap telah mengerti dan wajib menaati seluruh peraturan yang berlaku di Traverent Bandung.',
          en: 'By signing the rental handover form, the renter acknowledges and agrees to abide by all regulations enforced by Traverent Bandung.',
        },
      },
      {
        id: 'gen-third-party',
        leadBold: { id: 'Larangan Pindah Tangan:', en: 'Strict Non-Transferability:' },
        text: {
          id: 'Tidak diperkenankan memindahtangankan unit motor dan/atau seluruh kelengkapan fasilitas maupun surat-surat kendaraan kepada pihak ketiga dalam bentuk apa pun. Jika hal tersebut dilakukan, tindakan hukum akan ditempuh oleh Traverent Bandung.',
          en: 'Transferring, sub-leasing, or pledging the motorbike, accessories, or vehicle documents to any third party in any form is strictly prohibited and will be prosecuted under Indonesian law.',
        },
      },
    ],
  },
];
