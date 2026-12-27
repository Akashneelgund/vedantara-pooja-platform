import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Video, Package, Globe2, Check, ArrowRight } from 'lucide-react';
import { E_POOJA_OFFERINGS } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function LuxuryEPooja() {
  const [selected, setSelected] = useState(E_POOJA_OFFERINGS[0].id);
  const [mode, setMode] = useState('live');
  const [date, setDate] = useState('');
  const [devoteeName, setDevoteeName] = useState('');
  const [gotra, setGotra] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);

  const active = E_POOJA_OFFERINGS.find((e) => e.id === selected) || E_POOJA_OFFERINGS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setDraftSaved(true);
  };

  return (
    <div className="bg-lux-ivory min-h-screen">
      <section className="border-b border-lux-border bg-lux-parchment py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-lux-gold">
              <Globe2 className="h-4 w-4" /> Sacred Presence Across Borders
            </p>
            <h1 className="mt-3 font-lux-display text-5xl font-medium text-lux-maroon sm:text-6xl">
              Online E-Pooja & Prasad Delivery
            </h1>
            <p className="mt-5 text-base leading-relaxed text-lux-muted">
              Participate in live HD Sankalp rituals or receive personalized temple recordings with sealed sacred prasad shipped across India, the US, UK, UAE, and Singapore.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 text-xs text-lux-ink">
              {['Live 2-way Zoom Sankalp', 'Recorded HD Keepsake', 'Gotra & Nakshatra Invoked', 'Tracked Prasad Courier'].map((t) => (
                <p key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-lux-gold" /> {t}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-lux-gold/50 bg-white p-2 shadow-lux-card">
              <SmartImage
                src="/images/service-epooja.jpg"
                fallback="/images/service-satyanarayan.jpg"
                alt="Live E-Pooja ritual"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-lux-display text-3xl font-medium text-lux-maroon">Choose an Online Ceremony</h2>
          {E_POOJA_OFFERINGS.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => {
                setSelected(e.id);
                setDraftSaved(false);
              }}
              className={`w-full border p-6 text-left transition ${
                selected === e.id ? 'border-lux-maroon bg-lux-parchment' : 'border-lux-border bg-white hover:border-lux-gold'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-lux-gold">
                    <Video className="h-3.5 w-3.5" /> {e.mode}
                  </span>
                  <h3 className="mt-1.5 font-lux-display text-2xl font-semibold text-lux-maroon">{e.name}</h3>
                </div>
                <span className="font-lux-display text-3xl font-semibold text-lux-ink">{e.priceLabel}</span>
              </div>
              <p className="mt-2.5 text-sm text-lux-muted">{e.description}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-lux-maroon">
                <Package className="h-3.5 w-3.5 text-lux-gold" /> Includes Prasad Shipping · {e.duration}
              </p>
            </button>
          ))}
        </div>

        {/* Interactive Sankalp Reservation Form */}
        <div className="lg:col-span-5">
          <form onSubmit={handleSubmit} className="sticky top-28 border border-lux-gold/60 bg-white p-8 shadow-lux-card space-y-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-lux-gold">Sankalp & Prasad Details</p>
            <h3 className="font-lux-display text-2xl font-semibold text-lux-maroon">{active.name}</h3>

            <div className="grid grid-cols-2 gap-2 pt-2">
              {[
                { id: 'live', label: 'Live Video' },
                { id: 'recorded', label: 'Recorded Video' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`border py-2.5 text-xs uppercase tracking-[0.16em] ${
                    mode === m.id ? 'border-lux-maroon bg-lux-maroon text-lux-ivory' : 'border-lux-border text-lux-muted'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
            />
            <input
              type="text"
              required
              value={devoteeName}
              onChange={(e) => setDevoteeName(e.target.value)}
              placeholder="Devotee Full Name"
              className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
            />
            <input
              type="text"
              value={gotra}
              onChange={(e) => setGotra(e.target.value)}
              placeholder="Gotra / Nakshatra (Optional)"
              className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
            />
            <input
              type="text"
              required
              value={shippingCity}
              onChange={(e) => setShippingCity(e.target.value)}
              placeholder="Prasad Delivery City & Postal Code"
              className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
            />

            {draftSaved ? (
              <div className="border border-lux-gold bg-lux-parchment p-4 text-xs text-lux-ink space-y-2">
                <p className="font-semibold text-lux-maroon">E-Pooja Draft Saved (Preview Only)</p>
                <p>Mode: {mode} · Date: {date} · Shipping to: {shippingCity}. Razorpay gateway integration executes upon launch.</p>
              </div>
            ) : (
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 bg-lux-maroon py-3.5 text-xs uppercase tracking-[0.2em] text-lux-ivory hover:bg-lux-maroon-deep transition"
              >
                Continue ({active.priceLabel}) <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <Link to="/book" className="block text-center text-xs text-lux-gold hover:underline pt-1">
              Need custom family E-Pooja? Use 9-step booking →
            </Link>
          </form>
        </div>
      </section>
    </div>
  );
}
