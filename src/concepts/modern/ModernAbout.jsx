import { Link } from 'react-router-dom';
import { TRUST_STATS, PANDITS } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function ModernAbout() {
  return (
    <div className="bg-mod-canvas min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-6 space-y-12">
        <div className="grid gap-8 rounded-3xl border border-mod-border bg-white p-8 lg:grid-cols-12 lg:items-center shadow-mod-card">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mod-saffron">About Vedantara</p>
            <h1 className="mt-2 font-mod-display text-4xl font-bold text-mod-charcoal sm:text-5xl">
              Technology serving timeless Vedic tradition.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-mod-slate sm:text-base">
              We built Vedantara to make authentic Hindu ceremonies effortless to schedule, transparent to price, and deeply meaningful for modern families across India and worldwide.
            </p>
          </div>
          <div className="lg:col-span-6">
            <SmartImage src="/images/service-homam.jpg" fallback="/images/temple-sanctum.jpg" alt="Sacred Vedic havan fire ritual" className="aspect-[16/10] w-full rounded-2xl object-cover" loading="eager" />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STATS.map((s) => (
            <div key={s.label} className="rounded-2xl border border-mod-border bg-white p-6">
              <p className="font-mod-display text-4xl font-bold text-mod-charcoal">{s.value}</p>
              <p className="mt-1 text-xs text-mod-muted">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-mod-border bg-white p-8">
            <h2 className="font-mod-display text-2xl font-bold text-mod-charcoal">Mission</h2>
            <p className="mt-3 text-sm text-mod-slate leading-relaxed">
              Eliminate logistical anxiety around life’s sacred rituals by uniting verified Pathashala scholars, pure materials, and modern scheduling into one trusted platform.
            </p>
          </div>
          <div className="rounded-3xl bg-mod-charcoal p-8 text-white">
            <h2 className="font-mod-display text-2xl font-bold text-orange-400">Vision</h2>
            <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
              Create dignified, reliable careers for India’s Vedic priests while preserving regional languages, sutras, and rituals for the next generation.
            </p>
          </div>
        </div>

        <div>
          <h2 className="font-mod-display text-3xl font-bold text-mod-charcoal">Advisory Scholars</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {PANDITS.map((p) => (
              <div key={p.id} className="rounded-2xl border border-mod-border bg-white p-6">
                <h3 className="font-mod-display text-xl font-bold text-mod-charcoal">{p.name}</h3>
                <p className="text-xs font-semibold text-mod-saffron mt-1">{p.title}</p>
                <p className="mt-2 text-xs text-mod-muted">{p.lineage}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link to="/modern/book" className="inline-block rounded-xl bg-mod-saffron px-8 py-3.5 text-sm font-bold text-white hover:bg-mod-saffron-deep">
            Book Your Ceremony
          </Link>
        </div>
      </div>
    </div>
  );
}
