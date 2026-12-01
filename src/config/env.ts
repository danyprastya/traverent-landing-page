/**
 * Centralized environment variable access.
 * Never hardcode contact numbers, emails, or deployment URLs inside UI components.
 */
export const siteEnv = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://sewamotordibandung.com').replace(/\/$/, ''),
  siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'Traverent Bandung',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || '',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || '',
  businessAddress: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || '',
  geoLat: Number(process.env.NEXT_PUBLIC_GEO_LAT || -6.9318),
  geoLng: Number(process.env.NEXT_PUBLIC_GEO_LNG || 107.5952),
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
} as const;
