import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Clock, Languages, Star, ArrowRight } from 'lucide-react';
import { CATEGORIES, SERVICES, CITIES, LANGUAGES } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function LuxuryServices() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialCity = searchParams.get('city') || 'All Cities';

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCat);
  const [city, setCity] = useState(initialCity);
  const [language, setLanguage] = useState('All Languages');
  const [sortBy, setSortBy] = useState('popular');

  const filtered = useMemo(() => {
    let list = [...SERVICES];
    if (category !== 'all') {
      list = list.filter((s) => s.category === category);
    }
    if (language !== 'All Languages') {
      list = list.filter((s) => s.languages.includes(language));
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.shortDesc.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.price ?? 999999) - (b.price ?? 999999));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [category, language, query, sortBy]);

  const handleCategoryChange = (id) => {
    setCategory(id);
    const next = new URLSearchParams(searchParams);
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    setSearchParams(next);
  };

  return (
    <div className="bg-lux-ivory min-h-screen">
      {/* Page Banner */}
      <section className="border-b border-lux-border bg-lux-parchment py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-lux-gold">
            Complete Ritual Directory
          </p>
          <h1 className="mt-2 font-lux-display text-5xl font-medium text-lux-maroon sm:text-6xl">
            All Pooja & Vedic Services
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-lux-muted">
            Select from 14 authentic ceremony categories performed across 13 Indian cities in your family’s language and regional tradition.
          </p>

          {/* Search & Filters */}
          <div className="mt-10 grid gap-4 border border-lux-gold/40 bg-lux-ivory p-5 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-lux-gold" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Griha Pravesh, Homam, Marriage..."
                className="w-full border border-lux-border bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-lux-maroon"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border border-lux-border bg-white px-3.5 py-3 text-sm outline-none focus:border-lux-maroon"
              >
                <option>All Cities</option>
                {CITIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full border border-lux-border bg-white px-3.5 py-3 text-sm outline-none focus:border-lux-maroon"
              >
                <option>All Languages</option>
                {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full border border-lux-border bg-white px-3.5 py-3 text-sm outline-none focus:border-lux-maroon"
              >
                <option value="popular">Popular</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleCategoryChange(c.id)}
                className={`border px-3.5 py-2 text-xs uppercase tracking-[0.14em] transition ${
                  category === c.id
                    ? 'border-lux-maroon bg-lux-maroon text-lux-ivory'
                    : 'border-lux-border bg-lux-ivory text-lux-muted hover:border-lux-gold hover:text-lux-maroon'
                }`}
              >
                {c.short}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Listings */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-lux-muted">
          <span>Showing {filtered.length} {filtered.length === 1 ? 'ceremony' : 'ceremonies'}</span>
          {city !== 'All Cities' && <span className="text-lux-maroon">Availability: {city}</span>}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-lux-border bg-white p-14 text-center">
            <p className="font-lux-display text-3xl text-lux-maroon">No matching ceremonies found</p>
            <p className="mt-2 text-sm text-lux-muted">Try adjusting your search keywords or language filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setLanguage('All Languages');
                handleCategoryChange('all');
              }}
              className="mt-6 bg-lux-maroon px-6 py-3 text-xs uppercase tracking-[0.18em] text-lux-ivory"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <article
                key={s.id}
                className="group flex flex-col border border-lux-border bg-white transition hover:border-lux-gold hover:shadow-lux-card"
              >
                <Link to={`/services/${s.slug}`} className="relative overflow-hidden aspect-[4/3] bg-lux-parchment">
                  <SmartImage
                    src={s.image}
                    fallback={s.fallbackImage}
                    alt={s.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute right-4 top-4 flex items-center gap-1 bg-lux-ivory/95 px-2.5 py-1 text-xs font-medium text-lux-maroon">
                    <Star className="h-3.5 w-3.5 fill-lux-gold text-lux-gold" /> {s.rating}
                  </div>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-lux-gold">{s.sanskritTag}</p>
                  <h2 className="mt-1 font-lux-display text-2xl font-semibold text-lux-maroon">
                    <Link to={`/services/${s.slug}`} className="hover:underline underline-offset-4">
                      {s.name}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-lux-muted flex-1">{s.shortDesc}</p>
                  <div className="mt-5 space-y-2 border-t border-lux-border/80 pt-4 text-xs text-lux-muted">
                    <p className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-lux-gold" /> Duration: {s.duration}</p>
                    <p className="flex items-center gap-2"><Languages className="h-3.5 w-3.5 text-lux-gold" /> {s.languages.slice(0, 4).join(', ')}{s.languages.length > 4 ? ` +${s.languages.length - 4}` : ''}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-lux-border/80">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-lux-muted">Starting From</p>
                      <p className="font-lux-display text-2xl font-semibold text-lux-ink">{s.priceLabel}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/services/${s.slug}`}
                        className="border border-lux-border px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-lux-ink hover:border-lux-maroon transition"
                      >
                        View Details
                      </Link>
                      <Link
                        to={`/book?service=${s.id}`}
                        className="inline-flex items-center gap-1 bg-lux-maroon px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-lux-ivory hover:bg-lux-maroon-deep transition"
                      >
                        Book <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
