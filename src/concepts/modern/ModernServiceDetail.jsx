import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, Users, Star, Languages, MapPin, ChevronDown } from 'lucide-react';
import { SERVICES } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function ModernServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-mod-canvas min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-6">
        <Link to="/modern/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-mod-slate hover:text-mod-saffron">
          <ArrowLeft className="h-4 w-4" /> Back to Marketplace
        </Link>

        {/* Top Split Overview Card */}
        <div className="mt-5 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="overflow-hidden rounded-3xl border border-mod-border bg-white shadow-mod-card">
              <div className="aspect-[16/8] overflow-hidden bg-mod-surface">
                <SmartImage src={service.image} fallback={service.fallbackImage} alt={service.name} className="h-full w-full object-cover" loading="eager" />
              </div>
              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-mod-saffron-soft px-3 py-1 text-mod-saffron-deep">{service.sanskritTag}</span>
                  <span className="rounded-full bg-mod-canvas px-3 py-1 text-mod-charcoal">
                    <Star className="inline h-3.5 w-3.5 fill-amber-500 text-amber-500 mr-1" />{service.rating} ({service.reviewsCount})
                  </span>
                </div>
                <h1 className="mt-4 font-mod-display text-3xl font-bold text-mod-charcoal sm:text-5xl">{service.name}</h1>
                <p className="mt-4 text-base leading-relaxed text-mod-slate">{service.description}</p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-mod-canvas p-4">
                    <Clock className="h-4 w-4 text-mod-saffron" />
                    <p className="mt-2 text-xs text-mod-muted">Duration</p>
                    <p className="text-sm font-bold text-mod-charcoal">{service.duration}</p>
                  </div>
                  <div className="rounded-2xl bg-mod-canvas p-4">
                    <Users className="h-4 w-4 text-mod-saffron" />
                    <p className="mt-2 text-xs text-mod-muted">Priests</p>
                    <p className="text-sm font-bold text-mod-charcoal">{service.priestsCount} Verified Purohit{service.priestsCount > 1 ? 's' : ''}</p>
                  </div>
                  <div className="rounded-2xl bg-mod-canvas p-4">
                    <Languages className="h-4 w-4 text-mod-saffron" />
                    <p className="mt-2 text-xs text-mod-muted">Languages</p>
                    <p className="text-sm font-bold text-mod-charcoal">{service.languages.length} Supported</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="rounded-3xl border border-mod-border bg-white p-7">
              <h2 className="font-mod-display text-2xl font-bold text-mod-charcoal">Benefits & Purpose</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.benefits.map((b) => (
                  <div key={b} className="flex gap-3 rounded-2xl bg-mod-canvas p-4 text-sm text-mod-charcoal">
                    <Check className="h-4 w-4 shrink-0 text-mod-saffron mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Procedure */}
            <div className="rounded-3xl border border-mod-border bg-white p-7">
              <h2 className="font-mod-display text-2xl font-bold text-mod-charcoal">Ritual Procedure</h2>
              <div className="mt-5 space-y-3">
                {service.procedure.map((p, idx) => (
                  <div key={p.title} className="flex gap-4 rounded-2xl bg-mod-canvas p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-mod-charcoal text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-mod-charcoal">{p.title}</h3>
                      <p className="mt-0.5 text-sm text-mod-slate">{p.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Samagri & Locations */}
            <div className="rounded-3xl border border-mod-border bg-white p-7 space-y-6">
              <div>
                <h2 className="font-mod-display text-2xl font-bold text-mod-charcoal">Samagri Requirements</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-mod-slate">
                  {service.samagriList.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-mod-saffron shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-mod-border pt-6">
                <h3 className="flex items-center gap-2 font-semibold text-mod-charcoal">
                  <MapPin className="h-4 w-4 text-mod-saffron" /> Available Cities
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {service.cities.map((c) => (
                    <span key={c} className="rounded-lg bg-mod-canvas px-2.5 py-1 text-xs font-medium text-mod-slate">{c}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div className="rounded-3xl border border-mod-border bg-white p-7">
              <h2 className="font-mod-display text-2xl font-bold text-mod-charcoal">FAQs</h2>
              <div className="mt-4 space-y-2">
                {service.faqs.map((f, i) => (
                  <div key={f.q} className="rounded-xl border border-mod-border">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-mod-charcoal"
                    >
                      {f.q}
                      <ChevronDown className={`h-4 w-4 text-mod-saffron transition ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === i && <p className="px-4 pb-3.5 text-sm text-mod-slate">{f.a}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Booking Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-mod-border bg-white p-7 shadow-mod-float">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mod-saffron">Instant Booking</p>
              <div className="mt-2 flex items-baseline justify-between border-b border-mod-border pb-4">
                <span className="text-sm text-mod-muted">Base Dakshina</span>
                <span className="font-mod-display text-4xl font-bold text-mod-charcoal">{service.priceLabel}</span>
              </div>
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-mod-muted">Complete Samagri Kit</span><span className="font-semibold">+₹{(service.samagriPrice || 1500).toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between"><span className="text-mod-muted">Priest Match</span><span className="font-semibold text-emerald-700">Included</span></div>
                <div className="flex justify-between"><span className="text-mod-muted">Rescheduling</span><span className="font-semibold">Free (24h+)</span></div>
              </div>
              <Link
                to={`/modern/book?service=${service.id}`}
                className="mt-6 block w-full rounded-xl bg-mod-saffron py-3.5 text-center text-sm font-bold text-white transition hover:bg-mod-saffron-deep"
              >
                Book This Ceremony
              </Link>
              <Link
                to="/modern/contact"
                className="mt-3 block w-full rounded-xl border border-mod-border py-3 text-center text-sm font-semibold text-mod-charcoal hover:bg-mod-canvas"
              >
                Ask a Coordinator
              </Link>
            </div>
          </aside>
        </div>

        {/* Related */}
        <div className="mt-16">
          <h2 className="font-mod-display text-2xl font-bold text-mod-charcoal">Related Services</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} to={`/modern/services/${r.slug}`} className="rounded-2xl border border-mod-border bg-white p-5 hover:border-mod-saffron transition">
                <p className="font-mod-display text-lg font-bold text-mod-charcoal">{r.name}</p>
                <p className="mt-1 text-xs text-mod-muted">{r.duration} · {r.priceLabel}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
