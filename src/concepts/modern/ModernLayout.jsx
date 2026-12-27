import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Flame, MapPin, Phone, Mail, ArrowUpRight, User } from 'lucide-react';
import { LegalModal } from '../../shared/components/LegalModal';
import { CITIES, CATEGORIES } from '../../shared/data/catalog';

const NAV_LINKS = [
  { to: '/modern', label: 'Explore', end: true },
  { to: '/modern/services', label: 'Services' },
  { to: '/modern/temple-services', label: 'Temples' },
  { to: '/modern/e-pooja', label: 'E-Pooja' },
  { to: '/modern/about', label: 'About' },
  { to: '/modern/contact', label: 'Contact' },
];

export function ModernLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const location = useLocation();

  return (
    <div className="mod-theme min-h-screen flex flex-col pb-16">
      {/* Crisp Modern Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-mod-border bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          {/* Logo */}
          <Link to="/modern" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-mod-saffron text-white shadow-sm transition group-hover:bg-mod-saffron-deep">
              <Flame className="h-5 w-5" />
            </div>
            <span className="font-mod-display text-xl font-bold tracking-tight text-mod-charcoal">
              vedantara<span className="text-mod-saffron">.</span>
            </span>
          </Link>

          {/* Center Segmented Nav */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-mod-border bg-mod-canvas p-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white text-mod-charcoal shadow-sm'
                      : 'text-mod-slate hover:text-mod-charcoal'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setModalType('account')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-mod-border bg-white px-3.5 py-2 text-sm font-medium text-mod-charcoal transition hover:bg-mod-surface"
            >
              <User className="h-4 w-4 text-mod-slate" />
              <span>Sign in</span>
            </button>
            <Link
              to="/modern/book"
              className="rounded-xl bg-mod-saffron px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-mod-saffron-deep"
            >
              Book a Pooja
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="lg:hidden rounded-xl border border-mod-border p-2 text-mod-charcoal"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-mod-border bg-white px-6 py-5 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${
                  location.pathname === item.to
                    ? 'bg-mod-saffron-soft text-mod-saffron-deep'
                    : 'text-mod-slate hover:bg-mod-canvas'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2.5">
              <Link
                to="/modern/book"
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-xl bg-mod-saffron py-3 text-center text-sm font-semibold text-white"
              >
                Book a Pooja
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setModalType('account');
                }}
                className="w-full rounded-xl border border-mod-border py-2.5 text-center text-sm font-medium text-mod-charcoal"
              >
                Sign In / Register
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Modern Charcoal Tech Footer */}
      <footer className="bg-mod-charcoal text-neutral-200">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-16">
          {/* Top Newsletter / Support Band */}
          <div className="mb-14 flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-7 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
                Panchang & Muhurtham Alerts
              </p>
              <h3 className="mt-1 font-mod-display text-2xl font-bold text-white">
                Never miss an auspicious festival or Ekadashi date.
              </h3>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
            >
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-neutral-400 outline-none focus:border-mod-saffron"
              />
              <button
                type="submit"
                className="rounded-xl bg-mod-saffron px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-mod-saffron-deep"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-mod-saffron text-white">
                  <Flame className="h-5 w-5" />
                </div>
                <span className="font-mod-display text-xl font-bold text-white">
                  vedantara<span className="text-mod-saffron">.</span>
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
                India’s modern spiritual services marketplace — instant Pandit booking, pure doorstep Samagri, historic temple rituals, and live global E-Pooja.
              </p>
              <div className="mt-5 space-y-2 text-sm text-neutral-300">
                <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-orange-400" /> +91 00000 00000 (Demo)</p>
                <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-orange-400" /> demo@vedantara.example</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-400" /> Bengaluru · 13 Cities Nationwide</p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">Popular Rituals</h4>
              <ul className="mt-4 space-y-2 text-sm text-neutral-300">
                {CATEGORIES.slice(1, 8).map((c) => (
                  <li key={c.id}>
                    <Link to={`/modern/services?category=${c.id}`} className="hover:text-orange-400 transition">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">Service Cities</h4>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {CITIES.map((city) => (
                  <Link
                    key={city}
                    to={`/modern/services?city=${encodeURIComponent(city)}`}
                    className="rounded-lg bg-white/10 px-2.5 py-1 text-xs text-neutral-300 hover:bg-mod-saffron hover:text-white transition"
                  >
                    {city}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">Platform</h4>
              <ul className="mt-4 space-y-2 text-sm text-neutral-300">
                <li><Link to="/modern/temple-services" className="hover:text-orange-400 transition">Temple Services</Link></li>
                <li><Link to="/modern/e-pooja" className="hover:text-orange-400 transition">Live E-Pooja</Link></li>
                <li><Link to="/modern/about" className="hover:text-orange-400 transition">About Us</Link></li>
                <li><Link to="/modern/contact" className="hover:text-orange-400 transition">Support</Link></li>
                <li><button type="button" onClick={() => setModalType('privacy')} className="hover:text-orange-400 transition">Privacy Policy</button></li>
                <li><button type="button" onClick={() => setModalType('terms')} className="hover:text-orange-400 transition">Terms</button></li>
                <li><button type="button" onClick={() => setModalType('refund')} className="hover:text-orange-400 transition">Refund Policy</button></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Vedantara Technologies. Option B Concept Preview — Modern Spiritual Technology.</p>
            <Link to="/compare" className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300">
              Compare with Option A (Luxury) <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </footer>

      <LegalModal type={modalType} onClose={() => setModalType(null)} variant="modern" />
    </div>
  );
}
