import { Link, useSearchParams } from 'react-router-dom';
import { Check, ArrowLeft, ArrowRight, ShieldAlert, Lock, MapPin, Calendar, Languages, Package } from 'lucide-react';
import { SERVICES, CITIES, LANGUAGES, PANDITS } from '../../shared/data/catalog';
import { BOOKING_STEPS, TIME_SLOTS, useBookingState } from '../../shared/components/useBookingState';

export function ModernBooking() {
  const [searchParams] = useSearchParams();
  const booking = useBookingState({
    serviceId: searchParams.get('service') || undefined,
    city: searchParams.get('city') || undefined,
    language: searchParams.get('language') || undefined,
    date: searchParams.get('date') || undefined,
  });

  const {
    step,
    form,
    errors,
    selectedService,
    selectedPandit,
    pricing,
    submittedDraft,
    updateField,
    next,
    back,
    goToStep,
    saveDraftPreview,
    resetDraft,
  } = booking;

  const progress = submittedDraft ? 100 : Math.round((step / 9) * 100);

  return (
    <div className="bg-mod-canvas min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-6">
        {/* Progress Header */}
        <div className="mb-8 rounded-3xl border border-mod-border bg-white p-6 shadow-mod-card">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mod-saffron">
                Step {submittedDraft ? 9 : step} of 9 · {submittedDraft ? 'Draft Complete' : BOOKING_STEPS[step - 1].label}
              </p>
              <h1 className="mt-1 font-mod-display text-3xl font-bold text-mod-charcoal">
                Book Your Ceremony
              </h1>
            </div>
            <span className="rounded-full bg-mod-saffron-soft px-3.5 py-1.5 text-xs font-bold text-mod-saffron-deep">
              {progress}% Complete
            </span>
          </div>
          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-mod-surface">
            <div
              className="h-full rounded-full bg-gradient-to-r from-mod-saffron to-amber-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {BOOKING_STEPS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => !submittedDraft && goToStep(s.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                  s.id === step && !submittedDraft
                    ? 'bg-mod-charcoal text-white'
                    : s.id < step || submittedDraft
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-mod-canvas text-mod-muted'
                }`}
              >
                {s.id}. {s.short}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Active Step Card */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-mod-border bg-white p-7 sm:p-9 shadow-mod-card">
              {submittedDraft ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                    <ShieldAlert className="h-7 w-7" />
                  </div>
                  <h2 className="mt-4 font-mod-display text-3xl font-bold text-mod-charcoal">
                    Booking Draft Saved — No Payment Charged
                  </h2>
                  <p className="mx-auto mt-3 max-w-lg text-sm text-mod-slate">
                    This prototype validates the full 9-step experience cleanly. Live <strong>Razorpay</strong> checkout, SMS/WhatsApp alerts, and PostgreSQL storage will be wired once you choose your final concept.
                  </p>
                  <div className="mx-auto mt-6 max-w-md rounded-2xl bg-mod-canvas p-5 text-left text-sm space-y-1.5">
                    <p><span className="text-mod-muted">Service:</span> <strong>{selectedService.name}</strong></p>
                    <p><span className="text-mod-muted">City:</span> {form.city} ({form.venueType})</p>
                    <p><span className="text-mod-muted">Date:</span> {form.date}</p>
                    <p><span className="text-mod-muted">Language:</span> {form.language}</p>
                    <p><span className="text-mod-muted">Devotee:</span> {form.fullName}</p>
                  </div>
                  <div className="mt-7 flex justify-center gap-3">
                    <button type="button" onClick={resetDraft} className="rounded-xl border border-mod-border px-5 py-2.5 text-sm font-semibold text-mod-charcoal">
                      New Draft
                    </button>
                    <Link to="/modern" className="rounded-xl bg-mod-saffron px-5 py-2.5 text-sm font-semibold text-white">
                      Back Home
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="font-mod-display text-2xl font-bold text-mod-charcoal">
                    {BOOKING_STEPS[step - 1].label}
                  </h2>

                  <div className="mt-6">
                    {step === 1 && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {SERVICES.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => updateField('serviceId', s.id)}
                            className={`rounded-2xl border p-4 text-left transition ${
                              form.serviceId === s.id
                                ? 'border-mod-saffron bg-mod-saffron-soft'
                                : 'border-mod-border hover:border-mod-charcoal/40'
                            }`}
                          >
                            <p className="font-semibold text-mod-charcoal">{s.name}</p>
                            <p className="mt-1 text-xs text-mod-muted">{s.duration} · {s.priceLabel}</p>
                          </button>
                        ))}
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-5">
                        <select
                          value={form.city}
                          onChange={(e) => updateField('city', e.target.value)}
                          className="w-full rounded-xl border border-mod-border bg-mod-canvas px-4 py-3 text-sm outline-none focus:border-mod-saffron"
                        >
                          {CITIES.map((c) => <option key={c}>{c}</option>)}
                        </select>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {[
                            { id: 'home', label: 'At Home / Apartment' },
                            { id: 'office', label: 'Office / Commercial' },
                            { id: 'temple', label: 'Partner Temple' },
                            { id: 'online', label: 'Live Online E-Pooja' },
                          ].map((v) => (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => updateField('venueType', v.id)}
                              className={`rounded-xl border p-4 text-left text-sm font-medium ${
                                form.venueType === v.id
                                  ? 'border-mod-saffron bg-mod-saffron-soft text-mod-saffron-deep'
                                  : 'border-mod-border text-mod-charcoal'
                              }`}
                            >
                              {v.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-5">
                        <div>
                          <input
                            type="date"
                            value={form.date}
                            onChange={(e) => updateField('date', e.target.value)}
                            className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron"
                          />
                          {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date}</p>}
                        </div>
                        <div className="space-y-2">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => updateField('timeSlot', slot)}
                              className={`w-full rounded-xl border px-4 py-3 text-left text-sm ${
                                form.timeSlot === slot
                                  ? 'border-mod-saffron bg-mod-saffron-soft font-semibold text-mod-saffron-deep'
                                  : 'border-mod-border text-mod-charcoal'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="flex flex-wrap gap-2.5">
                        {LANGUAGES.map((l) => (
                          <button
                            key={l}
                            type="button"
                            onClick={() => updateField('language', l)}
                            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                              form.language === l
                                ? 'bg-mod-saffron text-white'
                                : 'bg-mod-canvas text-mod-charcoal hover:bg-mod-surface'
                            }`}
                          >
                            {l}
                          </button>
                        ))}
                      </div>
                    )}

                    {step === 5 && (
                      <div className="space-y-3">
                        <button
                          type="button"
                          onClick={() => updateField('panditId', 'auto')}
                          className={`w-full rounded-2xl border p-5 text-left ${
                            form.panditId === 'auto' ? 'border-mod-saffron bg-mod-saffron-soft' : 'border-mod-border'
                          }`}
                        >
                          <p className="font-bold text-mod-charcoal">Smart Match — Best Available Pandit</p>
                          <p className="mt-1 text-xs text-mod-slate">Automatically matches language, tradition & city availability.</p>
                        </button>
                        {PANDITS.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updateField('panditId', p.id)}
                            className={`w-full rounded-2xl border p-5 text-left ${
                              form.panditId === p.id ? 'border-mod-saffron bg-mod-saffron-soft' : 'border-mod-border'
                            }`}
                          >
                            <div className="flex justify-between">
                              <span className="font-bold text-mod-charcoal">{p.name}</span>
                              <span className="text-xs font-semibold text-mod-saffron">★ {p.rating} · {p.experience}</span>
                            </div>
                            <p className="mt-1 text-xs text-mod-slate">{p.title} · {p.languages.join(', ')}</p>
                          </button>
                        ))}
                      </div>
                    )}

                    {step === 6 && (
                      <div className="space-y-3">
                        {[
                          { id: 'complete', title: 'Complete Samagri Kit', price: `+₹${(selectedService.samagriPrice || 1500).toLocaleString('en-IN')}`, desc: 'All dry ritual items packed & delivered to your venue.' },
                          { id: 'without', title: 'Without Samagri', price: '₹0', desc: 'Checklist sent to your email & WhatsApp.' },
                          { id: 'custom', title: 'Custom Requirements', price: 'Quoted separately', desc: 'Specify rare herbs, floral decor, or specific items.' },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => updateField('samagriOption', opt.id)}
                            className={`w-full rounded-2xl border p-5 text-left ${
                              form.samagriOption === opt.id ? 'border-mod-saffron bg-mod-saffron-soft' : 'border-mod-border'
                            }`}
                          >
                            <div className="flex justify-between font-semibold text-mod-charcoal">
                              <span>{opt.title}</span>
                              <span>{opt.price}</span>
                            </div>
                            <p className="mt-1 text-xs text-mod-slate">{opt.desc}</p>
                          </button>
                        ))}
                        {form.samagriOption === 'custom' && (
                          <div>
                            <textarea
                              rows={3}
                              value={form.customSamagriNote}
                              onChange={(e) => updateField('customSamagriNote', e.target.value)}
                              placeholder="Enter custom samagri notes..."
                              className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron"
                            />
                            {errors.customSamagriNote && <p className="mt-1 text-xs text-red-600">{errors.customSamagriNote}</p>}
                          </div>
                        )}
                      </div>
                    )}

                    {step === 7 && (
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <input type="text" placeholder="Full Name *" value={form.fullName} onChange={(e) => updateField('fullName', e.target.value)} className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                        </div>
                        <div>
                          <input type="tel" placeholder="Phone Number *" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <input type="email" placeholder="Email Address *" value={form.email} onChange={(e) => updateField('email', e.target.value)} className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                        </div>
                        <input type="text" placeholder="Gotra (optional)" value={form.gotra} onChange={(e) => updateField('gotra', e.target.value)} className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                        <input type="text" placeholder="Nakshatra (optional)" value={form.nakshatra} onChange={(e) => updateField('nakshatra', e.target.value)} className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                        <div className="sm:col-span-2">
                          <textarea rows={2} placeholder={`Address ${form.venueType !== 'online' ? '*' : '(optional)'}`} value={form.address} onChange={(e) => updateField('address', e.target.value)} className="w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                          {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
                        </div>
                        <textarea rows={2} placeholder="Special instructions (optional)" value={form.instructions} onChange={(e) => updateField('instructions', e.target.value)} className="sm:col-span-2 w-full rounded-xl border border-mod-border px-4 py-3 text-sm outline-none focus:border-mod-saffron" />
                      </div>
                    )}

                    {step === 8 && (
                      <div className="rounded-2xl bg-mod-canvas p-6 grid gap-4 sm:grid-cols-2 text-sm">
                        <div><p className="text-xs text-mod-muted">Ceremony</p><p className="font-bold text-mod-charcoal">{selectedService.name}</p></div>
                        <div><p className="text-xs text-mod-muted">Location</p><p className="font-semibold">{form.city} · {form.venueType}</p></div>
                        <div><p className="text-xs text-mod-muted">Date</p><p className="font-semibold">{form.date}</p></div>
                        <div><p className="text-xs text-mod-muted">Language</p><p className="font-semibold">{form.language}</p></div>
                        <div><p className="text-xs text-mod-muted">Pandit</p><p className="font-semibold">{selectedPandit ? selectedPandit.name : 'Smart Match'}</p></div>
                        <div><p className="text-xs text-mod-muted">Samagri</p><p className="font-semibold capitalize">{form.samagriOption}</p></div>
                        <div className="sm:col-span-2 border-t border-mod-border pt-3">
                          <p className="text-xs text-mod-muted">Customer</p>
                          <p className="font-semibold">{form.fullName} · {form.phone} · {form.email}</p>
                        </div>
                      </div>
                    )}

                    {step === 9 && (
                      <div className="space-y-5">
                        <div className="flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
                          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
                          <div>
                            <p className="font-bold">Razorpay Payment Gateway Pending</p>
                            <p className="mt-1 text-xs">No fake payment success is simulated. Real Razorpay checkout + signature verification will be wired during the backend phase.</p>
                          </div>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-mod-muted"><Lock className="h-3.5 w-3.5" /> Ready Payment Rails</p>
                          {['UPI (GPay / PhonePe)', 'Cards (Visa / Mastercard / RuPay)', 'NetBanking'].map((m) => (
                            <div key={m} className="flex items-center justify-between rounded-xl border border-mod-border px-4 py-3 text-mod-slate">
                              <span>{m}</span>
                              <span className="rounded-md bg-mod-canvas px-2 py-0.5 text-[10px] font-semibold">Pending API Key</span>
                            </div>
                          ))}
                        </div>
                        <button type="button" onClick={saveDraftPreview} className="w-full rounded-xl bg-mod-saffron py-3.5 text-sm font-bold text-white hover:bg-mod-saffron-deep">
                          Save Draft Preview (₹0 Charged)
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-mod-border pt-6">
                    <button type="button" onClick={back} disabled={step === 1} className="inline-flex items-center gap-2 rounded-xl border border-mod-border px-4 py-2.5 text-sm font-semibold text-mod-charcoal disabled:opacity-35">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    {step < 9 && (
                      <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-xl bg-mod-charcoal px-6 py-2.5 text-sm font-semibold text-white hover:bg-mod-saffron transition">
                        Next Step <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Sticky Live Checkout Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 self-start">
            <div className="rounded-3xl border border-mod-border bg-white p-6 shadow-mod-float">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mod-saffron">Summary</p>
              <h3 className="mt-1 font-mod-display text-xl font-bold text-mod-charcoal">{selectedService.name}</h3>
              <div className="mt-4 space-y-2 rounded-2xl bg-mod-canvas p-4 text-xs text-mod-slate">
                <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-mod-saffron" />{form.city} ({form.venueType})</p>
                <p className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-mod-saffron" />{form.date || 'Select date'}</p>
                <p className="flex items-center gap-2"><Languages className="h-3.5 w-3.5 text-mod-saffron" />{form.language}</p>
                <p className="flex items-center gap-2"><Package className="h-3.5 w-3.5 text-mod-saffron" />Samagri: <span className="capitalize">{form.samagriOption}</span></p>
              </div>
              <div className="mt-5 space-y-2 text-sm">
                {pricing.isEnquiry ? (
                  <p className="text-xs text-mod-muted">Custom quote provided post-enquiry.</p>
                ) : (
                  <>
                    <div className="flex justify-between"><span className="text-mod-muted">Dakshina</span><span>₹{pricing.base.toLocaleString('en-IN')}</span></div>
                    <div className="flex justify-between"><span className="text-mod-muted">Samagri</span><span>₹{pricing.samagri.toLocaleString('en-IN')}</span></div>
                    <div className="flex justify-between"><span className="text-mod-muted">Platform + GST</span><span>₹{(pricing.platformFee + pricing.gst).toLocaleString('en-IN')}</span></div>
                    <div className="flex justify-between border-t border-mod-border pt-3 text-lg font-bold text-mod-charcoal">
                      <span>Total</span>
                      <span>₹{pricing.total.toLocaleString('en-IN')}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
