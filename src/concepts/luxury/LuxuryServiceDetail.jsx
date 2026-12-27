import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, Users, Languages, MapPin, Star, ChevronDown } from 'lucide-react';
import { SERVICES } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function LuxuryServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-lux-ivory">
      {/* Large Editorial Service Banner */}
      <section className="relative bg-lux-maroon-deep text-lux-ivory overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <SmartImage
            src={service.image}
            fallback={service.fallbackImage}
            alt={service.name}
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-lux-maroon-deep via-lux-maroon-deep/85 to-lux-maroon-deep/40" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-lux-gold-light hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Ceremonies
          </Link>
          <p className="mt-6 text-sm text-lux-gold-light tracking-wider">{service.sanskritTag}</p>
          <h1 className="mt-2 max-w-3xl font-lux-display text-5xl font-medium leading-tight sm:text-6xl">
            {service.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-lux-gold-pale/85">
            {service.shortDesc}
          </p>
          <div className="mt-8 flex flex-wrap gap-6 text-xs uppercase tracking-[0.15em] text-lux-gold-pale">
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-lux-gold" /> {service.duration}</span>
            <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-lux-gold" /> {service.priestsCount} Vedic {service.priestsCount > 1 ? 'Purohits' : 'Pandit'}</span>
            <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 fill-lux-gold text-lux-gold" /> {service.rating} ({service.reviewsCount} reviews)</span>
          </div>
        </div>
      </section>

      {/* Main Content + Booking Ledger Sidebar */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-14">
          {/* Overview */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-lux-gold">Significance</p>
            <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon">About This Ceremony</h2>
            <p className="mt-4 text-base leading-relaxed text-lux-muted">{service.description}</p>
          </div>

          {/* Benefits */}
          <div className="border-t border-lux-border pt-12">
            <p className="text-[11px] uppercase tracking-[0.24em] text-lux-gold">Purpose & Blessings</p>
            <h2 className="mt-2 font-lux-display text-3xl font-medium text-lux-maroon">Benefits of Performing</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.benefits.map((b) => (
                <li key={b} className="flex gap-3 border border-lux-border bg-white p-5 text-sm text-lux-ink">
                  <Check className="h-4 w-4 shrink-0 text-lux-gold mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Procedure */}
          <div className="border-t border-lux-border pt-12">
            <p className="text-[11px] uppercase tracking-[0.24em] text-lux-gold">Step-by-Step Vidhi</p>
            <h2 className="mt-2 font-lux-display text-3xl font-medium text-lux-maroon">Ritual Procedure</h2>
            <div className="mt-6 space-y-4">
              {service.procedure.map((step, i) => (
                <div key={step.title} className="flex gap-5 border-l-2 border-lux-gold pl-5 py-1">
                  <span className="font-lux-display text-3xl font-medium text-lux-gold/80">0{i + 1}</span>
                  <div>
                    <h3 className="font-lux-display text-2xl font-semibold text-lux-maroon">{step.title}</h3>
                    <p className="mt-1 text-sm text-lux-muted">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Samagri */}
          <div className="border-t border-lux-border pt-12">
            <p className="text-[11px] uppercase tracking-[0.24em] text-lux-gold">Materials</p>
            <h2 className="mt-2 font-lux-display text-3xl font-medium text-lux-maroon">Samagri Requirements</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 border border-lux-border bg-lux-parchment p-6">
              {service.samagriList.map((item) => (
                <p key={item} className="flex items-start gap-2.5 text-sm text-lux-ink">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-lux-maroon shrink-0" />
                  {item}
                </p>
              ))}
            </div>
            <p className="mt-3 text-xs text-lux-muted">
              Priest Requirement: {service.priestRequirements}
            </p>
          </div>

          {/* Languages & Locations */}
          <div className="grid gap-8 border-t border-lux-border pt-12 sm:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 font-lux-display text-2xl font-medium text-lux-maroon">
                <Languages className="h-5 w-5 text-lux-gold" /> Available Languages
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.languages.map((l) => (
                  <span key={l} className="border border-lux-border bg-white px-3 py-1 text-xs text-lux-ink">{l}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-lux-display text-2xl font-medium text-lux-maroon">
                <MapPin className="h-5 w-5 text-lux-gold" /> Service Locations
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-lux-muted">
                {service.cities.join(', ')} — plus Worldwide Live E-Pooja.
              </p>
            </div>
          </div>

          {/* Service FAQs */}
          <div className="border-t border-lux-border pt-12">
            <h2 className="font-lux-display text-3xl font-medium text-lux-maroon">Common Questions</h2>
            <div className="mt-6 divide-y divide-lux-border border-y border-lux-border">
              {service.faqs.map((f, i) => (
                <div key={f.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    className="flex w-full items-center justify-between text-left gap-4"
                  >
                    <span className="font-lux-display text-xl font-medium text-lux-maroon">{f.q}</span>
                    <ChevronDown className={`h-4 w-4 text-lux-gold shrink-0 transition ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && <p className="mt-2.5 text-sm text-lux-muted">{f.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Reservation Folio */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 border border-lux-gold/60 bg-white p-8 shadow-lux-card">
            <p className="text-[10px] uppercase tracking-[0.22em] text-lux-gold">Ceremony Reservation</p>
            <div className="mt-3 flex items-baseline justify-between border-b border-lux-border pb-5">
              <span className="text-sm text-lux-muted">Starting Dakshina</span>
              <span className="font-lux-display text-4xl font-semibold text-lux-maroon">{service.priceLabel}</span>
            </div>

            <div className="mt-6 space-y-3 text-sm text-lux-muted">
              <div className="flex justify-between">
                <span>Duration</span>
                <span className="text-lux-ink font-medium">{service.duration}</span>
              </div>
              <div className="flex justify-between">
                <span>Assigned Scholars</span>
                <span className="text-lux-ink font-medium">{service.priestsCount} Purohit{service.priestsCount > 1 ? 's' : ''}</span>
              </div>
              <div className="flex justify-between">
                <span>Optional Samagri Kit</span>
                <span className="text-lux-ink font-medium">₹{(service.samagriPrice || 1500).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Online E-Pooja Mode</span>
                <span className="text-lux-ink font-medium">Available</span>
              </div>
            </div>

            <Link
              to={`/book?service=${service.id}`}
              className="mt-8 flex w-full items-center justify-center gap-2 bg-lux-maroon py-4 text-xs font-medium uppercase tracking-[0.2em] text-lux-ivory transition hover:bg-lux-maroon-deep"
            >
              <span>Proceed to Booking</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="mt-3 block w-full border border-lux-border py-3.5 text-center text-xs uppercase tracking-[0.18em] text-lux-maroon hover:border-lux-gold transition"
            >
              Request Muhurtham Help
            </Link>
            <p className="mt-5 text-[11px] leading-relaxed text-lux-muted text-center">
              Clear pricing with zero hidden morning dakshina demands. Free rescheduling up to 24 hours prior.
            </p>
          </div>
        </aside>
      </section>

      {/* Related Services */}
      <section className="border-t border-lux-border bg-lux-parchment py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-lux-display text-4xl font-medium text-lux-maroon">Related Ceremonies</h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} to={`/services/${r.slug}`} className="group border border-lux-border bg-lux-ivory p-5 hover:border-lux-gold transition">
                <p className="text-xs text-lux-gold">{r.sanskritTag}</p>
                <h3 className="mt-1 font-lux-display text-2xl font-semibold text-lux-maroon">{r.name}</h3>
                <p className="mt-2 text-xs text-lux-muted">{r.duration} · {r.priceLabel}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
