import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Check, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';

export function LuxuryContact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', city: 'Bangalore', message: '' });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.createEnquiry({
        fullName: form.name,
        phone: form.phone,
        email: form.email,
        city: form.city,
        enquiryType: 'GENERAL',
        message: form.message,
      });
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-lux-ivory min-h-screen py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="border-b border-lux-border pb-8">
          <p className="text-[11px] uppercase tracking-[0.26em] text-lux-gold">Concierge Desk</p>
          <h1 className="mt-2 font-lux-display text-5xl font-medium text-lux-maroon sm:text-6xl">
            Contact & Ceremony Enquiry
          </h1>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-lux-border bg-white p-8 space-y-5">
              <div className="flex gap-4">
                <Phone className="h-5 w-5 text-lux-gold shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-lux-gold">Telephone (Demo)</p>
                  <p className="mt-1 text-base font-medium text-lux-maroon">+91 00000 00000</p>
                  <p className="text-xs text-lux-muted">7:00 AM – 9:00 PM IST, Daily</p>
                </div>
              </div>
              <div className="flex gap-4 border-t border-lux-border pt-5">
                <Mail className="h-5 w-5 text-lux-gold shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-lux-gold">Email (Demo)</p>
                  <p className="mt-1 text-base text-lux-ink">demo@vedantara.example</p>
                </div>
              </div>
              <div className="flex gap-4 border-t border-lux-border pt-5">
                <MessageCircle className="h-5 w-5 text-lux-gold shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-lux-gold">WhatsApp Concierge (Demo)</p>
                  <a
                    href="https://wa.me/910000000000"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-lux-maroon underline underline-offset-4"
                  >
                    Start a WhatsApp Conversation
                  </a>
                </div>
              </div>
              <div className="flex gap-4 border-t border-lux-border pt-5">
                <MapPin className="h-5 w-5 text-lux-gold shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-lux-gold">Registered Office (Demo)</p>
                  <p className="mt-1 text-sm text-lux-muted">
                    123 Heritage Plaza, Demo Road, Bengaluru, Karnataka 000000
                  </p>
                </div>
              </div>
            </div>

            {/* Map Embed Placeholder */}
            <div className="border border-lux-gold/40 bg-lux-parchment overflow-hidden">
              <iframe
                title="Vedantara Office Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.628%2C12.968%2C77.652%2C12.986&layer=mapnik"
                className="h-60 w-full border-0 grayscale-[30%]"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={submit} className="border border-lux-gold/50 bg-white p-8 sm:p-10 shadow-lux-soft space-y-5">
              <h2 className="font-lux-display text-3xl font-medium text-lux-maroon">Send an Enquiry</h2>
              {sent ? (
                <div className="border border-lux-gold bg-lux-parchment p-8 text-center">
                  <Check className="mx-auto h-8 w-8 text-lux-maroon" />
                  <p className="mt-3 font-lux-display text-2xl text-lux-maroon">Enquiry Received (Preview)</p>
                  <p className="mt-2 text-sm text-lux-muted">
                    Thank you, {form.name}. Backend email & WhatsApp notifications will be activated in the production phase.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-lux-border px-4 py-3 text-sm outline-none focus:border-lux-maroon"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border border-lux-border px-4 py-3 text-sm outline-none focus:border-lux-maroon"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-lux-border px-4 py-3 text-sm outline-none focus:border-lux-maroon"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full border border-lux-border px-4 py-3 text-sm outline-none focus:border-lux-maroon"
                    />
                  </div>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your ceremony, preferred date, language, or custom temple requirements..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-lux-border px-4 py-3 text-sm outline-none focus:border-lux-maroon"
                  />
                  {error && (
                    <div className="flex gap-2.5 border border-red-300 bg-red-50 p-4 text-xs text-red-900">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{error}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-lux-maroon px-8 py-4 text-xs uppercase tracking-[0.2em] text-lux-ivory hover:bg-lux-maroon-deep transition disabled:opacity-60"
                  >
                    {submitting ? 'Submitting...' : 'Submit Enquiry'}
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
