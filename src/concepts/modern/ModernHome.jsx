import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  Calendar,
  Languages,
  ArrowRight,
  Star,
  Clock,
  ShieldCheck,
  Video,
  Package,
  Landmark,
  ChevronDown,
  Zap,
  Users,
} from 'lucide-react';
import {
  CITIES,
  LANGUAGES,
  CATEGORIES,
  SERVICES,
  PANDITS,
  TEMPLE_DESTINATIONS,
  E_POOJA_OFFERINGS,
  SAMAGRI_BOXES,
  REVIEWS,
  TRUST_STATS,
  HOW_IT_WORKS,
  WHY_CHOOSE_US,
  GLOBAL_FAQS,
} from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function ModernHome() {
  const navigate = useNavigate();
  const [city, setCity] = useState(CITIES[0]);
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [date, setDate] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const popular = SERVICES.filter((s) => s.featured).slice(0, 6);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ city, service: serviceId, language });
    if (date) params.set('date', date);
    navigate(`/modern/book?${params.toString()}`);
  };

  return (
    <div className="bg-white text-mod-charcoal">
      {/* 1. MODERN MARKETPLACE HERO */}
      <section className="relative overflow-hidden bg-mod-canvas mod-grid-bg border-b border-mod-border">
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-14 lg:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-mod-saffron-soft px-4 py-1.5 text-xs font-semibold text-mod-saffron-deep"
            >
              <span className="h-2 w-2 rounded-full bg-mod-saffron animate-pulse" />
              Option B · 1,250+ Verified Vedic Pandits Across 13 Cities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="mt-6 font-mod-display text-4xl font-bold tracking-tight text-mod-charcoal sm:text-6xl lg:text-[4.1rem] leading-[1.05]"
            >
              Sacred rituals, booked like a{' '}
              <span className="text-mod-saffron">modern marketplace.</span>
            </motion.h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-mod-slate sm:text-lg">
              Match with language-specific Vedic Pandits, add doorstep Samagri kits, schedule temple rituals, or join live E-Pooja — with upfront transparent pricing.
            </p>
          </div>

          {/* Airbnb-style Segmented Command Bar */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-10 max-w-5xl rounded-2xl border border-mod-border bg-white p-2.5 shadow-mod-float"
          >
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
              <div className="flex items-center gap-2.5 rounded-xl bg-mod-canvas px-3.5 py-3 lg:col-span-2">
                <MapPin className="h-4 w-4 text-mod-saffron shrink-0" />
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  aria-label="City"
                  className="w-full bg-transparent text-sm font-medium text-mod-charcoal outline-none"
                >
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-mod-canvas px-3.5 py-3 lg:col-span-4">
                <Search className="h-4 w-4 text-mod-saffron shrink-0" />
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  aria-label="Pooja"
                  className="w-full bg-transparent text-sm font-medium text-mod-charcoal outline-none truncate"
                >
                  {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-mod-canvas px-4 py-3 lg:col-span-2">
                <Languages className="h-4 w-4 text-mod-saffron shrink-0" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  aria-label="Language"
                  className="w-full bg-transparent text-sm font-medium text-mod-charcoal outline-none"
                >
                  {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-mod-canvas px-4 py-3 lg:col-span-2">
                <Calendar className="h-4 w-4 text-mod-saffron shrink-0" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-label="Date"
                  className="w-full bg-transparent text-sm font-medium text-mod-charcoal outline-none"
                />
              </div>
              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-mod-saffron px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-mod-saffron-deep"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </form>

          {/* Full-Width Contemporary Visual Banner with Dashboard Metric Overlays */}
          <div className="relative mx-auto mt-12 max-w-6xl overflow-hidden rounded-3xl border border-mod-border bg-mod-charcoal shadow-mod-float">
            <SmartImage
              src="/images/hero-modern.jpg"
              fallback="/images/temple-sanctum.jpg"
              alt="Sunlit modern Indian courtyard Satyanarayan pooja setup"
              className="aspect-[16/8] w-full object-cover opacity-90"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-mod-charcoal/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                <div className="rounded-xl bg-white/95 px-4 py-2.5 text-xs font-medium text-mod-charcoal shadow-lg backdrop-blur">
                  <span className="inline-flex items-center gap-1.5 font-bold"><Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" /> 4.9 / 5</span>
                  <span className="ml-2 text-mod-muted">48,000+ Ceremonies</span>
                </div>
                <div className="rounded-xl bg-white/95 px-4 py-2.5 text-xs font-medium text-mod-charcoal shadow-lg backdrop-blur">
                  <span className="inline-flex items-center gap-1.5 font-bold"><ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Zero Hidden Dakshina</span>
                </div>
              </div>
              <Link
                to="/modern/services"
                className="rounded-xl bg-mod-charcoal/90 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur hover:bg-mod-saffron transition"
              >
                Explore 14 Categories →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST METRICS BAND */}
      <section className="border-b border-mod-border bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STATS.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-mod-border bg-mod-canvas px-6 py-5">
              <p className="font-mod-display text-3xl font-bold text-mod-charcoal">{stat.value}</p>
              <p className="mt-1 text-xs font-medium text-mod-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BROWSE BY CATEGORIES (COMPACT INTERACTIVE PILLS) */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mod-saffron">Service Marketplace</p>
            <h2 className="mt-1 font-mod-display text-3xl font-bold text-mod-charcoal sm:text-4xl">
              Browse by Category
            </h2>
          </div>
          <Link to="/modern/services" className="text-sm font-semibold text-mod-saffron hover:underline">
            View all 14 categories →
          </Link>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.slice(1).map((cat) => (
            <Link
              key={cat.id}
              to={`/modern/services?category=${cat.id}`}
              className="group rounded-2xl border border-mod-border bg-white p-4 transition hover:-translate-y-0.5 hover:border-mod-saffron hover:shadow-mod-card"
            >
              <p className="font-mod-display text-base font-semibold text-mod-charcoal group-hover:text-mod-saffron transition">
                {cat.name}
              </p>
              <p className="mt-1 text-xs text-mod-muted line-clamp-2">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. POPULAR POOJA SERVICES */}
      <section className="border-y border-mod-border bg-mod-canvas py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mod-saffron">Most Booked</p>
              <h2 className="mt-1 font-mod-display text-3xl font-bold text-mod-charcoal sm:text-4xl">
                Popular Pooja Packages
              </h2>
            </div>
            <Link
              to="/modern/services"
              className="inline-flex items-center gap-1.5 rounded-xl border border-mod-border bg-white px-4 py-2 text-sm font-semibold text-mod-charcoal hover:border-mod-saffron transition"
            >
              Browse Marketplace <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popular.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-mod-border bg-white transition hover:-translate-y-1 hover:shadow-mod-card"
              >
                <Link to={`/modern/services/${service.slug}`} className="relative aspect-[16/10] overflow-hidden bg-mod-surface">
                  <SmartImage
                    src={service.image}
                    fallback={service.fallbackImage}
                    alt={service.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-mod-charcoal shadow-sm">
                      <Star className="inline h-3 w-3 fill-amber-500 text-amber-500 mr-1" />{service.rating}
                    </span>
                    <span className="rounded-lg bg-mod-charcoal/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                      <Clock className="inline h-3 w-3 mr-1" />{service.duration}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-mod-display text-xl font-bold text-mod-charcoal">
                    <Link to={`/modern/services/${service.slug}`} className="hover:text-mod-saffron transition">
                      {service.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-mod-slate line-clamp-2 flex-1">{service.shortDesc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.languages.slice(0, 3).map((l) => (
                      <span key={l} className="rounded-md bg-mod-surface px-2 py-0.5 text-[11px] font-medium text-mod-slate">
                        {l}
                      </span>
                    ))}
                    {service.languages.length > 3 && (
                      <span className="rounded-md bg-mod-surface px-2 py-0.5 text-[11px] font-medium text-mod-muted">
                        +{service.languages.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-mod-border pt-4">
                    <div>
                      <p className="text-[11px] font-medium text-mod-muted">Starts at</p>
                      <p className="font-mod-display text-2xl font-bold text-mod-charcoal">{service.priceLabel}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        to={`/modern/services/${service.slug}`}
                        className="rounded-xl border border-mod-border px-3.5 py-2 text-xs font-semibold text-mod-charcoal hover:bg-mod-canvas transition"
                      >
                        Details
                      </Link>
                      <Link
                        to={`/modern/book?service=${service.id}`}
                        className="rounded-xl bg-mod-saffron px-4 py-2 text-xs font-semibold text-white hover:bg-mod-saffron-deep transition"
                      >
                        Book
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BENTO: HOW IT WORKS + WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: How it works */}
          <div className="lg:col-span-7 rounded-3xl border border-mod-border bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mod-saffron">Simple 4-Step Flow</p>
            <h2 className="mt-1 font-mod-display text-3xl font-bold text-mod-charcoal">How Vedantara Works</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.step} className="rounded-2xl bg-mod-canvas p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-mod-saffron text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-mod-display text-lg font-bold text-mod-charcoal">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-mod-slate">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Why Choose Us */}
          <div className="lg:col-span-5 rounded-3xl bg-mod-charcoal p-8 text-white flex flex-col justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
                <Zap className="h-3.5 w-3.5" /> Built for Trust
              </p>
              <h2 className="mt-2 font-mod-display text-3xl font-bold">Why 48,000+ families switch to us</h2>
              <div className="mt-7 space-y-5">
                {WHY_CHOOSE_US.map((w) => (
                  <div key={w.title} className="border-l-2 border-mod-saffron pl-4">
                    <h3 className="text-sm font-semibold text-white">{w.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <Link
              to="/modern/about"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 py-3 text-sm font-semibold text-white hover:bg-mod-saffron transition"
            >
              Meet Our Scholar Network <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FEATURED PANDITS */}
      <section className="border-y border-mod-border bg-mod-canvas py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-mod-saffron">
                <Users className="h-3.5 w-3.5" /> Verified Profiles
              </p>
              <h2 className="mt-1 font-mod-display text-3xl font-bold text-mod-charcoal sm:text-4xl">
                Top-Rated Pandits & Purohits
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PANDITS.map((p) => (
              <div key={p.id} className="rounded-2xl border border-mod-border bg-white p-6 transition hover:shadow-mod-card">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-mod-surface flex items-center justify-center">
                    {p.image ? (
                      <SmartImage src={p.image} fallback={p.fallbackImage} alt={p.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-mod-saffron to-mod-saffron-deep text-white font-mod-display text-xl font-bold">
                        {p.initials || 'VS'}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-mod-display text-lg font-bold text-mod-charcoal leading-tight">{p.name}</h3>
                    <p className="text-xs font-medium text-mod-saffron mt-0.5">{p.title}</p>
                  </div>
                </div>
                <p className="mt-4 text-xs text-mod-muted">{p.lineage} · {p.city}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.languages.map((l) => (
                    <span key={l} className="rounded-md bg-mod-canvas px-2 py-0.5 text-[11px] font-medium text-mod-slate">{l}</span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-mod-border pt-4 text-xs">
                  <span className="font-semibold text-mod-charcoal"><Star className="inline h-3.5 w-3.5 fill-amber-500 text-amber-500 mr-1" />{p.rating} · {p.ceremonies}</span>
                  <span className="text-mod-muted">{p.experience}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SAMAGRI + TEMPLES + E-POOJA BENTO TRIO */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Samagri */}
          <div className="overflow-hidden rounded-3xl border border-mod-border bg-white flex flex-col">
            <SmartImage src="/images/service-samagri.jpg" fallback="/images/hero-modern.jpg" alt="Samagri box" className="aspect-[16/10] w-full object-cover" />
            <div className="p-6 flex-1 flex flex-col">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mod-saffron-soft px-3 py-1 text-[11px] font-semibold text-mod-saffron-deep">
                <Package className="h-3.5 w-3.5" /> Samagri Kits
              </span>
              <h3 className="mt-3 font-mod-display text-2xl font-bold text-mod-charcoal">Doorstep Pooja Materials</h3>
              <ul className="mt-3 space-y-2 text-xs text-mod-slate flex-1">
                {SAMAGRI_BOXES.map((b) => (
                  <li key={b.name} className="flex justify-between gap-2 border-b border-mod-border pb-2 last:border-b-0">
                    <span>{b.name}</span>
                    <strong className="text-mod-charcoal">{b.price}</strong>
                  </li>
                ))}
              </ul>
              <Link to="/modern/book" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-mod-saffron hover:underline">
                Include during checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Temples */}
          <div className="overflow-hidden rounded-3xl border border-mod-border bg-white flex flex-col">
            <SmartImage src="/images/temple-sanctum.jpg" fallback="/images/service-homam.jpg" alt="Temple services" className="aspect-[16/10] w-full object-cover" />
            <div className="p-6 flex-1 flex flex-col">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                <Landmark className="h-3.5 w-3.5" /> 6 Sacred Kshetras
              </span>
              <h3 className="mt-3 font-mod-display text-2xl font-bold text-mod-charcoal">Temple Services</h3>
              <p className="mt-2 text-sm text-mod-slate flex-1">
                Verified priests across {TEMPLE_DESTINATIONS.slice(0, 4).map((t) => t.name).join(', ')} for ancestral rites & Navagraha remedies.
              </p>
              <Link to="/modern/temple-services" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-mod-saffron hover:underline">
                Explore temple destinations <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* E-Pooja */}
          <div className="overflow-hidden rounded-3xl border border-mod-border bg-white flex flex-col">
            <SmartImage src="/images/service-epooja.jpg" fallback="/images/service-satyanarayan.jpg" alt="Live E-Pooja" className="aspect-[16/10] w-full object-cover" />
            <div className="p-6 flex-1 flex flex-col">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700">
                <Video className="h-3.5 w-3.5" /> Live HD Streaming
              </span>
              <h3 className="mt-3 font-mod-display text-2xl font-bold text-mod-charcoal">Online E-Pooja</h3>
              <p className="mt-2 text-sm text-mod-slate flex-1">
                {E_POOJA_OFFERINGS.length} global formats with live Zoom Sankalp, full HD recordings, and international prasad courier delivery.
              </p>
              <Link to="/modern/e-pooja" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-mod-saffron hover:underline">
                Book an E-Pooja <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. REVIEWS */}
      <section className="border-y border-mod-border bg-mod-canvas py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mod-saffron">Verified Families</p>
            <h2 className="mt-1 font-mod-display text-3xl font-bold text-mod-charcoal sm:text-4xl">
              Rated 4.9/5 Nationwide
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((r) => (
              <div key={r.id} className="rounded-2xl border border-mod-border bg-white p-6 flex flex-col">
                <div className="flex gap-0.5 text-amber-500">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-mod-slate flex-1">“{r.quote}”</p>
                <div className="mt-5 border-t border-mod-border pt-4">
                  <p className="text-sm font-semibold text-mod-charcoal">{r.name}</p>
                  <p className="text-xs text-mod-muted">{r.city} · {r.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-center font-mod-display text-3xl font-bold text-mod-charcoal">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-3">
          {GLOBAL_FAQS.map((item, i) => (
            <div key={item.q} className="rounded-2xl border border-mod-border bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className="font-semibold text-mod-charcoal text-sm sm:text-base">{item.q}</span>
                <ChevronDown className={`h-4 w-4 text-mod-saffron shrink-0 transition ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && (
                <p className="px-6 pb-5 text-sm leading-relaxed text-mod-slate">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-mod-saffron to-mod-saffron-deep p-10 text-center text-white sm:p-16">
          <h2 className="font-mod-display text-3xl font-bold sm:text-5xl">
            Schedule your ceremony in 3 minutes.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-orange-100 sm:text-base">
            Upfront pricing, verified scholars, pure doorstep samagri, and full coordinator support.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/modern/book"
              className="rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-mod-saffron-deep hover:bg-orange-50 transition"
            >
              Start Booking Flow
            </Link>
            <Link
              to="/modern/contact"
              className="rounded-xl border border-white/40 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              Talk to Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
