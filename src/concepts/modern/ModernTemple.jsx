import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight, Landmark } from 'lucide-react';
import { TEMPLE_DESTINATIONS } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function ModernTemple() {
  return (
    <div className="bg-mod-canvas min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-mod-charcoal p-10 text-white lg:p-14">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-orange-300">
            <Landmark className="h-3.5 w-3.5" /> 6 Partner Sacred Kshetras
          </span>
          <h1 className="mt-4 font-mod-display text-4xl font-bold sm:text-5xl">Temple Services</h1>
          <p className="mt-3 max-w-2xl text-sm text-neutral-300 sm:text-base">
            Book authentic ancestral rites, Navagraha remedies, and temple sankalps at India’s most revered spiritual towns — guided onsite or by proxy with live updates.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEMPLE_DESTINATIONS.map((t) => (
            <div key={t.id} className="overflow-hidden rounded-3xl border border-mod-border bg-white flex flex-col hover:shadow-mod-card transition">
              <SmartImage src={t.image} fallback="/images/temple-sanctum.jpg" alt={t.name} className="aspect-[16/10] w-full object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-mod-saffron">{t.tag}</span>
                    <h2 className="mt-1 font-mod-display text-2xl font-bold text-mod-charcoal">{t.name}</h2>
                    <p className="flex items-center gap-1 text-xs text-mod-muted mt-0.5"><MapPin className="h-3 w-3" /> {t.state}</p>
                  </div>
                  <span className="rounded-xl bg-mod-canvas px-3 py-1.5 text-sm font-bold text-mod-charcoal">{t.startingPrice}</span>
                </div>
                <p className="mt-3 text-sm text-mod-slate flex-1">{t.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {t.poojas.map((p) => (
                    <span key={p} className="rounded-lg bg-mod-canvas px-2.5 py-1 text-[11px] font-medium text-mod-charcoal">{p}</span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-mod-border pt-4">
                  <span className="inline-flex items-center gap-1 text-[11px] text-mod-muted"><Calendar className="h-3 w-3 text-mod-saffron" />{t.availability}</span>
                  <Link to="/modern/contact" className="inline-flex items-center gap-1 text-xs font-bold text-mod-saffron hover:underline">
                    Enquire <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
