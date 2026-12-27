import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { GLOBAL_FAQS } from '../shared/data/catalog';
import { PageMeta } from '../components/PageMeta';

const EXTRA_FAQS = [
  ...GLOBAL_FAQS,
  {
    q: 'Can I request a specific Pandit or Acharya by name?',
    a: 'Yes. Step 5 of our booking workflow lets you pick a preferred scholar or allow our Vedic council to match the best available senior priest for your tradition and city.',
  },
  {
    q: 'Do you provide GST invoices for office and corporate poojas?',
    a: 'Yes. Enter your company billing details in the special instructions field and a compliant GST invoice will be shared with your confirmation.',
  },
  {
    q: 'What if I need to reschedule due to a change in muhurtham?',
    a: 'Rescheduling requests submitted at least 24 hours before the ceremony are accommodated free of charge, subject to priest availability.',
  },
];

export function FaqPage() {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(0);

  const list = EXTRA_FAQS.filter(
    (f) => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-lux-ivory min-h-screen py-20 px-6">
      <PageMeta title="Frequently Asked Questions" />
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.26em] text-lux-gold text-center">Help Center</p>
        <h1 className="mt-2 text-center font-lux-display text-5xl font-medium text-lux-maroon">
          Frequently Asked Questions
        </h1>

        <div className="relative mt-10">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-lux-gold" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions about samagri, languages, cancellation..."
            className="w-full border border-lux-border bg-white py-3.5 pl-11 pr-4 text-sm outline-none focus:border-lux-maroon"
          />
        </div>

        <div className="mt-10 divide-y divide-lux-border border-y border-lux-border bg-white px-7">
          {list.map((item, i) => (
            <div key={item.q} className="py-5">
              <button
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="font-lux-display text-2xl font-medium text-lux-maroon">{item.q}</span>
                <ChevronDown className={`h-5 w-5 text-lux-gold shrink-0 transition ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && <p className="mt-3 text-sm leading-relaxed text-lux-muted">{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
