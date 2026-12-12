import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Janakpuri Homes, I would like to enquire about residential or commercial properties in Janakpuri.'
  );

  return (
    <footer className="bg-[#111111] text-[#F5F2EC] border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/10">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-serif text-3xl tracking-[0.08em] uppercase text-[#FFFFFF]">
              Janakpuri Homes
            </p>
            <p className="text-sm leading-relaxed text-[#F5F2EC]/75 max-w-md">
              Real estate & property consultancy dedicated to Janakpuri, New Delhi.
              Advisory across boutique builder floors, DDA flats, independent residences,
              and prime commercial spaces.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs tracking-[0.08em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors whitespace-nowrap"
              >
                WhatsApp Desk
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs tracking-[0.08em] uppercase font-medium border border-white/20 text-[#FFFFFF] hover:border-[#C6A77B] hover:text-[#C6A77B] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs tracking-[0.14em] uppercase text-[#C6A77B]">Explore</h3>
            <ul className="space-y-3 text-sm text-[#F5F2EC]/80">
              <li>
                <Link href="/properties" className="hover:text-[#FFFFFF] transition-colors">
                  Property Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?transaction=sale"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Properties for Sale
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?transaction=rent"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Properties for Rent
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#FFFFFF] transition-colors">
                  Consultancy Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FFFFFF] transition-colors">
                  About Janakpuri Homes
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs tracking-[0.14em] uppercase text-[#C6A77B]">Categories</h3>
            <ul className="space-y-3 text-sm text-[#F5F2EC]/80">
              <li>
                <Link
                  href="/properties?category=builder-floor"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Builder Floors
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?category=dda-flat"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  DDA Flats
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?category=residential-apartment"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Residential Homes
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?category=commercial"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Commercial Spaces
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs tracking-[0.14em] uppercase text-[#C6A77B]">
              Verified Office
            </h3>
            <div className="space-y-3 text-sm text-[#F5F2EC]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A77B] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A77B] shrink-0" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-[#FFFFFF] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A77B] shrink-0" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="hover:text-[#FFFFFF] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F2EC]/55">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} · Janakpuri, New Delhi
          </p>
          <p>
            Illustrative architectural visuals are presented alongside verified consultancy
            mandates. Availability & pricing confirmed directly on enquiry.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.07] text-center">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#F5F2EC]/45">
            Developed by{' '}
            <a
              href="https://www.instagram.com/falconmedia.india/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-block text-[#F5F2EC]/70 hover:text-[#C6A77B] transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#C6A77B] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
            >
              Falcon Media
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
