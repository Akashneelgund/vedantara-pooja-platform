import { useState, useMemo } from 'react';
import { SERVICES, CITIES, LANGUAGES, PANDITS } from '../data/catalog';

export const BOOKING_STEPS = [
  { id: 1, label: 'Select Pooja', short: 'Pooja' },
  { id: 2, label: 'City & Location', short: 'Location' },
  { id: 3, label: 'Date & Time', short: 'Schedule' },
  { id: 4, label: 'Language', short: 'Language' },
  { id: 5, label: 'Choose Pandit', short: 'Pandit' },
  { id: 6, label: 'Samagri Options', short: 'Samagri' },
  { id: 7, label: 'Devotee Details', short: 'Details' },
  { id: 8, label: 'Review Booking', short: 'Review' },
  { id: 9, label: 'Payment Preview', short: 'Payment' },
];

export const TIME_SLOTS = [
  '06:00 AM – 08:30 AM (Brahma / Morning Muhurtham)',
  '08:30 AM – 11:00 AM (Abhijit / Forenoon)',
  '11:00 AM – 01:30 PM (Midday Slot)',
  '04:30 PM – 07:00 PM (Pradosh / Evening)',
];

export function useBookingState(initial = {}) {
  const defaultService =
    SERVICES.find((s) => s.id === initial.serviceId) || SERVICES[0];

  const [step, setStep] = useState(1);
  const [submittedDraft, setSubmittedDraft] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    serviceId: defaultService.id,
    city: initial.city || CITIES[0],
    venueType: 'home', // home | office | temple | online
    date: initial.date || '',
    timeSlot: TIME_SLOTS[0],
    language: initial.language || LANGUAGES[0],
    panditId: 'auto',
    samagriOption: 'complete', // complete | without | custom
    customSamagriNote: '',
    fullName: '',
    phone: '',
    email: '',
    gotra: '',
    nakshatra: '',
    address: '',
    instructions: '',
  });

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === form.serviceId) || SERVICES[0],
    [form.serviceId]
  );

  const selectedPandit = useMemo(
    () => (form.panditId === 'auto' ? null : PANDITS.find((p) => p.id === form.panditId) || null),
    [form.panditId]
  );

  const pricing = useMemo(() => {
    const isEnquiry = selectedService.price === null;
    const base = isEnquiry ? 0 : selectedService.price;
    const samagri =
      form.samagriOption === 'complete'
        ? selectedService.samagriPrice || 1500
        : 0;
    const platformFee = isEnquiry ? 0 : 199;
    const subtotal = base + samagri + platformFee;
    const gst = isEnquiry ? 0 : Math.round(platformFee * 0.18);
    const total = subtotal + gst;
    return { isEnquiry, base, samagri, platformFee, gst, total };
  }, [selectedService, form.samagriOption]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};
    if (targetStep === 1 && !form.serviceId) nextErrors.serviceId = 'Please select a ceremony.';
    if (targetStep === 2 && !form.city) nextErrors.city = 'Please choose a city.';
    if (targetStep === 3 && !form.date) nextErrors.date = 'Please pick a preferred ceremony date.';
    if (targetStep === 4 && !form.language) nextErrors.language = 'Please select a preferred language.';
    if (targetStep === 6 && form.samagriOption === 'custom' && !form.customSamagriNote.trim()) {
      nextErrors.customSamagriNote = 'Please briefly describe your custom samagri requirements.';
    }
    if (targetStep === 7) {
      if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
      if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) {
        nextErrors.phone = 'Enter a valid 10-digit phone number.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Enter a valid email address.';
      }
      if (form.venueType !== 'online' && !form.address.trim()) {
        nextErrors.address = 'Ceremony address is required for in-person bookings.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const next = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(9, s + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const back = () => {
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToStep = (target) => {
    if (target <= step) {
      setStep(target);
      return;
    }
    if (validateStep(step)) {
      setStep(target);
    }
  };

  const saveDraftPreview = () => {
    setSubmittedDraft(true);
  };

  const resetDraft = () => {
    setSubmittedDraft(false);
    setStep(1);
  };

  return {
    step,
    setStep,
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
  };
}
