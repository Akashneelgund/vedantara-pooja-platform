import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles, Compass, Layers, Type, Palette, Layout } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';

const COMPARISON_ROWS = [
  {
    dimension: 'Visual Mood & Positioning',
    luxury: 'Editorial Indian heritage luxury — timeless, serene, palace-courtyard poise.',
    modern: 'Contemporary spiritual-tech startup — crisp, energetic, effortless booking clarity.',
  },
  {
    dimension: 'Color System',
    luxury: 'Warm Ivory (#FAF6EF), Sandstone Beige (#E8DEC9), Deep Maroon (#4A121C), Muted Gold (#B58D4F).',
    modern: 'Pure White (#FFFFFF), Warm Canvas (#F7F5F2), Saffron (#EA580C), Deep Charcoal (#111827).',
  },
  {
    dimension: 'Typography Pairing',
    luxury: 'Cormorant Garamond (editorial serif) + Plus Jakarta Sans (clean readable body).',
    modern: 'Bricolage Grotesque (modern geometric display) + Inter (high-precision UI sans).',
  },
  {
    dimension: 'Navigation & Hero',
    luxury: 'Centered heritage masthead with split editorial hero & ornate arch imagery framing.',
    modern: 'Sticky marketplace navbar with command-bar instant booking & live availability stats.',
  },
  {
    dimension: 'Service Cards & Discovery',
    luxury: 'Gallery-style arched & framed editorial plates with gold hairline rules & gentle hover zoom.',
    modern: 'Crisp bordered SaaS cards with pill filters, rating chips, duration tags & quick CTA buttons.',
  },
  {
    dimension: 'Booking Workflow UX',
    luxury: 'Ceremonial numbered folio progression with parchment summary ledger on the right.',
    modern: 'Interactive progress-bar dashboard stepper with live sticky checkout rail & micro-chips.',
  },
  {
    dimension: 'Best Audience Fit',
    luxury: 'Families prioritizing heritage reverence, weddings, Upanayanam & bespoke ceremonies.',
    modern: 'Urban millennials, NRIs, corporate offices & high-frequency fast booking marketplace.',
  },
];

const PAGES_TO_EXPLORE = [
  { label: 'Homepage (All 17 Sections)', path: '' },
  { label: 'All Pooja Services (14 Categories)', path: '/services' },
  { label: 'Individual Service Detail Page', path: '/services/griha-pravesh-vastu-shanti' },
  { label: '9-Step Interactive Booking Flow', path: '/book' },
  { label: 'Temple Services (6 Kshetras)', path: '/temple-services' },
  { label: 'Online E-Pooja Experience', path: '/e-pooja' },
  { label: 'About Us & Vedic Lineage', path: '/about' },
  { label: 'Contact & Consultation', path: '/contact' },
];

