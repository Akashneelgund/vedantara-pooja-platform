import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Columns2, ChevronDown, ChevronUp, Sparkles, Compass, Eye } from 'lucide-react';

const PAGE_LINKS = [
  { key: '', label: 'Home' },
  { key: '/services', label: 'Services' },
  { key: '/services/griha-pravesh-vastu-shanti', label: 'Service Detail' },
  { key: '/book', label: 'Booking (9-Step)' },
  { key: '/temple-services', label: 'Temple Services' },
  { key: '/e-pooja', label: 'E-Pooja' },
  { key: '/about', label: 'About' },
  { key: '/contact', label: 'Contact' },
];

export function ConceptStudioBar() {
  const [minimized, setMinimized] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isLuxury = location.pathname.startsWith('/luxury');
  const isModern = location.pathname.startsWith('/modern');
  const isCompare = location.pathname === '/' || location.pathname === '/compare';

  const currentSubPath = isLuxury
    ? location.pathname.replace(/^\/luxury/, '')
    : isModern
    ? location.pathname.replace(/^\/modern/, '')
    : '';

  const switchConcept = (target) => {
    if (target === 'compare') {
      navigate('/compare');
      return;
    }
    const cleanSub = currentSubPath || '';
    navigate(`/${target}${cleanSub}`);
  };

  if (minimized) {
    return (
      <div className="fixed bottom-4 right-4 z-[90]">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="flex items-center gap-2 rounded-full border border-white/20 bg-neutral-950/90 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md transition hover:bg-neutral-900"
        >
          <Eye className="h-3.5 w-3.5 text-amber-400" />
          <span>Design Switcher</span>
          <ChevronUp className="h-3.5 w-3.5 opacity-70" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-[90] w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2">
      <div className="rounded-2xl border border-white/15 bg-neutral-950/95 px-3.5 py-2 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Concept toggles */}
          <div className="flex items-center gap-1.5 rounded-xl bg-white/10 p-1">
            <button
              type="button"
              onClick={() => switchConcept('luxury')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                isLuxury
                  ? 'bg-[#B58D4F] text-[#241A17] shadow-sm'
                  : 'text-neutral-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Option A · Traditional Luxury</span>
              <span className="sm:hidden">Option A</span>
            </button>

            <button
              type="button"
              onClick={() => switchConcept('modern')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                isModern
                  ? 'bg-[#EA580C] text-white shadow-sm'
                  : 'text-neutral-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Option B · Modern Tech</span>
              <span className="sm:hidden">Option B</span>
            </button>

            <button
              type="button"
              onClick={() => switchConcept('compare')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                isCompare
                  ? 'bg-white text-neutral-950 shadow-sm'
                  : 'text-neutral-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              <span>Compare</span>
            </button>
          </div>

          {/* Quick page jump (when inside a concept) */}
          {!isCompare && (
            <div className="hidden items-center gap-1 overflow-x-auto lg:flex">
              {PAGE_LINKS.map((item) => {
                const target = `/${isLuxury ? 'luxury' : 'modern'}${item.key}`;
                const active = location.pathname === target;
                return (
                  <Link
                    key={item.key || 'home'}
                    to={target}
                    className={`whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition ${
                      active
                        ? 'bg-amber-400/25 text-amber-200 border border-amber-400/40'
                        : 'text-neutral-300 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          )}

          {/* Minimize */}
          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize switcher"
            className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] text-neutral-400 transition hover:bg-white/10 hover:text-white"
          >
            <ChevronDown className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Hide</span>
          </button>
        </div>
      </div>
    </div>
  );
}
