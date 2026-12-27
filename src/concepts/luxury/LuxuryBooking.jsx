import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, ArrowLeft, ArrowRight, ShieldAlert, Lock, Calendar, MapPin, Languages, Package, AlertCircle } from 'lucide-react';
import { SERVICES, CITIES, LANGUAGES, PANDITS } from '../../shared/data/catalog';
import { BOOKING_STEPS, TIME_SLOTS, useBookingState } from '../../shared/components/useBookingState';
import { api } from '../../services/api';

export function LuxuryBooking() {
  const [searchParams] = useSearchParams();
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState(null);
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

  const handleSaveBooking = async () => {
    setSubmitError('');
    setSubmitting(true);
    try {
      const res = await api.createBooking({
        serviceName: selectedService.name,
        serviceSlug: selectedService.slug,
        city: form.city,
        venueType: form.venueType,
        ceremonyDate: form.date,
        timeSlot: form.timeSlot,
        language: form.language,
        samagriOption: form.samagriOption,
        customSamagriNote: form.customSamagriNote,
        baseAmount: pricing.base,
        samagriAmount: pricing.samagri,
        platformFee: pricing.platformFee,
        gstAmount: pricing.gst,
        totalAmount: pricing.total,
        isEnquiry: pricing.isEnquiry,
        fullName: form.fullName,
        phone: form.phone,
        email: form.email,
        gotra: form.gotra,
        nakshatra: form.nakshatra,
        address: form.address,
        specialInstructions: form.instructions,
      });
      setCreatedBooking(res.booking);
      saveDraftPreview();
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-lux-ivory min-h-screen py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 border-b border-lux-border pb-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-lux-gold">
            9-Step Ceremonial Reservation
          </p>
          <h1 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon sm:text-5xl">
            Reserve Your Sacred Ceremony
          </h1>
        </div>

        {/* Stepper Bar */}
        <div className="mb-10 overflow-x-auto pb-2">
          <div className="flex min-w-[760px] items-center justify-between gap-2">
            {BOOKING_STEPS.map((s) => {
              const done = s.id < step || submittedDraft;
              const active = s.id === step && !submittedDraft;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => !submittedDraft && goToStep(s.id)}
                  className="flex flex-1 flex-col items-center gap-2 text-center group"
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-medium transition ${
                      done
                        ? 'border-lux-maroon bg-lux-maroon text-lux-ivory'
                        : active
                        ? 'border-lux-gold bg-lux-gold-pale text-lux-maroon ring-2 ring-lux-gold/30'
                        : 'border-lux-border bg-white text-lux-muted'
                    }`}
                  >
                    {done ? <Check className="h-4 w-4" /> : s.id}
                  </div>
                  <span
                    className={`text-[10px] uppercase tracking-[0.14em] ${
                      active ? 'text-lux-maroon font-semibold' : 'text-lux-muted'
                    }`}
                  >
                    {s.short}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Active Step Folio */}
          <div className="lg:col-span-8">
            <div className="border border-lux-border bg-white p-7 sm:p-10 shadow-lux-soft">
              {submittedDraft ? (
                <div className="text-center py-8">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-lux-gold bg-lux-gold-pale text-lux-maroon">
                    <ShieldAlert className="h-7 w-7" />
                  </div>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-lux-gold">
                    {createdBooking ? `Booking Ref: ${createdBooking.booking_code}` : 'Booking Draft Saved'}
                  </p>
                  <h2 className="mt-2 font-lux-display text-4xl font-medium text-lux-maroon">
                    No Payment Was Charged
                  </h2>
                  <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-lux-muted">
                    Your booking record has been saved to PostgreSQL with status <strong>PENDING / GATEWAY_PENDING</strong>. Connect live Razorpay API keys in <code>server/.env</code> to enable online checkout.
                  </p>
                  <div className="mx-auto mt-8 max-w-md border border-lux-gold/40 bg-lux-parchment p-5 text-left text-sm space-y-2">
                    <p><span className="text-lux-muted">Ceremony:</span> <strong className="text-lux-maroon">{selectedService.name}</strong></p>
                    <p><span className="text-lux-muted">City:</span> {form.city} ({form.venueType})</p>
                    <p><span className="text-lux-muted">Date:</span> {form.date || 'To be finalized'}</p>
                    <p><span className="text-lux-muted">Language:</span> {form.language}</p>
                    <p><span className="text-lux-muted">Devotee:</span> {form.fullName}</p>
                    <p><span className="text-lux-muted">Estimated Total:</span> {pricing.isEnquiry ? 'Custom Quote on Enquiry' : `₹${pricing.total.toLocaleString('en-IN')}`}</p>
                  </div>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetDraft}
                      className="border border-lux-maroon px-6 py-3 text-xs uppercase tracking-[0.18em] text-lux-maroon hover:bg-lux-parchment"
                    >
                      Start Another Draft
                    </button>
                    <Link
                      to="/"
                      className="bg-lux-maroon px-6 py-3 text-xs uppercase tracking-[0.18em] text-lux-ivory hover:bg-lux-maroon-deep"
                    >
                      Return Home
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-lux-gold">
                    Step {step} of 9
                  </p>
                  <h2 className="mt-1 font-lux-display text-3xl font-semibold text-lux-maroon">
                    {BOOKING_STEPS[step - 1].label}
                  </h2>

                  <div className="mt-7">
                    {/* STEP 1 */}
                    {step === 1 && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {SERVICES.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => updateField('serviceId', s.id)}
                            className={`border p-4 text-left transition ${
                              form.serviceId === s.id
                                ? 'border-lux-maroon bg-lux-parchment'
                                : 'border-lux-border bg-white hover:border-lux-gold'
                            }`}
                          >
                            <p className="font-lux-display text-xl font-semibold text-lux-maroon">{s.name}</p>
                            <p className="mt-1 text-xs text-lux-muted">{s.duration} · {s.priceLabel}</p>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                      <div className="space-y-6">
                        <div>
                          <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-lux-muted">City</label>
                          <select
                            value={form.city}
                            onChange={(e) => updateField('city', e.target.value)}
                            className="w-full border border-lux-border bg-white px-4 py-3 text-sm outline-none focus:border-lux-maroon"
                          >
                            {CITIES.map((c) => <option key={c}>{c}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-lux-muted">Service Venue</label>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {[
                              { id: 'home', label: 'At Home / Residence' },
                              { id: 'office', label: 'Office / Commercial Venue' },
                              { id: 'temple', label: 'Partner Temple Sanctum' },
                              { id: 'online', label: 'Live Online E-Pooja (Zoom)' },
                            ].map((v) => (
                              <button
                                key={v.id}
                                type="button"
                                onClick={() => updateField('venueType', v.id)}
                                className={`border p-4 text-left text-sm transition ${
                                  form.venueType === v.id
                                    ? 'border-lux-maroon bg-lux-parchment text-lux-maroon font-medium'
                                    : 'border-lux-border text-lux-ink hover:border-lux-gold'
                                }`}
                              >
                                {v.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                      <div className="space-y-6">
                        <div>
                          <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-lux-muted">Preferred Date *</label>
                          <input
                            type="date"
                            value={form.date}
                            onChange={(e) => updateField('date', e.target.value)}
                            className="w-full border border-lux-border bg-white px-4 py-3 text-sm outline-none focus:border-lux-maroon"
                          />
                          {errors.date && <p className="mt-1.5 text-xs text-red-700">{errors.date}</p>}
                        </div>
                        <div>
                          <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-lux-muted">Preferred Muhurtham / Slot</label>
                          <div className="grid gap-3">
                            {TIME_SLOTS.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => updateField('timeSlot', slot)}
                                className={`border px-4 py-3.5 text-left text-sm transition ${
                                  form.timeSlot === slot
                                    ? 'border-lux-maroon bg-lux-parchment text-lux-maroon font-medium'
                                    : 'border-lux-border hover:border-lux-gold'
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 4 */}
                    {step === 4 && (
                      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                        {LANGUAGES.map((l) => (
                          <button
                            key={l}
                            type="button"
                            onClick={() => updateField('language', l)}
                            className={`border px-4 py-3.5 text-sm transition ${
                              form.language === l
                                ? 'border-lux-maroon bg-lux-maroon text-lux-ivory'
                                : 'border-lux-border bg-white text-lux-ink hover:border-lux-gold'
                            }`}
                          >
                            {l}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* STEP 5 */}
                    {step === 5 && (
                      <div className="space-y-3">
                        <button
                          type="button"
                          onClick={() => updateField('panditId', 'auto')}
                          className={`w-full border p-5 text-left transition ${
                            form.panditId === 'auto'
                              ? 'border-lux-maroon bg-lux-parchment'
                              : 'border-lux-border hover:border-lux-gold'
                          }`}
                        >
                          <p className="font-lux-display text-xl font-semibold text-lux-maroon">
                            Best Available Senior Pandit (Recommended)
                          </p>
                          <p className="mt-1 text-xs text-lux-muted">
                            Our scholars team assigns a Pathashala-vetted priest matched accurately to your language, gotra, and {form.city} slot.
                          </p>
                        </button>
                        {PANDITS.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updateField('panditId', p.id)}
                            className={`w-full border p-5 text-left transition ${
                              form.panditId === p.id
                                ? 'border-lux-maroon bg-lux-parchment'
                                : 'border-lux-border hover:border-lux-gold'
                            }`}
                          >
                            <div className="flex flex-wrap justify-between gap-2">
                              <p className="font-lux-display text-xl font-semibold text-lux-maroon">{p.name}</p>
                              <span className="text-xs text-lux-gold">{p.experience} · ★ {p.rating}</span>
                            </div>
                            <p className="mt-1 text-xs text-lux-muted">{p.title} · {p.languages.join(', ')}</p>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* STEP 6 */}
                    {step === 6 && (
                      <div className="space-y-4">
                        {[
                          {
                            id: 'complete',
                            title: 'Complete Pooja Samagri Kit',
                            price: `+ ₹${(selectedService.samagriPrice || 1500).toLocaleString('en-IN')}`,
                            desc: 'All dry Vedic items, herbs, pure A2 ghee, grains & sacred cloth delivered ahead of the ceremony.',
                          },
                          {
                            id: 'without',
                            title: 'Without Samagri (Checklist Provided)',
                            price: '₹0',
                            desc: 'We email an exact, itemized checklist so your family may arrange materials independently.',
                          },
                          {
                            id: 'custom',
                            title: 'Custom Requirements',
                            price: 'Reviewed by Concierge',
                            desc: 'Specify rare herbs, additional silver kalash, floral decor, or specific lineage preferences.',
                          },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => updateField('samagriOption', opt.id)}
                            className={`w-full border p-5 text-left transition ${
                              form.samagriOption === opt.id
                                ? 'border-lux-maroon bg-lux-parchment'
                                : 'border-lux-border hover:border-lux-gold'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-4">
                              <span className="font-lux-display text-xl font-semibold text-lux-maroon">{opt.title}</span>
                              <span className="text-xs font-semibold text-lux-ink">{opt.price}</span>
                            </div>
                            <p className="mt-1 text-xs text-lux-muted">{opt.desc}</p>
                          </button>
                        ))}
                        {form.samagriOption === 'custom' && (
                          <div>
                            <textarea
                              rows={3}
                              value={form.customSamagriNote}
                              onChange={(e) => updateField('customSamagriNote', e.target.value)}
                              placeholder="Describe any custom samagri, vessel, or regional requirements..."
                              className="w-full border border-lux-border bg-white px-4 py-3 text-sm outline-none focus:border-lux-maroon"
                            />
                            {errors.customSamagriNote && (
                              <p className="mt-1 text-xs text-red-700">{errors.customSamagriNote}</p>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* STEP 7 */}
                    {step === 7 && (
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-lux-muted">Full Name *</label>
                          <input
                            type="text"
                            value={form.fullName}
                            onChange={(e) => updateField('fullName', e.target.value)}
                            className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
                          />
                          {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-lux-muted">Phone Number *</label>
                          <input
                            type="tel"
                            value={form.phone}
                            onChange={(e) => updateField('phone', e.target.value)}
                            placeholder="+91 98765 43210"
                            className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
                          />
                          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-lux-muted">Email Address *</label>
                          <input
                            type="email"
                            value={form.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
                          />
                          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-lux-muted">Gotra (Optional)</label>
                          <input
                            type="text"
                            value={form.gotra}
                            onChange={(e) => updateField('gotra', e.target.value)}
                            className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-lux-muted">Nakshatra (Optional)</label>
                          <input
                            type="text"
                            value={form.nakshatra}
                            onChange={(e) => updateField('nakshatra', e.target.value)}
                            className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-lux-muted">
                            Venue Address {form.venueType !== 'online' ? '*' : '(Optional for E-Pooja)'}
                          </label>
                          <textarea
                            rows={2}
                            value={form.address}
                            onChange={(e) => updateField('address', e.target.value)}
                            className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
                          />
                          {errors.address && <p className="mt-1 text-xs text-red-700">{errors.address}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-lux-muted">Special Instructions</label>
                          <textarea
                            rows={2}
                            value={form.instructions}
                            onChange={(e) => updateField('instructions', e.target.value)}
                            placeholder="Parking notes, elder seating, low-smoke preference..."
                            className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon"
                          />
                        </div>
                      </div>
                    )}

                    {/* STEP 8 */}
                    {step === 8 && (
                      <div className="space-y-4 border border-lux-border bg-lux-parchment p-6 text-sm">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div><p className="text-[10px] uppercase tracking-[0.18em] text-lux-gold">Ceremony</p><p className="font-lux-display text-xl font-semibold text-lux-maroon">{selectedService.name}</p></div>
                          <div><p className="text-[10px] uppercase tracking-[0.18em] text-lux-gold">City & Venue</p><p className="text-lux-ink">{form.city} · {form.venueType}</p></div>
                          <div><p className="text-[10px] uppercase tracking-[0.18em] text-lux-gold">Date & Slot</p><p className="text-lux-ink">{form.date} · {form.timeSlot}</p></div>
                          <div><p className="text-[10px] uppercase tracking-[0.18em] text-lux-gold">Language</p><p className="text-lux-ink">{form.language}</p></div>
                          <div><p className="text-[10px] uppercase tracking-[0.18em] text-lux-gold">Pandit</p><p className="text-lux-ink">{selectedPandit ? selectedPandit.name : 'Best Available Senior Pandit'}</p></div>
                          <div><p className="text-[10px] uppercase tracking-[0.18em] text-lux-gold">Samagri</p><p className="text-lux-ink capitalize">{form.samagriOption}</p></div>
                          <div className="sm:col-span-2 border-t border-lux-border pt-3">
                            <p className="text-[10px] uppercase tracking-[0.18em] text-lux-gold">Devotee Information</p>
                            <p className="text-lux-ink">{form.fullName} · {form.phone} · {form.email}</p>
                            {form.address && <p className="text-xs text-lux-muted mt-1">{form.address}</p>}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 9 — HONEST PAYMENT GATEWAY READINESS */}
                    {step === 9 && (
                      <div className="space-y-6">
                        <div className="flex gap-3 border border-amber-600/40 bg-amber-50 p-5 text-sm text-amber-950">
                          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
                          <div>
                            <p className="font-semibold">Production Razorpay Integration Pending</p>
                            <p className="mt-1 text-xs leading-relaxed">
                              Per project standards, this design preview does not simulate a fake payment success. Once you select your preferred design, live Razorpay checkout, webhook verification, and PostgreSQL order records will be connected.
                            </p>
                          </div>
                        </div>

                        <div className="border border-lux-border p-6 space-y-3 text-sm">
                          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-lux-gold mb-2">
                            <Lock className="h-3.5 w-3.5" /> Gateway Architecture Prepared
                          </div>
                          {['UPI (GPay, PhonePe, Paytm)', 'Credit / Debit Cards (Visa, Mastercard, RuPay)', 'NetBanking (All Major Indian Banks)'].map((m) => (
                            <div key={m} className="flex items-center justify-between border border-lux-border px-4 py-3 text-lux-muted">
                              <span>{m}</span>
                              <span className="text-[10px] uppercase tracking-widest border border-lux-border px-2 py-0.5">Ready</span>
                            </div>
                          ))}
                        </div>

                        {submitError && (
                          <div className="flex gap-2.5 border border-red-300 bg-red-50 p-4 text-xs text-red-900">
                            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
                            <span>{submitError}</span>
                          </div>
                        )}

                        <button
                          type="button"
                          disabled={submitting}
                          onClick={handleSaveBooking}
                          className="w-full bg-lux-maroon py-4 text-xs font-medium uppercase tracking-[0.2em] text-lux-ivory transition hover:bg-lux-maroon-deep disabled:opacity-60"
                        >
                          {submitting ? 'Saving Booking to Database...' : 'Submit Booking Request (No Charge Yet)'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Navigation Buttons */}
                  <div className="mt-10 flex items-center justify-between border-t border-lux-border pt-6">
                    <button
                      type="button"
                      onClick={back}
                      disabled={step === 1}
                      className="inline-flex items-center gap-2 border border-lux-border px-5 py-3 text-xs uppercase tracking-[0.16em] text-lux-ink disabled:opacity-35 hover:border-lux-maroon"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    {step < 9 && (
                      <button
                        type="button"
                        onClick={next}
                        className="inline-flex items-center gap-2 bg-lux-maroon px-7 py-3 text-xs uppercase tracking-[0.18em] text-lux-ivory hover:bg-lux-maroon-deep"
                      >
                        Continue <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Summary Ledger */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <div className="border border-lux-gold/50 bg-lux-parchment p-7">
              <p className="text-[10px] uppercase tracking-[0.22em] text-lux-gold">Reservation Ledger</p>
              <h3 className="mt-1.5 font-lux-display text-2xl font-semibold text-lux-maroon">
                {selectedService.name}
              </h3>

              <div className="mt-5 space-y-2.5 border-y border-lux-border py-5 text-xs text-lux-muted">
                <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-lux-gold" /> {form.city} ({form.venueType})</p>
                <p className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-lux-gold" /> {form.date || 'Date not selected'}</p>
                <p className="flex items-center gap-2"><Languages className="h-3.5 w-3.5 text-lux-gold" /> {form.language}</p>
                <p className="flex items-center gap-2"><Package className="h-3.5 w-3.5 text-lux-gold" /> Samagri: <span className="capitalize">{form.samagriOption}</span></p>
              </div>

              <div className="mt-5 space-y-2.5 text-sm">
                {pricing.isEnquiry ? (
                  <p className="text-xs text-lux-muted">Custom quote shared by our senior Acharya following consultation.</p>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-lux-muted">Base Dakshina</span>
                      <span>₹{pricing.base.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-lux-muted">Samagri Kit</span>
                      <span>₹{pricing.samagri.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-lux-muted">Concierge & GST</span>
                      <span>₹{(pricing.platformFee + pricing.gst).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between border-t border-lux-gold/40 pt-3 font-lux-display text-2xl font-semibold text-lux-maroon">
                      <span>Estimated Total</span>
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
