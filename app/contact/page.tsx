import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';
import { ContactForm } from '@/components/contact/ContactForm';
import { JanakpuriOfficeMap } from '@/components/contact/JanakpuriOfficeMap';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact & Site Visits',
  description:
    'Visit Janakpuri Homes at C5-B/13A, Street Number 3a, Janakpuri, New Delhi 110058. Call +91 95990 99209 or WhatsApp to schedule a site visit.',
};

export default function ContactPage() {
  const mapsApiKey =
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    '';

  const whatsappHref = buildWhatsAppUrl(
    'Hello Janakpuri Homes, I would like to connect regarding a property in Janakpuri.'
  );

  return (
    <div className="bg-[#F5F2EC] text-[#111111] pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-16">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
            Connect With Us
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#111111] text-balance">
            Contact Janakpuri Homes
          </h1>
          <p className="text-base text-[#111111]/75 leading-relaxed">
            Schedule an accompanied site visit, discuss a property sale or lease mandate, or visit
            our advisory office in Janakpuri.
          </p>
        </header>

        {/* Form + Direct Office Info Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="bg-[#FFFFFF] border border-[#111111]/10 p-10 text-sm text-[#111111]/60">
                  Loading consultation form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#111111] text-[#F5F2EC] p-8 lg:p-10 space-y-7">
              <div className="space-y-2 pb-5 border-b border-white/10">
                <p className="text-xs tracking-[0.16em] uppercase text-[#C6A77B]">
                  Verified Office Information
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
                  {SITE_CONFIG.brandName}
                </h2>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C6A77B] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="block text-[11px] tracking-[0.12em] uppercase text-[#F5F2EC]/55">
                      Office Address
                    </span>
                    <p className="text-[#FFFFFF] leading-relaxed">{SITE_CONFIG.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#C6A77B] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="block text-[11px] tracking-[0.12em] uppercase text-[#F5F2EC]/55">
                      Telephone & WhatsApp
                    </span>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="block text-[#FFFFFF] hover:text-[#C6A77B] transition-colors tabular-nums text-base font-medium"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#C6A77B] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="block text-[11px] tracking-[0.12em] uppercase text-[#F5F2EC]/55">
                      Email
                    </span>
                    <a
                      href={SITE_CONFIG.emailHref}
                      className="block text-[#FFFFFF] hover:text-[#C6A77B] transition-colors break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors whitespace-nowrap"
                >
                  WhatsApp Now
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs tracking-[0.1em] uppercase font-medium border border-white/25 text-[#FFFFFF] hover:border-[#C6A77B] hover:text-[#C6A77B] transition-colors whitespace-nowrap"
                >
                  Call Office
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Interactive Google Map */}
        <section className="space-y-5 pt-6 border-t border-[#111111]/12">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Location Map
            </p>
            <h2 className="font-serif text-3xl text-[#111111]">
              Find Us in Block C5-B, Janakpuri
            </h2>
          </div>
          <JanakpuriOfficeMap apiKey={mapsApiKey} />
        </section>
      </div>
    </div>
  );
}
