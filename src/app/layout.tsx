import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { LocaleProvider } from '@/context/LocaleContext';
import { siteEnv } from '@/config/env';
import { PRIMARY_SEO_KEYWORDS } from '@/constants/seo';
import './globals.css';

const plusJakarta = localFont({
  src: './fonts/PlusJakartaSans-Variable.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
  variable: '--font-jakarta',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2563eb',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteEnv.siteUrl),
  title: {
    default: `Sewa Motor di Bandung Murah, Antar Jemput Hotel | ${siteEnv.siteName}`,
    template: `%s | ${siteEnv.siteName}`,
  },
  description:
    'Sewa motor di Bandung mulai Rp 85.000/12 jam bersama Traverent Bandung. Rental motor matic Honda Beat, Vario 125, & Yamaha Gear terawat, gratis 2 helm SNI & 2 jas hujan, siap antar-jemput hotel & stasiun.',
  keywords: PRIMARY_SEO_KEYWORDS,
  category: 'travel',
  authors: [{ name: siteEnv.siteName, url: siteEnv.siteUrl }],
  creator: siteEnv.siteName,
  publisher: siteEnv.siteName,
  verification: siteEnv.googleSiteVerification
    ? { google: siteEnv.googleSiteVerification }
    : undefined,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    url: siteEnv.siteUrl,
    siteName: siteEnv.siteName,
    title: `Sewa Motor di Bandung Murah & Terawat | ${siteEnv.siteName}`,
    description:
      'Sewa motor matic terbaru di Bandung mulai Rp 85.000/12 jam. Lengkap 2 helm, 2 jas hujan, & layanan antar-jemput hotel. Pesan cepat via WhatsApp!',
    images: [
      {
        url: '/images/hero-section.png',
        width: 1200,
        height: 630,
        alt: `Sewa Motor di Bandung - ${siteEnv.siteName}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Sewa Motor di Bandung | ${siteEnv.siteName}`,
    description:
      'Rental motor matic prima di Bandung mulai Rp 85.000/12 jam dengan layanan antar-jemput hotel.',
    images: ['/images/hero-section.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
