import { PageMeta } from '../components/PageMeta';

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Updated December 2026',
    sections: [
      { h: 'Information We Collect', p: 'We collect contact information (name, phone, email, address) along with optional spiritual preferences (Gotra, Nakshatra, Rashi, preferred language) strictly to coordinate your scheduled Pooja, Sankalp, and Samagri delivery.' },
      { h: 'How We Protect Your Data', p: 'All authentication credentials are hashed using bcrypt. Protected APIs enforce JWT tokens and role-based access control. Payment details are processed directly by Razorpay and never stored on Vedantara servers.' },
      { h: 'Third-Party Sharing', p: 'Only the minimal ceremony details required (name, language, venue address, muhurtham) are shared with your assigned Vedic Pandit or prasad courier partner. We never sell devotee data.' },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Updated December 2026',
    sections: [
      { h: 'Booking Confirmation', p: 'Ceremony bookings are confirmed subject to priest availability and verification of your chosen muhurtham date and time slot.' },
      { h: 'Regional Customs & Dakshina', p: 'All transparent dakshina inclusions are disclosed prior to checkout. Any optional additional rituals requested verbally during the ceremony are at the family’s sole discretion.' },
      { h: 'Online E-Pooja & Prasad Dispatch', p: 'International and domestic prasad shipments depend on courier transit times. Personalized HD recordings are retained securely for 30 days.' },
    ],
  },
  refund: {
    title: 'Cancellation & Refund Policy',
    subtitle: 'Transparent 48-Hour Guarantee',
    sections: [
      { h: '48 Hours or More Before Ceremony', p: 'Cancellations submitted 48 hours or more prior to the scheduled muhurtham time are eligible for a full refund, processed to the original payment method within 10–12 working days.' },
      { h: 'Within 48 Hours & Same-Day', p: 'Because senior scholars reserve the muhurtham slot exclusively and samagri kits are hand-packed in advance, cancellations within 48 hours of the ceremony are non-refundable.' },
      { h: 'Complimentary Rescheduling', p: 'Rescheduling requests submitted at least 24 hours prior to the ceremony are accommodated without penalty, subject to scholar availability.' },
    ],
  },
};

export function LegalPage({ type }) {
  const doc = CONTENT[type] || CONTENT.privacy;
  return (
    <div className="bg-lux-ivory min-h-screen py-20 px-6">
      <PageMeta title={doc.title} />
      <article className="mx-auto max-w-3xl border border-lux-border bg-white p-10 sm:p-14 shadow-lux-soft">
        <p className="text-[11px] uppercase tracking-[0.24em] text-lux-gold">{doc.subtitle}</p>
        <h1 className="mt-2 font-lux-display text-5xl font-medium text-lux-maroon">{doc.title}</h1>
        <div className="mt-10 space-y-8 border-t border-lux-border pt-8">
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-lux-display text-2xl font-semibold text-lux-maroon">{s.h}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-lux-muted">{s.p}</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
