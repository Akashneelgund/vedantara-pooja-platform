import { X } from 'lucide-react';
import { FOOTER_LEGAL_NOTE } from '../data/catalog';

export function LegalModal({ type, onClose, variant = 'luxury' }) {
  if (!type) return null;

  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    refund: 'Cancellation & Refund Policy',
    account: 'Devotee Account Preview',
  };

  const body =
    type === 'account'
      ? 'Sign-in, Registration, My Bookings, and OTP verification will be wired to PostgreSQL + JWT authentication once you approve your preferred design direction.'
      : FOOTER_LEGAL_NOTE[type];

  const isLux = variant === 'luxury';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div
        className={`relative w-full max-w-lg p-7 shadow-2xl ${
          isLux
            ? 'rounded-sm border border-lux-gold/40 bg-lux-ivory text-lux-ink font-lux-body'
            : 'rounded-2xl border border-mod-border bg-white text-mod-charcoal font-mod-body'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className={`absolute right-4 top-4 p-1.5 transition ${
            isLux
              ? 'text-lux-muted hover:text-lux-maroon'
              : 'rounded-lg text-mod-slate hover:bg-mod-surface'
          }`}
        >
          <X className="h-5 w-5" />
        </button>
        <p
          className={`text-xs uppercase tracking-[0.2em] ${
            isLux ? 'text-lux-gold font-medium' : 'text-mod-saffron font-semibold'
          }`}
        >
          Vedantara Policies
        </p>
        <h3
          className={`mt-2 text-2xl ${
            isLux ? 'font-lux-display text-lux-maroon font-semibold' : 'font-mod-display font-bold'
          }`}
        >
          {titles[type]}
        </h3>
        <p className={`mt-4 text-sm leading-relaxed ${isLux ? 'text-lux-muted' : 'text-mod-slate'}`}>
          {body}
        </p>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className={`px-5 py-2.5 text-sm font-medium transition ${
              isLux
                ? 'bg-lux-maroon text-lux-ivory hover:bg-lux-maroon-deep'
                : 'rounded-xl bg-mod-charcoal text-white hover:bg-mod-saffron'
            }`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
