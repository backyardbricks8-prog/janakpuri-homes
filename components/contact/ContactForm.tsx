'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/site-config';

const ENQUIRY_TYPES = [
  'Book a Site Visit',
  'Buying a Property',
  'Selling a Property',
  'Rental Assistance',
  'Commercial Leasing',
  'Investment Consultation',
  'Documentation Support',
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service');
  const initialIntent = searchParams.get('intent');

  const defaultTopic =
    initialService && ENQUIRY_TYPES.includes(initialService)
      ? initialService
      : initialIntent === 'site-visit'
        ? 'Book a Site Visit'
        : 'Buying a Property';

  return <ContactFormInner key={searchParams.toString()} defaultTopic={defaultTopic} />;
}

function ContactFormInner({ defaultTopic }: { defaultTopic: string }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(defaultTopic);
  const [preferredBlock, setPreferredBlock] = useState('Any Janakpuri Block');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: { name?: string; phone?: string; email?: string; message?: string } = {};

    if (name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief note about your property requirement (at least 10 characters).';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappSummaryHref = buildWhatsAppUrl(
    `Enquiry for Janakpuri Homes\nTopic: ${topic}\nPreferred Block: ${preferredBlock}\nName: ${name}\nPhone: ${phone}\nEmail: ${
      email || 'Not provided'
    }\nRequirement: ${message}`
  );

  if (submitted) {
    return (
      <div className="bg-[#FFFFFF] border border-[#C6A77B] p-8 lg:p-10 space-y-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#A6885E] shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h2 className="font-serif text-3xl text-[#111111]">
              Enquiry Received
            </h2>
            <p className="text-sm text-[#111111]/75 leading-relaxed">
              Thank you, {name}. Your {topic.toLowerCase()} enquiry for {preferredBlock} is ready.
              Our Janakpuri advisory desk will reach out on <span className="tabular-nums font-medium">{phone}</span>.
            </p>
          </div>
        </div>

        <div className="bg-[#F5F2EC] p-5 text-xs text-[#111111]/80 space-y-1.5 border border-[#111111]/10">
          <p><span className="font-medium">Topic:</span> {topic}</p>
          <p><span className="font-medium">Preferred Area:</span> {preferredBlock}</p>
          <p><span className="font-medium">Notes:</span> {message}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={whatsappSummaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors"
          >
            Send Directly on WhatsApp
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs underline text-[#111111]/70 hover:text-[#111111]"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] border border-[#111111]/10 p-8 lg:p-10 space-y-6"
    >
      <div className="space-y-1.5 pb-4 border-b border-[#111111]/10">
        <p className="text-xs tracking-[0.16em] uppercase text-[#A6885E]">
          Private Consultation Form
        </p>
        <h2 className="font-serif text-3xl text-[#111111]">Send Your Requirement</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-medium text-[#111111]">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
          />
          {errors.name && <p className="text-xs text-red-700">{errors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="block text-xs font-medium text-[#111111]">
            Phone / WhatsApp Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-4 py-3 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] tabular-nums focus:outline-none focus:border-[#C6A77B]"
          />
          {errors.phone && <p className="text-xs text-red-700">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-medium text-[#111111]">
            Email Address (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
          />
          {errors.email && <p className="text-xs text-red-700">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-topic" className="block text-xs font-medium text-[#111111]">
            How Can We Assist?
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-4 py-3 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-block" className="block text-xs font-medium text-[#111111]">
          Preferred Janakpuri Block / Pocket
        </label>
        <select
          id="contact-block"
          value={preferredBlock}
          onChange={(e) => setPreferredBlock(e.target.value)}
          className="w-full px-4 py-3 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
        >
          <option value="Any Janakpuri Block">Any Janakpuri Block</option>
          <option value="Block A">Block A</option>
          <option value="Block B">Block B</option>
          <option value="Block C (incl. C5-B)">Block C (incl. C5-B)</option>
          <option value="Block D">Block D</option>
          <option value="District Centre / Commercial Corridor">
            District Centre / Commercial Corridor
          </option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-medium text-[#111111]">
          Requirement Details *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us whether you are looking for a builder floor, DDA flat, independent house, or commercial space, along with your preferred timeline."
          className="w-full px-4 py-3 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
        />
        {errors.message && <p className="text-xs text-red-700">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3.5 text-xs tracking-[0.12em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors"
      >
        Submit Enquiry
      </button>
    </form>
  );
}