export function ComparePage() {
  return (
    <div className="min-h-screen bg-[#0F0E0D] pb-28 text-white">
      {/* Studio Top Bar */}
      <header className="border-b border-white/10 bg-[#0F0E0D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#B58D4F] to-[#EA580C] font-bold text-neutral-950">
              V
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide text-white">Vedantara Design Studio</p>
              <p className="text-[11px] text-neutral-400">2 Complete Multi-Page Concepts · Ready for Selection</p>
            </div>
          </div>
          <span className="hidden rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-medium text-emerald-300 sm:inline-block">
            Phase 1: Concept Review
          </span>
        </div>
      </header>

      {/* Hero Intro */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-semibold uppercase tracking-[0.26em] text-amber-400"
        >
          Reference Analyzed: Harivara.com & Leading Spiritual-Tech Platforms
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mx-auto mt-4 max-w-4xl font-lux-display text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl"
        >
          Two Distinct Creative Directions. <br className="hidden sm:block" />
          <span className="text-neutral-400">One Sacred Booking Ecosystem.</span>
        </motion.h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          Explore both full multi-page prototypes below—each built with its own typography, color palette, layout architecture,
          navigation, service marketplace, 9-step booking flow, Temple & E-Pooja pages, and footer.
        </p>
      </section>

      {/* Side-by-Side Concept Cards */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Option A Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="group overflow-hidden rounded-3xl border border-[#B58D4F]/35 bg-[#FAF6EF] text-[#241A17] shadow-2xl"
          >
            <div className="relative h-72 overflow-hidden sm:h-80">
              <SmartImage
                src="/images/hero-luxury.jpg"
                fallback="/images/temple-sanctum.jpg"
                alt="Option A — Premium Traditional Luxury preview"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#330B13]/85 via-[#330B13]/20 to-transparent" />
              <div className="absolute left-6 top-6 inline-flex items-center gap-1.5 rounded-full border border-[#D4B47C]/50 bg-[#330B13]/80 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#EFE4CE] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#D4B47C]" />
                Option A
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF6EF]">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4B47C]">
                  Modern Indian Spiritual Luxury
                </p>
                <h2 className="mt-1 font-lux-display text-3xl font-semibold sm:text-4xl">
                  Premium Traditional Luxury
                </h2>
              </div>
            </div>

            <div className="p-7 sm:p-8">
              <p className="text-sm leading-relaxed text-[#66564E]">
                Temple-courtyard poise reimagined for modern luxury hospitality. Ivory lime-plaster canvases, deep maroon authority,
                muted antique gold hairlines, arched photography frames, and editorial serif storytelling.
              </p>

              {/* Palette Swatches */}
              <div className="mt-6 flex items-center gap-2.5">
                {[
                  { hex: '#FAF6EF', label: 'Ivory' },
                  { hex: '#E8DEC9', label: 'Beige' },
                  { hex: '#4A121C', label: 'Maroon' },
                  { hex: '#B58D4F', label: 'Gold' },
                ].map((s) => (
                  <div key={s.hex} className="flex items-center gap-2 rounded-full border border-[#DFD2BC] bg-white/70 py-1 pl-1 pr-2.5">
                    <span className="h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: s.hex }} />
                    <span className="text-[11px] font-medium text-[#241A17]">{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-[#DFD2BC] pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B58D4F]">
                  Explore All Pages in Option A
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {PAGES_TO_EXPLORE.map((p) => (
                    <Link
                      key={p.path}
                      to={`/luxury${p.path}`}
                      className="flex items-center justify-between rounded-md border border-[#DFD2BC] bg-white/60 px-3 py-2 text-xs font-medium text-[#241A17] transition hover:border-[#4A121C] hover:bg-[#4A121C] hover:text-[#FAF6EF]"
                    >
                      <span>{p.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/luxury"
                className="mt-7 flex w-full items-center justify-center gap-2 bg-[#4A121C] px-6 py-4 text-sm font-medium tracking-wide text-[#FAF6EF] transition hover:bg-[#330B13]"
              >
                <span>Open Option A Full Prototype</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Option B Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="group overflow-hidden rounded-3xl border border-[#EA580C]/35 bg-white text-[#111827] shadow-2xl"
          >
            <div className="relative h-72 overflow-hidden sm:h-80">
              <SmartImage
                src="/images/hero-modern.jpg"
                fallback="/images/temple-sanctum.jpg"
                alt="Option B — Modern Spiritual Technology preview"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/20 to-transparent" />
              <div className="absolute left-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-lg">
                <Compass className="h-3.5 w-3.5" />
                Option B
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-300">
                  Contemporary Marketplace Platform
                </p>
                <h2 className="mt-1 font-mod-display text-3xl font-bold sm:text-4xl">
                  Modern Spiritual Technology
                </h2>
              </div>
            </div>

            <div className="p-7 sm:p-8">
              <p className="text-sm leading-relaxed text-[#4B5563]">
                Venture-backed marketplace clarity built for speed and trust. Crisp white surfaces, energized saffron & earthy orange accents,
                deep charcoal anchors, interactive pill filtering, and a dashboard-grade booking rail.
              </p>

              {/* Palette Swatches */}
              <div className="mt-6 flex items-center gap-2.5">
                {[
                  { hex: '#FFFFFF', label: 'White' },
                  { hex: '#F7F5F2', label: 'Canvas' },
                  { hex: '#EA580C', label: 'Saffron' },
                  { hex: '#111827', label: 'Charcoal' },
                ].map((s) => (
                  <div key={s.hex} className="flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F7F5F2] py-1 pl-1 pr-2.5">
                    <span className="h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: s.hex }} />
                    <span className="text-[11px] font-medium text-[#111827]">{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EA580C]">
                  Explore All Pages in Option B
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {PAGES_TO_EXPLORE.map((p) => (
                    <Link
                      key={p.path}
                      to={`/modern${p.path}`}
                      className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F7F5F2] px-3 py-2 text-xs font-medium text-[#111827] transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                    >
                      <span>{p.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/modern"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#C2410C]"
              >
                <span>Open Option B Full Prototype</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">
              Design System Comparison
            </p>
            <h2 className="mt-2 font-mod-display text-3xl font-bold text-white">
              Side-by-Side Architecture Matrix
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-neutral-400">
            <span className="inline-flex items-center gap-1.5"><Palette className="h-3.5 w-3.5 text-amber-400" /> Distinct Palettes</span>
            <span className="inline-flex items-center gap-1.5"><Type className="h-3.5 w-3.5 text-amber-400" /> Distinct Typography</span>
            <span className="inline-flex items-center gap-1.5"><Layout className="h-3.5 w-3.5 text-amber-400" /> Distinct Layouts</span>
            <span className="inline-flex items-center gap-1.5"><Layers className="h-3.5 w-3.5 text-amber-400" /> Full Multi-Page</span>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="hidden grid-cols-12 border-b border-white/10 bg-white/[0.04] px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 md:grid">
            <div className="col-span-3">Dimension</div>
            <div className="col-span-4 text-[#D4B47C]">Option A — Traditional Luxury</div>
            <div className="col-span-5 text-orange-400">Option B — Modern Tech</div>
          </div>
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.dimension}
              className="grid gap-3 border-b border-white/10 px-6 py-5 last:border-b-0 md:grid-cols-12 md:gap-6"
            >
              <div className="col-span-3 text-sm font-semibold text-white">{row.dimension}</div>
              <div className="col-span-4 text-sm leading-relaxed text-neutral-300">
                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-widest text-[#D4B47C] md:hidden">
                  Option A · Luxury
                </span>
                {row.luxury}
              </div>
              <div className="col-span-5 text-sm leading-relaxed text-neutral-300">
                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-widest text-orange-400 md:hidden">
                  Option B · Modern
                </span>
                {row.modern}
              </div>
            </div>
          ))}
        </div>

        {/* Scope Guarantee Strip */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-r from-[#4A121C]/40 via-neutral-900 to-[#EA580C]/20 p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Zero Fake Payments', desc: 'Step 9 clearly marks Razorpay Gateway Integration Pending — no simulated success flow.' },
              { title: 'Shared Real Domain Data', desc: 'All 14 categories, 13 cities, 10 languages, 6 sacred temples, E-Pooja & Samagri kits modeled accurately.' },
              { title: 'Next Phase Ready', desc: 'Once you select Option A or Option B, we wire Express + PostgreSQL + Auth + Admin Dashboard directly.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
