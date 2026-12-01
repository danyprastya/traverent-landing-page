import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { buildWhatsAppBookingUrl } from '@/lib/whatsapp';

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar variant="sticky" />
      <main className="container-narrow flex flex-1 flex-col items-center justify-center py-20 text-center">
        <p className="badge-note">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 max-w-md text-xs leading-relaxed text-neutral-500">
          Halaman yang Anda cari tidak tersedia atau sudah dipindahkan. Silakan kembali ke beranda atau hubungi kami via WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            Kembali ke Beranda
          </Link>
          <a
            href={buildWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-unit-cta w-auto px-5"
          >
            Hubungi via WhatsApp
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
