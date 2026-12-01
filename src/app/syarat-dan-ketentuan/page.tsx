import type { Metadata } from 'next';
import { siteEnv } from '@/config/env';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { TermsView } from '@/components/sections/TermsView';

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan Sewa Motor',
  description:
    'Syarat dan ketentuan resmi sewa motor di Traverent Bandung: jam operasional, dokumen jaminan E-KTP & SIM C, verifikasi keamanan, serta ketentuan umum penyewaan.',
  keywords: [
    'syarat sewa motor bandung',
    'ketentuan rental motor bandung',
    'syarat dan ketentuan traverent',
    'jaminan sewa motor bandung',
  ],
  alternates: {
    canonical: '/syarat-dan-ketentuan',
  },
  openGraph: {
    type: 'website',
    url: `${siteEnv.siteUrl}/syarat-dan-ketentuan`,
    title: `Syarat & Ketentuan Sewa Motor | ${siteEnv.siteName}`,
    description:
      'Baca informasi lengkap jam operasional, persyaratan ID jaminan, dan ketentuan umum sewa motor di Traverent Bandung.',
  },
};

export default function SyaratDanKetentuanPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Beranda',
        item: siteEnv.siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Syarat & Ketentuan',
        item: `${siteEnv.siteUrl}/syarat-dan-ketentuan`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar variant="sticky" />
      <TermsView />
      <Footer />
    </>
  );
}
