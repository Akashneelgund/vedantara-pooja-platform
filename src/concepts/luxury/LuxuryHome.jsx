import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Calendar,
  Languages,
  Sparkles,
  Star,
  Clock,
  Check,
  Video,
  Package,
  Landmark,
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

export function LuxuryHome() {
  const navigate = useNavigate();
  const [city, setCity] = useState(CITIES[0]);
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [date, setDate] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const popularServices = SERVICES.filter((s) => s.featured).slice(0, 6);

  const handleQuickBook = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ city, service: serviceId, language });
    if (date) params.set('date', date);
    navigate(`/book?${params.toString()}`);
  };

  return (
    <div className="bg-lux-ivory text-lux-ink">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative overflow-hidden bg-lux-parchment border-b border-lux-border">
        <div className="absolute inset-0 lux-jali-bg opacity-50 pointer-events-none" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24 relative">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.26em] text-lux-gold">
              <span className="h-[1px] w-8 bg-lux-gold" />
              Timeless Vedic Concierge
            </p>
            <h1 className="mt-6 font-lux-display text-5xl font-medium leading-[1.05] text-lux-maroon sm:text-6xl lg:text-[4.4rem]">
              Sacred Rituals, <br />
              <span className="italic font-normal text-lux-ink">Performed with</span>{' '}
              Grace & Lineage.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-lux-muted">
              Invite Pathashala-trained Vedic Pandits into your home, reserve ancestral temple rites at Kashi and Rameswaram,
              or join live E-Pooja ceremonies from anywhere in the world — with pure samagri delivered to your door.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2.5 bg-lux-maroon px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-lux-ivory transition hover:bg-lux-maroon-deep"
              >
                <span>Reserve Your Pooja</span>
                <ArrowRight className="h-4 w-4 text-lux-gold-light" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-lux-gold/70 bg-transparent px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-lux-maroon transition hover:bg-lux-gold/10"
              >
                Explore 14 Categories
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-lux-border pt-7 text-xs text-lux-muted">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-lux-gold text-lux-gold" />
                <span><strong className="text-lux-ink">4.9 / 5</strong> from 48,000+ families</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-lux-maroon" />
                <span>Transparent Dakshina & Pure Samagri</span>
              </div>
            </div>
          </motion.div>

          {/* Right Arch Editorial Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="absolute -inset-3 rounded-t-[260px] rounded-b-sm border border-lux-gold/50 pointer-events-none" />
              <div className="overflow-hidden rounded-t-[250px] rounded-b-sm bg-lux-maroon-deep shadow-lux-card aspect-[5/4] lg:aspect-[11/10]">
                <SmartImage
                  src="/images/hero-luxury.jpg"
                  fallback="/images/temple-sanctum.jpg"
                  alt="Morning Griha Pravesh altar with copper kalash and lit brass diyas"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              {/* Floating Caption Plaque */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 border border-lux-gold/40 bg-lux-ivory/95 px-6 py-4 shadow-lux-soft backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.22em] text-lux-gold">Featured Ceremony</p>
                <p className="mt-1 font-lux-display text-xl font-semibold text-lux-maroon">
                  Griha Pravesh & Vastu Shanti
                </p>
                <p className="text-xs text-lux-muted mt-0.5">10 Regional Traditions · Complete Samagri Available</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CEREMONIAL SEARCH & RESERVATION BAR */}
      <section className="relative z-20 mx-auto -mt-8 max-w-6xl px-6">
        <form
          onSubmit={handleQuickBook}
          className="border border-lux-gold/45 bg-lux-ivory p-5 shadow-lux-card lg:p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <label className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-lux-gold">
                <MapPin className="h-3.5 w-3.5" /> Select City
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border border-lux-border bg-white px-3.5 py-3 text-sm text-lux-ink outline-none focus:border-lux-maroon"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-3">
              <label className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-lux-gold">
                <Sparkles className="h-3.5 w-3.5" /> Select Pooja
              </label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full border border-lux-border bg-white px-3.5 py-3 text-sm text-lux-ink outline-none focus:border-lux-maroon"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-2">
              <label className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-lux-gold">
                <Languages className="h-3.5 w-3.5" /> Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full border border-lux-border bg-white px-3.5 py-3 text-sm text-lux-ink outline-none focus:border-lux-maroon"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-2">
              <label className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-lux-gold">
                <Calendar className="h-3.5 w-3.5" /> Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-lux-border bg-white px-3.5 py-3 text-sm text-lux-ink outline-none focus:border-lux-maroon"
              />
            </div>
            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full bg-lux-maroon px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-lux-ivory transition hover:bg-lux-maroon-deep"
              >
                Proceed
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* 3. POPULAR POOJA SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-lux-border pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-lux-gold">
              Curated Repertoire
            </p>
            <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon sm:text-5xl">
              Popular Sacred Ceremonies
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-lux-maroon hover:text-lux-gold transition"
          >
            <span>View All Ceremonies</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {popularServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col border border-lux-border bg-white transition hover:border-lux-gold hover:shadow-lux-card"
            >
              <Link to={`/services/${service.slug}`} className="relative overflow-hidden aspect-[4/3] bg-lux-parchment">
                <SmartImage
                  src={service.image}
                  fallback={service.fallbackImage}
                  alt={service.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 border border-lux-gold/60 bg-lux-ivory/95 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-lux-maroon">
                  {service.duration}
                </div>
              </Link>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs text-lux-gold tracking-wide">{service.sanskritTag}</p>
                <h3 className="mt-1.5 font-lux-display text-2xl font-semibold text-lux-maroon">
                  <Link to={`/services/${service.slug}`} className="hover:underline underline-offset-4">
                    {service.name}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-lux-muted flex-1">{service.shortDesc}</p>
                <div className="mt-6 flex items-center justify-between border-t border-lux-border/80 pt-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-lux-muted">Starting Dakshina</p>
                    <p className="font-lux-display text-2xl font-semibold text-lux-ink">{service.priceLabel}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="border border-lux-border px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-lux-ink hover:border-lux-maroon transition"
                    >
                      Details
                    </Link>
                    <Link
                      to={`/book?service=${service.id}`}
                      className="bg-lux-maroon px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-lux-ivory hover:bg-lux-maroon-deep transition"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. BROWSE BY 14 CATEGORIES */}
      <section className="border-y border-lux-border bg-lux-parchment py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-lux-gold">
              Complete Vedic Spectrum
            </p>
            <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon sm:text-5xl">
              Browse by Sacred Occasion
            </h2>
            <div className="lux-divider mt-5 mx-auto max-w-xs">
              <span className="h-2 w-2 rotate-45 border border-lux-gold" />
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.slice(1).map((cat) => (
              <Link
                key={cat.id}
                to={`/services?category=${cat.id}`}
                className="group border border-lux-border bg-lux-ivory p-5 transition hover:border-lux-maroon hover:bg-lux-maroon hover:text-lux-ivory"
              >
                <p className="font-lux-display text-xl font-semibold text-lux-maroon transition group-hover:text-lux-gold-light">
                  {cat.name}
                </p>
                <p className="mt-1.5 text-xs text-lux-muted transition group-hover:text-lux-gold-pale/85">
                  {cat.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-lux-gold">Effortless Coordination</p>
          <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon sm:text-5xl">
            How Your Ceremony Unfolds
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step} className="border-t-2 border-lux-gold pt-6">
              <span className="font-lux-display text-5xl font-light text-lux-gold/70">{item.step}</span>
              <h3 className="mt-3 font-lux-display text-2xl font-semibold text-lux-maroon">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-lux-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="bg-lux-maroon text-lux-ivory py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-lux-gold">The Vedantara Standard</p>
            <h2 className="mt-3 font-lux-display text-4xl font-medium leading-tight sm:text-5xl">
              Preserving Scriptural Depth Without Modern Friction.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-lux-gold-pale/80">
              Families should spend auspicious mornings in prayer and connection — never chasing vendors, questioning purity,
              or navigating uncertain dakshina.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 border border-lux-gold/70 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-lux-gold-pale transition hover:bg-lux-gold hover:text-lux-maroon-deep"
            >
              Read Our Heritage <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.title} className="border border-lux-gold/30 bg-lux-maroon-deep/50 p-7">
                <h3 className="font-lux-display text-2xl font-medium text-lux-gold-light">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-lux-gold-pale/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FEATURED PANDITS & PUROHITS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-lux-gold">Learned Lineage</p>
          <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon sm:text-5xl">
            Featured Acharyas & Purohits
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {PANDITS.map((pandit) => (
            <div key={pandit.id} className="border border-lux-border bg-white p-6 text-center transition hover:border-lux-gold">
              <div className="mx-auto h-44 w-36 overflow-hidden rounded-t-full border border-lux-gold/50 bg-lux-parchment flex items-center justify-center">
                {pandit.image ? (
                  <SmartImage
                    src={pandit.image}
                    fallback={pandit.fallbackImage}
                    alt={pandit.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-lux-maroon to-lux-maroon-deep text-lux-gold-light">
                    <span className="font-lux-display text-4xl font-semibold tracking-wider">{pandit.initials || 'VS'}</span>
                    <span className="mt-1 text-[9px] uppercase tracking-[0.22em] text-lux-gold-pale/80">Rigveda</span>
                  </div>
                )}
              </div>
              <h3 className="mt-5 font-lux-display text-2xl font-semibold text-lux-maroon">{pandit.name}</h3>
              <p className="text-xs uppercase tracking-[0.14em] text-lux-gold mt-1">{pandit.title}</p>
              <p className="mt-3 text-xs text-lux-muted">{pandit.lineage}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {pandit.languages.map((l) => (
                  <span key={l} className="border border-lux-border px-2.5 py-0.5 text-[11px] text-lux-muted">
                    {l}
                  </span>
                ))}
              </div>
              <div className="mt-5 border-t border-lux-border/80 pt-4 flex items-center justify-between text-xs text-lux-muted">
                <span>{pandit.experience} Experience</span>
                <span className="text-lux-maroon font-medium">{pandit.ceremonies} Rituals</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. POOJA SAMAGRI & MATERIALS */}
      <section className="border-y border-lux-border bg-lux-parchment py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 overflow-hidden border border-lux-gold/40 bg-white p-2 shadow-lux-card">
            <SmartImage
              src="/images/service-samagri.jpg"
              fallback="/images/hero-luxury.jpg"
              alt="Curated Vedic Pooja Samagri box"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-lux-gold">
              <Package className="h-3.5 w-3.5" /> Hand-Packed Purity
            </p>
            <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon sm:text-5xl">
              Curated Pooja Samagri, Delivered Ready.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-lux-muted">
              Every kit is assembled with temple-grade kumkum, A2 cow ghee, natural samidha wood, unpolished grains,
              and sacred textiles — labeled neatly by ritual step.
            </p>
            <div className="mt-7 divide-y divide-lux-border border-y border-lux-border">
              {SAMAGRI_BOXES.map((box) => (
                <div key={box.name} className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <h3 className="font-lux-display text-xl font-semibold text-lux-maroon">{box.name}</h3>
                    <p className="text-xs text-lux-muted mt-0.5">{box.items} · {box.note}</p>
                  </div>
                  <span className="font-lux-display text-xl font-semibold text-lux-ink shrink-0">{box.price}</span>
                </div>
              ))}
            </div>
            <Link
              to="/book"
              className="mt-7 inline-flex items-center gap-2 bg-lux-maroon px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-lux-ivory hover:bg-lux-maroon-deep transition"
            >
              Add Samagri During Booking <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. TEMPLE SERVICES & 10. E-POOJA SPLIT SHOWCASE */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Temple Services */}
          <div className="group overflow-hidden border border-lux-border bg-white">
            <div className="relative aspect-[16/10] overflow-hidden">
              <SmartImage
                src="/images/temple-sanctum.jpg"
                fallback="/images/service-homam.jpg"
                alt="Ancient carved Indian stone temple at sunrise"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-lux-maroon-deep/90 via-lux-maroon-deep/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-lux-ivory">
                <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-lux-gold-light">
                  <Landmark className="h-3.5 w-3.5" /> Sacred Kshetras
                </p>
                <h3 className="mt-1.5 font-lux-display text-3xl font-medium">Temple Services Across India</h3>
                <p className="mt-2 text-xs text-lux-gold-pale/85">
                  {TEMPLE_DESTINATIONS.slice(0, 4).map((t) => t.name).join(' · ')} & more
                </p>
              </div>
            </div>
            <div className="p-7 flex items-center justify-between gap-4">
              <p className="text-sm text-lux-muted">
                Ancestral rites, Pinda Daan, Thila Homam & Navagraha remedies arranged with vetted temple scholars.
              </p>
              <Link
                to="/temple-services"
                className="shrink-0 border border-lux-maroon px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-lux-maroon hover:bg-lux-maroon hover:text-lux-ivory transition"
              >
                Explore
              </Link>
            </div>
          </div>

          {/* E-Pooja */}
          <div className="group overflow-hidden border border-lux-border bg-white">
            <div className="relative aspect-[16/10] overflow-hidden">
              <SmartImage
                src="/images/service-epooja.jpg"
                fallback="/images/service-satyanarayan.jpg"
                alt="Online E-Pooja live streaming ritual"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-lux-maroon-deep/90 via-lux-maroon-deep/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-lux-ivory">
                <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-lux-gold-light">
                  <Video className="h-3.5 w-3.5" /> Worldwide Participation
                </p>
                <h3 className="mt-1.5 font-lux-display text-3xl font-medium">Live & Recorded E-Pooja</h3>
                <p className="mt-2 text-xs text-lux-gold-pale/85">
                  {E_POOJA_OFFERINGS.length} curated formats · Sealed Prasad Courier Worldwide
                </p>
              </div>
            </div>
            <div className="p-7 flex items-center justify-between gap-4">
              <p className="text-sm text-lux-muted">
                Join live via Zoom from the US, UK, UAE, or Singapore with personalized Gotra Sankalp & prasad dispatch.
              </p>
              <Link
                to="/e-pooja"
                className="shrink-0 border border-lux-maroon px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-lux-maroon hover:bg-lux-maroon hover:text-lux-ivory transition"
              >
                Explore
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. TRUST INDICATORS & STATISTICS */}
      <section className="border-y border-lux-gold/40 bg-lux-parchment py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4 text-center">
          {TRUST_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-lux-display text-5xl font-medium text-lux-maroon">{stat.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-lux-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 12. CUSTOMER TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-lux-gold">Words of Gratitude</p>
          <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon sm:text-5xl">
            Trusted Across Generations
          </h2>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {REVIEWS.map((rev) => (
            <blockquote key={rev.id} className="border border-lux-border bg-white p-8">
              <div className="flex gap-1 text-lux-gold">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-lux-gold" />
                ))}
              </div>
              <p className="mt-5 font-lux-display text-2xl italic leading-snug text-lux-ink">
                “{rev.quote}”
              </p>
              <footer className="mt-6 flex items-center justify-between border-t border-lux-border/80 pt-4 text-xs">
                <div>
                  <p className="font-semibold text-lux-maroon">{rev.name}</p>
                  <p className="text-lux-muted mt-0.5">{rev.service} · {rev.city}</p>
                </div>
                <span className="text-lux-gold">{rev.date}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 13. FAQ ACCORDION */}
      <section className="border-t border-lux-border bg-lux-parchment py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-lux-gold">Questions Answered</p>
            <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-12 divide-y divide-lux-border border-y border-lux-border">
            {GLOBAL_FAQS.map((item, idx) => (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-lux-display text-2xl font-medium text-lux-maroon">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-lux-gold transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <p className="mt-3 text-sm leading-relaxed text-lux-muted">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. FINAL CTA */}
      <section className="bg-lux-maroon py-20 text-center text-lux-ivory">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[11px] uppercase tracking-[0.26em] text-lux-gold">Begin with Serenity</p>
          <h2 className="mt-3 font-lux-display text-4xl font-medium sm:text-5xl">
            Ready to Reserve Your Auspicious Ceremony?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-lux-gold-pale/80">
            Speak with our concierge or schedule directly online in under three minutes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/book"
              className="bg-lux-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-lux-maroon-deep transition hover:bg-lux-gold-light"
            >
              Book a Pandit Now
            </Link>
            <Link
              to="/contact"
              className="border border-lux-gold/60 px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-lux-ivory transition hover:bg-white/10"
            >
              Speak to Concierge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
