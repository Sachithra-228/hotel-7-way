'use client';

import { FormEvent, useState } from 'react';
import type { HTMLInputTypeAttribute } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteData } from '@/data/siteData';

type FormState = {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  message: string;
};

const initialState: FormState = {
  name: '',
  phone: '',
  email: '',
  checkIn: '',
  checkOut: '',
  message: ''
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage('Thank you. Your booking inquiry was received. We will contact you shortly.');
    setForm(initialState);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-width grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact & Booking"
            title="Send your inquiry and plan your stay"
            description="Share your stay details and our team will follow up with room availability and booking guidance."
          />

          <div className="mt-8 flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href={`https://wa.me/${siteData.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-espresso transition hover:bg-sand"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
            <a
              href={`tel:${siteData.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cocoa/20 px-5 py-3 text-sm font-semibold text-espresso transition hover:bg-beige/40"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>
        </div>

        <div className="card-surface p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Name"
                type="text"
                value={form.name}
                onChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
                required
              />
              <Input
                label="Phone"
                type="tel"
                value={form.phone}
                onChange={(value) => setForm((prev) => ({ ...prev, phone: value }))}
                required
              />
            </div>

            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(value) => setForm((prev) => ({ ...prev, email: value }))}
              required
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Check-in Date"
                type="date"
                value={form.checkIn}
                onChange={(value) => setForm((prev) => ({ ...prev, checkIn: value }))}
                required
              />
              <Input
                label="Check-out Date"
                type="date"
                value={form.checkOut}
                onChange={(value) => setForm((prev) => ({ ...prev, checkOut: value }))}
                required
              />
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-cocoa">Message</span>
              <textarea
                className="w-full rounded-xl border border-cocoa/20 bg-white px-4 py-3 text-sm text-espresso outline-none ring-gold/30 transition focus:ring"
                rows={4}
                value={form.message}
                onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                placeholder="Tell us about your stay requirements..."
                required
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-full bg-espresso px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-cocoa"
            >
              Submit Inquiry
            </button>

            {successMessage ? (
              <p className="rounded-xl bg-gold/10 px-4 py-3 text-sm font-medium text-cocoa">{successMessage}</p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

type InputProps = {
  label: string;
  type: HTMLInputTypeAttribute;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
};

function Input({ label, type, value, onChange, required = false }: InputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-cocoa">{label}</span>
      <input
        className="w-full rounded-xl border border-cocoa/20 bg-white px-4 py-3 text-sm text-espresso outline-none ring-gold/30 transition focus:ring"
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      />
    </label>
  );
}


