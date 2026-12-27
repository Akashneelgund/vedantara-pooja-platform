import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Star, Clock, Languages, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, SERVICES, CITIES, LANGUAGES } from '../../shared/data/catalog';
import { SmartImage } from '../../shared/components/SmartImage';

export function ModernServices() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [city, setCity] = useState(searchParams.get('city') || 'All Cities');
  const [language, setLanguage] = useState('All Languages');
  const [sortBy, setSortBy] = useState('popular');

  const filtered = useMemo(() => {
    let list = [...SERVICES];
    if (category !== 'all') list = list.filter((s) => s.category === category);
    if (language !== 'All Languages') list = list.filter((s) => s.languages.includes(language));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (s) => s.name.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') list.sort((a, b) => (a.price ?? 999999) - (b.price ?? 999999));
    if (sortBy === 'price-desc') list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, language, query, sortBy]);

  const setCat = (id) => {
    setCategory(id);
    const next = new URLSearchParams(searchParams);
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    setSearchParams(next);
  };

  return (
    <div className="bg-mod-canvas min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header & Search Panel */}
        <div className="rounded-3xl border border-mod-border bg-white p-7 shadow-mod-card">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mod-saffron">Marketplace</p>
              <h1 className="mt-1 font-mod-display text-4xl font-bold text-mod-charcoal">
                All Pooja Services
              </h1>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mod-canvas px-3 py-1.5 text-xs font-medium text-mod-slate">
              <SlidersHorizontal className="h-3.5 w-3.5 text-mod-saffron" />
              {filtered.length} ceremonies available
            </span>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-mod-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ceremonies..."
                className="w-full rounded-xl border border-mod-border bg-mod-canvas py-2.5 pl-10 pr-4 text-sm outline-none focus:border-mod-saffron focus:bg-white"
              />
            </div>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-xl border border-mod-border bg-mod-canvas px-3.5 py-2.5 text-sm outline-none focus:border-mod-saffron md:col-span-3"
            >
              <option>All Cities</option>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-xl border border-mod-border bg-mod-canvas px-3.5 py-2.5 text-sm outline-none focus:border-mod-saffron md:col-span-3"
            >
              <option>All Languages</option>
              {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-mod-border bg-mod-canvas px-3.5 py-2.5 text-sm outline-none focus:border-mod-saffron md:col-span-2"
            >
              <option value="popular">Popular</option>
              <option value="price-asc">Lowest Price</option>
              <option value="price-desc">Highest Price</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === c.id
                    ? 'bg-mod-saffron text-white'
                    : 'bg-mod-canvas text-mod-slate hover:bg-mod-surface hover:text-mod-charcoal'
                }`}
              >
                {c.short}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-mod-border bg-white p-14 text-center">
            <p className="font-mod-display text-2xl font-bold text-mod-charcoal">No matching ceremonies</p>
            <button
              type="button"
              onClick={() => { setQuery(''); setLanguage('All Languages'); setCat('all'); }}
              className="mt-5 rounded-xl bg-mod-saffron px-5 py-2.5 text-sm font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <article
                key={s.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-mod-border bg-white transition hover:-translate-y-1 hover:shadow-mod-card"
              >
                <Link to={`/modern/services/${s.slug}`} className="relative aspect-[16/10] overflow-hidden bg-mod-surface">
                  <SmartImage src={s.image} fallback={s.fallbackImage} alt={s.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute right-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-mod-charcoal shadow-sm">
                    <Star className="inline h-3 w-3 fill-amber-500 text-amber-500 mr-1" />{s.rating}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-mod-display text-xl font-bold text-mod-charcoal">
                    <Link to={`/modern/services/${s.slug}`} className="hover:text-mod-saffron transition">{s.name}</Link>
                  </h2>
                  <p className="mt-2 text-sm text-mod-slate line-clamp-2 flex-1">{s.shortDesc}</p>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-mod-muted">
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-mod-saffron" />{s.duration}</span>
                    <span className="inline-flex items-center gap-1"><Languages className="h-3.5 w-3.5 text-mod-saffron" />{s.languages.length} languages</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-mod-border pt-4">
                    <p className="font-mod-display text-2xl font-bold text-mod-charcoal">{s.priceLabel}</p>
                    <div className="flex gap-2">
                      <Link to={`/modern/services/${s.slug}`} className="rounded-xl border border-mod-border px-3 py-2 text-xs font-semibold text-mod-charcoal hover:bg-mod-canvas">
                        View Details
                      </Link>
                      <Link to={`/modern/book?service=${s.id}`} className="rounded-xl bg-mod-saffron px-3.5 py-2 text-xs font-semibold text-white hover:bg-mod-saffron-deep">
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
