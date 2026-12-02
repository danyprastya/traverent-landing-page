import type { MetadataRoute } from 'next';
import { siteEnv } from '@/config/env';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteEnv.siteName} - Sewa Motor di Bandung`,
    short_name: siteEnv.siteName,
    description:
      'Layanan sewa motor matic murah dan terawat di Bandung dengan fasilitas helm, jas hujan, dan antar-jemput hotel.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
