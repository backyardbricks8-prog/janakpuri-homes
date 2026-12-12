import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG, getSiteBaseUrl } from '@/lib/site-config';
import { MapsQuotaBanner } from '@/components/providers/MapsQuotaBanner';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteBaseUrl()),
  title: {
    default: 'Janakpuri Homes — Luxury Real Estate & Property Consultancy',
    template: '%s | Janakpuri Homes',
  },
  description:
    'Exceptional homes, prime locations, and trusted residential and commercial property expertise in Janakpuri, New Delhi.',
  openGraph: {
    title: 'Janakpuri Homes — Luxury Real Estate & Property Consultancy',
    description:
      'Exceptional homes, prime locations, and trusted residential and commercial property expertise in Janakpuri, New Delhi.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Janakpuri Homes',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Janakpuri Homes — Luxury Real Estate & Property Consultancy',
    description:
      'Exceptional homes, prime locations, and trusted residential and commercial property expertise in Janakpuri, New Delhi.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'C5-B/13A, Street Number 3a, Janakpuri',
      addressLocality: 'New Delhi',
      addressRegion: 'DL',
      postalCode: '110058',
      addressCountry: 'IN',
    },
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body
        className="font-sans bg-[#F5F2EC] text-[#111111] antialiased selection:bg-[#C6A77B] selection:text-[#111111]"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <MapsQuotaBanner />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
