'use client';

import { useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';

function sanitizeField(value: string, maxLen: number): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, ' ').trim().slice(0, maxLen);
}

export function PropertyEnquiryPanel({
  propertyTitle,
  block,
  transaction,
}: {
  propertyTitle: string;
  block: string;
  transaction: 'sale' | 'rent';
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    `Hello Janakpuri Homes, I am enquiring about "${propertyTitle}" (${
      transaction === 'sale' ? 'For Sale' : 'For Rent'
    } · ${block}, Janakpuri). Please share current availability and site visit timings.`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = sanitizeField(name, 100);
    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      setError('Please enter a valid phone or WhatsApp number (10–15 digits).');
      return;
    }

    setSubmitted(true);
  };

  const safeName = sanitizeField(name, 100);
  const safePhone = sanitizeField(phone, 20);
  const safeDate = sanitizeField(preferredDate, 20);
  const safeNotes = sanitizeField(notes, 600);

  const confirmViaWhatsAppHref = buildWhatsAppUrl(
    `Site Visit Request — Janakpuri Homes\nProperty Reference: ${propertyTitle} (${block})\nName: ${safeName}\nPhone: ${safePhone}\nPreferred Date: ${
      safeDate || 'Flexible'
    }\nNotes: ${safeNotes || 'None'}`
  );

  return (
    <aside className="bg-[#FFFFFF] border border-[#111111]/12 p-7 lg:p-8 space-y-6 lg:sticky lg:top-24">
      <div className="space-y-2 pb-5 border-b border-[#111111]/10">
        <p className="text-xs tracking-[0.16em] uppercase text-[#A6885E]">
          Direct Advisory Desk
        </p>
        <h2 className="font-serif text-2xl text-[#111111]">
          Enquire or Book a Site Visit
        </h2>
        <p className="text-xs text-[#111111]/65">
          Speak directly with our Janakpuri office for verified availability, exact pricing, and
          accompanied tours.
        </p>
      </div>

      {/* Immediate Direct Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors"
        >
          Enquire on WhatsApp
          <ArrowUpRight className="w-4 h-4" />
        </a>
        <a
          href={SITE_CONFIG.phoneHref}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs tracking-[0.1em] uppercase font-medium border border-[#111111]/25 text-[#111111] hover:border-[#111111] transition-colors tabular-nums"
        >
          <Phone className="w-4 h-4" />
          Call {SITE_CONFIG.phoneDisplay}
        </a>
      </div>

      {/* Site Visit Booking Form */}
      <div className="pt-4 border-t border-[#111111]/10">
        {submitted ? (
          <div className="bg-[#F5F2EC] p-6 space-y-4 border border-[#C6A77B]">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#A6885E] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="font-serif text-xl text-[#111111]">
                  Site Visit Request Recorded
                </h3>
                <p className="text-xs text-[#111111]/75 leading-relaxed">
                  Thank you, {safeName}. Our advisor will call {safePhone} to confirm your accompanied tour
                  for {propertyTitle}.
                </p>
              </div>
            </div>
            <a
              href={confirmViaWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs tracking-[0.08em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors"
            >
              Send Instant WhatsApp Confirmation
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-xs underline text-[#111111]/65 hover:text-[#111111]"
            >
              Edit request details
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#111111]">
              <Calendar className="w-4 h-4 text-[#A6885E]" />
              <span>Schedule a Private Site Visit</span>
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs text-red-800 bg-red-50 border border-red-200 px-3 py-2"
              >
                {error}
              </p>
            )}

            <div className="space-y-1">
              <label htmlFor="visit-name" className="block text-xs text-[#111111]/75">
                Full Name *
              </label>
              <input
                id="visit-name"
                type="text"
                autoComplete="name"
                maxLength={100}
                required
                aria-invalid={Boolean(error)}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="visit-phone" className="block text-xs text-[#111111]/75">
                Phone / WhatsApp *
              </label>
              <input
                id="visit-phone"
                type="tel"
                autoComplete="tel"
                maxLength={20}
                required
                aria-invalid={Boolean(error)}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-3.5 py-2.5 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] tabular-nums focus:outline-none focus:border-[#C6A77B]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="visit-date" className="block text-xs text-[#111111]/75">
                Preferred Visit Date
              </label>
              <input
                id="visit-date"
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="visit-notes" className="block text-xs text-[#111111]/75">
                Requirements (Optional)
              </label>
              <textarea
                id="visit-notes"
                rows={2}
                maxLength={600}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Preferred floor, budget range, or timeline"
                className="w-full px-3.5 py-2 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 text-xs tracking-[0.1em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors"
            >
              Book Site Visit
            </button>
          </form>
        )}
      </div>
    </aside>
  );
}
