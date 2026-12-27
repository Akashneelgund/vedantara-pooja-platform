import { useState } from 'react';
import { Phone, Mail, MessageCircle, MapPin, Check } from 'lucide-react';

export function ModernContact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-mod-canvas min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="font-mod-display text-4xl font-bold text-mod-charcoal sm:text-5xl">Contact & Support</h1>
        <p className="mt-2 text-sm text-mod-slate">Quick support for muhurtham enquiries, custom ceremonies, and temple bookings.</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-mod-border bg-white p-7 space-y-4">
              <p className="flex items-center gap-3 text-sm font-medium text-mod-charcoal"><Phone className="h-4 w-4 text-mod-saffron" /> +91 00000 00000 (Demo)</p>
              <p className="flex items-center gap-3 text-sm font-medium text-mod-charcoal"><Mail className="h-4 w-4 text-mod-saffron" /> demo@vedantara.example</p>
              <a href="https://wa.me/910000000000" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-semibold text-emerald-700 hover:underline">
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp (Demo)
              </a>
              <p className="flex items-start gap-3 text-sm text-mod-slate"><MapPin className="h-4 w-4 text-mod-saffron mt-0.5 shrink-0" /> 123 Heritage Plaza, Demo Road, Bengaluru 000000 (Demo)</p>
            </div>
            <div className="overflow-hidden rounded-3xl border border-mod-border bg-white">
              <iframe
                title="Vedantara Location Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.628%2C12.968%2C77.652%2C12.986&layer=mapnik"
                className="h-60 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="lg:col-span-7 rounded-3xl border border-mod-border bg-white p-8 shadow-mod-card space-y-4 h-fit"
          >
            <h2 className="font-mod-display text-2xl font-bold text-mod-charcoal">Send a Message</h2>
            {sent ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center">
                <Check className="mx-auto h-7 w-7 text-emerald-600" />
                <p className="mt-2 font-bold text-emerald-900">Enquiry Captured (Preview)</p>
                <p className="mt-1 text-xs text-emerald-800">Backend email & WhatsApp notifications connect in the production phase.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required type="text" placeholder="Full Name" className="rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                  <input required type="tel" placeholder="Phone Number" className="rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                </div>
                <input required type="email" placeholder="Email Address" className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                <textarea required rows={5} placeholder="How can our coordinators help?" className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                <button type="submit" className="rounded-xl bg-mod-saffron px-7 py-3 text-sm font-bold text-white hover:bg-mod-saffron-deep transition">
                  Send Enquiry
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
