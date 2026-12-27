import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { CITIES, CATEGORIES } from '../../shared/data/catalog';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Pooja Services' },
  { to: '/temple-services', label: 'Temple Services' },
  { to: '/e-pooja', label: 'E-Pooja' },
  { to: '/about', label: 'Heritage' },
  { to: '/contact', label: 'Concierge' },
];

export function LuxuryLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  return (
    <div className="lux-theme min-h-screen flex flex-col">
      {/* Top Heritage Ribbon */}
      <div className="bg-lux-maroon-deep text-lux-gold-pale border-b border-lux-gold/25">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] tracking-[0.16em] uppercase">
          <span className="truncate">
            Authentic Vedic Purohits Across 13 Indian Cities & Live Global E-Pooja
          </span>
          <div className="hidden items-center gap-6 whitespace-nowrap shrink-0 lg:flex">
            <a href="tel:+910000000000" className="inline-flex items-center gap-1.5 hover:text-lux-gold-light transition">
              <Phone className="h-3 w-3 text-lux-gold" />
              +91 00000 00000
            </a>
            {user?.role === 'admin' && (
              <Link to="/admin" className="inline-flex items-center gap-1.5 text-lux-gold-light hover:text-white transition">
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin Console
              </Link>
            )}
            <Link
              to={user ? '/account' : '/login'}
              className="inline-flex items-center gap-1.5 hover:text-lux-gold-light transition"
            >
              <User className="h-3 w-3 text-lux-gold" />
              {user ? user.full_name.split(' ')[0] : 'Sign In'}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Editorial Header */}
      <header className="sticky top-0 z-50 border-b border-lux-border/80 bg-lux-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-lux-gold/70 bg-lux-maroon text-lux-gold-pale font-lux-display text-xl font-semibold transition group-hover:bg-lux-maroon-deep">
              व
            </div>
            <div>
              <span className="block font-lux-display text-2xl font-semibold tracking-[0.12em] text-lux-maroon leading-none">
                VEDANTARA
              </span>
              <span className="block text-[9px] uppercase tracking-[0.3em] text-lux-gold mt-1">
                Sacred Ceremonies
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 text-xs uppercase tracking-[0.16em] transition ${
                    isActive
                      ? 'text-lux-maroon font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-lux-gold'
                      : 'text-lux-muted hover:text-lux-maroon'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/book"
              className="border border-lux-maroon bg-lux-maroon px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-lux-ivory transition hover:bg-lux-maroon-deep hover:border-lux-maroon-deep"
            >
              Reserve a Ceremony
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className="lg:hidden p-2 text-lux-maroon border border-lux-border"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-lux-border bg-lux-ivory px-6 py-6 space-y-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`block border-b border-lux-border/60 pb-3 text-xs uppercase tracking-[0.18em] ${
                  location.pathname === item.to ? 'text-lux-maroon font-semibold' : 'text-lux-muted'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <Link
                to="/book"
                onClick={() => setMobileOpen(false)}
                className="w-full bg-lux-maroon py-3.5 text-center text-xs uppercase tracking-[0.18em] text-lux-ivory"
              >
                Reserve a Ceremony
              </Link>
              <Link
                to={user ? '/account' : '/login'}
                onClick={() => setMobileOpen(false)}
                className="w-full border border-lux-gold/60 py-3 text-center text-xs uppercase tracking-[0.18em] text-lux-maroon"
              >
                {user ? 'My Account' : 'Sign In / Register'}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Comprehensive Heritage Footer */}
      <footer className="bg-lux-maroon-deep text-lux-ivory border-t border-lux-gold/40">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-lux-gold text-lux-gold-light font-lux-display text-2xl">
                  व
                </div>
                <div>
                  <p className="font-lux-display text-3xl tracking-[0.12em] text-lux-ivory leading-none">
                    VEDANTARA
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-lux-gold mt-1">
                    Sacred Ceremonies
                  </p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-lux-gold-pale/80 max-w-sm">
                Connecting discerning families with Pathashala-trained Vedic scholars, curated sacred samagri,
                historic temple rites, and live global E-Pooja experiences.
              </p>
              <div className="mt-6 space-y-2.5 text-sm text-lux-gold-pale/85">
                <p className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-lux-gold" /> +91 00000 00000 (Demo)</p>
                <p className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-lux-gold" /> demo@vedantara.example</p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-lux-gold mt-0.5 shrink-0" />
                  123 Heritage Plaza, Demo Road, Bengaluru 000000 (Demo)
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-xs uppercase tracking-[0.22em] text-lux-gold font-medium">Sacred Categories</h4>
              <ul className="mt-5 space-y-2.5 text-sm text-lux-gold-pale/80">
                {CATEGORIES.slice(1, 9).map((c) => (
                  <li key={c.id}>
                    <Link to={`/services?category=${c.id}`} className="hover:text-lux-gold-light transition">{c.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-xs uppercase tracking-[0.22em] text-lux-gold font-medium">Cities Served</h4>
              <div className="mt-5 flex flex-wrap gap-2">
                {CITIES.map((city) => (
                  <Link
                    key={city}
                    to={`/services?city=${encodeURIComponent(city)}`}
                    className="border border-lux-gold/30 px-2.5 py-1 text-xs text-lux-gold-pale/85 hover:border-lux-gold hover:text-white transition"
                  >
                    {city}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs uppercase tracking-[0.22em] text-lux-gold font-medium">Explore</h4>
              <ul className="mt-5 space-y-2.5 text-sm text-lux-gold-pale/80">
                <li><Link to="/temple-services" className="hover:text-lux-gold-light transition">Temple Services</Link></li>
                <li><Link to="/e-pooja" className="hover:text-lux-gold-light transition">Online E-Pooja</Link></li>
                <li><Link to="/book" className="hover:text-lux-gold-light transition">Book a Pandit</Link></li>
                <li><Link to="/about" className="hover:text-lux-gold-light transition">Our Heritage</Link></li>
                <li><Link to="/faq" className="hover:text-lux-gold-light transition">FAQ</Link></li>
                <li><Link to="/contact" className="hover:text-lux-gold-light transition">Concierge & Map</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-lux-gold-light transition">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-lux-gold-light transition">Terms & Conditions</Link></li>
                <li><Link to="/cancellation-refund" className="hover:text-lux-gold-light transition">Cancellation & Refund</Link></li>
                <li><Link to="/admin" className="hover:text-lux-gold-light transition text-lux-gold">Admin Portal</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-14 border-t border-lux-gold/25 pt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-lux-gold-pale/65">
            <p>© 2026 Vedantara Sacred Services. All rights reserved.</p>
            <p>Verified Pathashala-Trained Scholars · Transparent Dakshina</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
