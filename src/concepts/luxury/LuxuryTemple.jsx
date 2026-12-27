import { Link } from 'react-router-dom';
import { Landmark, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { TEMPLE_DESTINATIONS } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function LuxuryTemple() {
  return (
    <div className="bg-lux-ivory min-h-screen">
      <section className="relative bg-lux-maroon-deep text-lux-ivory py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <SmartImage
            src="/images/temple-sanctum.jpg"
            fallback="/images/hero-luxury.jpg"
            alt="Sacred Indian temple complex at dawn"
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-lux-maroon-deep via-lux-maroon-deep/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-lux-gold-light">
            <Landmark className="h-4 w-4" /> Sacred Pilgrimage Rituals
          </p>
          <h1 className="mt-3 max-w-3xl font-lux-display text-5xl font-medium sm:text-6xl">
            Temple Services at India’s Revered Kshetras
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-lux-gold-pale/85">
            From ancestral Pinda Daan at Kashi and Gaya to Thila Homam at Rameswaram and Narayan Nagbali at Trimbakeshwar — coordinated calmly with hereditary temple priests.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          {TEMPLE_DESTINATIONS.map((t) => (
            <article key={t.id} className="group border border-lux-border bg-white overflow-hidden transition hover:border-lux-gold hover:shadow-lux-card">
              <div className="relative aspect-[16/9] overflow-hidden">
                <SmartImage
                  src={t.image}
                  fallback="/images/temple-sanctum.jpg"
                  alt={t.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 border border-lux-gold/60 bg-lux-ivory/95 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-lux-maroon">
                  {t.tag}
                </span>
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-lux-display text-3xl font-semibold text-lux-maroon">{t.name}</h2>
                    <p className="mt-1 flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-lux-gold">
                      <MapPin className="h-3.5 w-3.5" /> {t.state}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-lux-muted">From</p>
                    <p className="font-lux-display text-2xl font-semibold text-lux-ink">{t.startingPrice}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-lux-muted">{t.description}</p>
                <div className="mt-5 border-t border-lux-border pt-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-lux-gold mb-3">Available Rituals</p>
                  <div className="flex flex-wrap gap-2">
                    {t.poojas.map((p) => (
                      <span key={p} className="border border-lux-border bg-lux-parchment px-3 py-1 text-xs text-lux-ink">{p}</span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-lux-border/80 pt-5">
                  <span className="inline-flex items-center gap-1.5 text-xs text-lux-muted">
                    <Calendar className="h-3.5 w-3.5 text-lux-gold" /> {t.availability}
                  </span>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-lux-maroon px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-lux-ivory hover:bg-lux-maroon-deep transition"
                  >
                    Enquire & Reserve <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
