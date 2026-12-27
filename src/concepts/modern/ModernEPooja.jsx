import { useState } from 'react';
import { Video, Package, Globe2, Check } from 'lucide-react';
import { E_POOJA_OFFERINGS } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function ModernEPooja() {
  const [selected, setSelected] = useState(E_POOJA_OFFERINGS[0].id);
  const [mode, setMode] = useState('live');
  const [saved, setSaved] = useState(false);

  const active = E_POOJA_OFFERINGS.find((e) => e.id === selected) || E_POOJA_OFFERINGS[0];

  return (
    <div className="bg-mod-canvas min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 rounded-3xl border border-mod-border bg-white p-8 lg:grid-cols-12 lg:items-center shadow-mod-card">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <Globe2 className="h-3.5 w-3.5" /> Global Live & Recorded Rituals
            </span>
            <h1 className="mt-4 font-mod-display text-4xl font-bold text-mod-charcoal sm:text-5xl">Online E-Pooja</h1>
            <p className="mt-3 text-sm text-mod-slate sm:text-base">
              Connect live from anywhere in the world over HD video with personalized Gotra Sankalp and tracked prasad box delivery.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-mod-charcoal">
              {['Zoom / Google Meet', 'HD Recording Archive', 'Worldwide Prasad Courier'].map((t) => (
                <span key={t} className="inline-flex items-center gap-1 rounded-full bg-mod-canvas px-3 py-1.5"><Check className="h-3.5 w-3.5 text-emerald-600" />{t}</span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <SmartImage src="/images/service-epooja.jpg" fallback="/images/service-satyanarayan.jpg" alt="Online E-Pooja" className="aspect-[16/10] w-full rounded-2xl object-cover" loading="eager" />
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            {E_POOJA_OFFERINGS.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => { setSelected(e.id); setSaved(false); }}
                className={`w-full rounded-3xl border p-6 text-left transition ${
                  selected === e.id ? 'border-mod-saffron bg-white shadow-mod-card' : 'border-mod-border bg-white/70 hover:bg-white'
                }`}
              >
                <div className="flex justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-mod-saffron"><Video className="h-3.5 w-3.5" />{e.mode}</span>
                    <h2 className="mt-1 font-mod-display text-2xl font-bold text-mod-charcoal">{e.name}</h2>
                  </div>
                  <span className="font-mod-display text-2xl font-bold text-mod-charcoal">{e.priceLabel}</span>
                </div>
                <p className="mt-2 text-sm text-mod-slate">{e.description}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700"><Package className="h-3.5 w-3.5" />Prasad delivery included · {e.duration}</p>
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSaved(true); }}
            className="lg:col-span-5 rounded-3xl border border-mod-border bg-white p-7 shadow-mod-float h-fit space-y-4"
          >
            <h3 className="font-mod-display text-xl font-bold text-mod-charcoal">Book {active.name}</h3>
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-mod-canvas p-1">
              {['live', 'recorded'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-lg py-2 text-xs font-bold capitalize transition ${
                    mode === m ? 'bg-white text-mod-charcoal shadow-sm' : 'text-mod-muted'
                  }`}
                >
                  {m} Mode
                </button>
              ))}
            </div>
            <input required type="date" className="w-full rounded-xl border border-mod-border px-4 py-2.5 text-sm outline-none focus:border-mod-saffron" />
            <input required type="text" placeholder="Devotee Name" className="w-full rounded-xl border border-mod-border px-4 py-2.5 text-sm outline-none focus:border-mod-saffron" />
            <input type="text" placeholder="Gotra & Nakshatra (Optional)" className="w-full rounded-xl border border-mod-border px-4 py-2.5 text-sm outline-none focus:border-mod-saffron" />
            <input required type="text" placeholder="Prasad Delivery Address & PIN" className="w-full rounded-xl border border-mod-border px-4 py-2.5 text-sm outline-none focus:border-mod-saffron" />

            {saved ? (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
                <strong>Draft saved (Preview Only).</strong> Live Razorpay gateway integration executes in production.
              </div>
            ) : (
              <button type="submit" className="w-full rounded-xl bg-mod-saffron py-3.5 text-sm font-bold text-white hover:bg-mod-saffron-deep transition">
                Reserve E-Pooja ({active.priceLabel})
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
