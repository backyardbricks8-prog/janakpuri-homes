export const SITE_CONFIG = {
  brandName: 'Janakpuri Homes',
  domain: 'https://janakpurihomes.com',
  phoneDisplay: '+91 95990 99209',
  phoneRaw: '9599099209',
  phoneHref: 'tel:+919599099209',
  whatsappNumber: '919599099209',
  email: 'janakpurihomes@gmail.com',
  emailHref: 'mailto:janakpurihomes@gmail.com',
  address: 'C5-B/13A, Street Number 3a, Janakpuri, New Delhi, Delhi 110058',
  shortAddress: 'C5-B/13A, Street No. 3a, Janakpuri, New Delhi 110058',
  coordinates: {
    lat: 28.6186,
    lng: 77.0984,
  },
  officeHours: 'Monday – Sunday · 10:00 AM to 7:30 PM IST (By Prior Appointment Recommended)',
} as const;

export function getSiteBaseUrl(): string {
  const candidates = [
    process.env.APP_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  ];

  for (const candidate of candidates) {
    if (candidate && /^https?:\/\/[^/\s]+/i.test(candidate.trim())) {
      return candidate.trim().replace(/\/+$/, '');
    }
  }

  return SITE_CONFIG.domain;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
