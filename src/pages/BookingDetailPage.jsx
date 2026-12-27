import { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PageMeta } from '../components/PageMeta';

export function BookingDetailPage() {
  const { id } = useParams();
  const { user, loading } = useAuth();
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && id) {
      api.getBooking(id).then((d) => setBooking(d.booking)).catch((e) => setError(e.message));
    }
  }, [user, id]);

  if (loading) return <div className="py-24 text-center text-sm text-lux-muted">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  const handleCancel = async () => {
    if (!window.confirm('Request cancellation for this booking? Refunds follow our 48-hour policy.')) return;
    try {
      const r = await api.cancelBooking(id);
      setBooking({ ...booking, status: r.booking.status });
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="bg-lux-ivory min-h-screen py-16 px-6">
      <PageMeta title="Booking Details" />
      <div className="mx-auto max-w-3xl">
        <Link to="/account" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-lux-gold hover:text-lux-maroon">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to My Account
        </Link>

        {error && (
          <div className="mt-6 flex gap-2 border border-red-300 bg-red-50 p-4 text-xs text-red-900">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        {booking && (
          <div className="mt-6 border border-lux-gold/50 bg-white p-9 shadow-lux-soft space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-lux-border pb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-lux-gold">{booking.booking_code}</p>
                <h1 className="mt-1 font-lux-display text-4xl font-medium text-lux-maroon">{booking.service_name_snapshot}</h1>
              </div>
              <span className="border border-lux-gold bg-lux-parchment px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-lux-maroon">
                {booking.status}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div><p className="text-[10px] uppercase tracking-[0.16em] text-lux-gold">City & Venue</p><p>{booking.city_snapshot} ({booking.venue_type})</p></div>
              <div><p className="text-[10px] uppercase tracking-[0.16em] text-lux-gold">Date & Slot</p><p>{String(booking.ceremony_date).slice(0, 10)} · {booking.time_slot}</p></div>
              <div><p className="text-[10px] uppercase tracking-[0.16em] text-lux-gold">Language</p><p>{booking.language_snapshot}</p></div>
              <div><p className="text-[10px] uppercase tracking-[0.16em] text-lux-gold">Assigned Pandit</p><p>{booking.pandit_name || 'Pending assignment'}</p></div>
              <div><p className="text-[10px] uppercase tracking-[0.16em] text-lux-gold">Samagri Option</p><p className="capitalize">{booking.samagri_option}</p></div>
              <div><p className="text-[10px] uppercase tracking-[0.16em] text-lux-gold">Payment Status</p><p>{booking.payment_status || 'GATEWAY_PENDING'}</p></div>
            </div>

            <div className="border-t border-lux-border pt-6 text-sm space-y-2">
              <p><span className="text-lux-muted">Devotee:</span> {booking.full_name} ({booking.phone}, {booking.email})</p>
              {booking.address && <p><span className="text-lux-muted">Address:</span> {booking.address}</p>}
              {booking.gotra && <p><span className="text-lux-muted">Gotra / Nakshatra:</span> {booking.gotra} {booking.nakshatra ? `· ${booking.nakshatra}` : ''}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-lux-border pt-6">
              <p className="font-lux-display text-3xl font-semibold text-lux-maroon">
                {booking.is_enquiry ? 'On Enquiry' : `₹${Number(booking.total_amount).toLocaleString('en-IN')}`}
              </p>
              {!['CANCELLED', 'COMPLETED', 'REJECTED'].includes(booking.status) && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="border border-red-300 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-red-800 hover:bg-red-50"
                >
                  Request Cancellation
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
