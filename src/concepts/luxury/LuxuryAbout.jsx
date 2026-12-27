import { Link } from 'react-router-dom';
import { TRUST_STATS, PANDITS } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function LuxuryAbout() {
  return (
    <div className="bg-lux-ivory min-h-screen">
      <section className="border-b border-lux-border bg-lux-parchment py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.26em] text-lux-gold">Our Heritage & Purpose</p>
            <h1 className="mt-3 font-lux-display text-5xl font-medium text-lux-maroon sm:text-6xl">
              Preserving Sacred Lineage for Modern Indian Homes.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-lux-muted">
              Founded to bridge centuries-old Vedic Pathashala wisdom with the clarity modern families expect, Vedantara unites over 1,250 scholarly priests across 10 linguistic traditions.
            </p>
          </div>
          <div className="lg:col-span-6 overflow-hidden border border-lux-gold/50 bg-white p-2 shadow-lux-card">
            <SmartImage
              src="/images/service-homam.jpg"
              fallback="/images/temple-sanctum.jpg"
              alt="Sacred Vedic havan and heritage rituals"
              className="aspect-[16/10] w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2">
        <div className="border border-lux-border bg-white p-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-lux-gold">Our Mission</p>
          <h2 className="mt-2 font-lux-display text-3xl font-semibold text-lux-maroon">Effortless Access to True Authenticity</h2>
          <p className="mt-4 text-sm leading-relaxed text-lux-muted">
            To ensure every household — whether in Bengaluru, Mumbai, or Boston — can perform life’s sacred milestones accurately, transparently, and meaningfully without administrative anxiety.
          </p>
        </div>
        <div className="border border-lux-border bg-lux-maroon p-10 text-lux-ivory">
          <p className="text-[11px] uppercase tracking-[0.22em] text-lux-gold">Our Vision</p>
          <h2 className="mt-2 font-lux-display text-3xl font-semibold text-lux-gold-light">Dignified Livelihoods for Vedic Scholars</h2>
          <p className="mt-4 text-sm leading-relaxed text-lux-gold-pale/85">
            Supporting hereditary and Pathashala-educated Acharyas with fair, predictable dakshina, continuous scheduling, and global reach while safeguarding oral Vedic traditions for future generations.
          </p>
        </div>
      </section>

      <section className="border-y border-lux-gold/40 bg-lux-parchment py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4 text-center">
          {TRUST_STATS.map((s) => (
            <div key={s.label}>
              <p className="font-lux-display text-5xl font-medium text-lux-maroon">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-lux-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <p className="text-[11px] uppercase tracking-[0.26em] text-lux-gold">Senior Council</p>
        <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon">Guiding Acharyas</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3 text-left">
          {PANDITS.map((p) => (
            <div key={p.id} className="border border-lux-border bg-white p-7">
              <h3 className="font-lux-display text-2xl font-semibold text-lux-maroon">{p.name}</h3>
              <p className="text-xs uppercase tracking-[0.14em] text-lux-gold mt-1">{p.title}</p>
              <p className="mt-3 text-xs text-lux-muted">{p.lineage}</p>
            </div>
          ))}
        </div>
        <Link
          to="/book"
          className="mt-12 inline-block bg-lux-maroon px-8 py-4 text-xs uppercase tracking-[0.2em] text-lux-ivory hover:bg-lux-maroon-deep transition"
        >
          Reserve a Consultation
        </Link>
      </section>
    </div>
  );
}
