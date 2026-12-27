import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { LogOut, Calendar, User, ShieldCheck, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { PageMeta } from '../components/PageMeta';

export function AccountPage() {
  const { user, loading, logout, refreshMe } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [bError, setBError] = useState('');
  const [profile, setProfile] = useState({
    fullName: '',
    phone: '',
    gotra: '',
    nakshatra: '',
    rashi: '',
    defaultCity: '',
    defaultAddress: '',
  });
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (user) {
      setProfile({
        fullName: user.full_name || '',
        phone: user.phone || '',
        gotra: user.gotra || '',
        nakshatra: user.nakshatra || '',
        rashi: user.rashi || '',
        defaultCity: user.default_city || '',
        defaultAddress: user.default_address || '',
      });
      api.myBookings()
        .then((d) => setBookings(d.bookings || []))
        .catch((e) => setBError(e.message));
    }
  }, [user]);

  if (loading) {
    return <div className="bg-lux-ivory min-h-[70vh] py-24 text-center text-sm text-lux-muted">Loading devotee profile...</div>;
  }
  if (!user) return <Navigate to="/login" replace />;

  const saveProfile = async (e) => {
    e.preventDefault();
    setSavedMsg('');
    try {
      await api.updateProfile(profile);
      await refreshMe();
      setSavedMsg('Profile preferences updated successfully.');
    } catch (err) {
      setBError(err.message);
    }
  };

  return (
    <div className="bg-lux-ivory min-h-screen py-16">
      <PageMeta title="My Account" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-lux-border pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-lux-gold">Devotee Sanctuary</p>
            <h1 className="mt-1 font-lux-display text-4xl font-medium text-lux-maroon sm:text-5xl">
              Namaste, {user.full_name}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {user.role === 'admin' && (
              <Link to="/admin" className="inline-flex items-center gap-1.5 border border-lux-gold bg-lux-gold-pale px-4 py-2 text-xs uppercase tracking-[0.16em] text-lux-maroon">
                <ShieldCheck className="h-4 w-4" /> Admin Console
              </Link>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 border border-lux-border px-4 py-2 text-xs uppercase tracking-[0.16em] text-lux-muted hover:border-lux-maroon hover:text-lux-maroon"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* My Bookings */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-lux-display text-3xl font-medium text-lux-maroon">
                <Calendar className="h-5 w-5 text-lux-gold" /> My Bookings
              </h2>
              <Link to="/book" className="text-xs uppercase tracking-[0.16em] text-lux-gold hover:underline">+ New Ceremony</Link>
            </div>

            {bError && (
              <div className="flex gap-2 border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
                <AlertCircle className="h-4 w-4 shrink-0" /> {bError}
              </div>
            )}

            {bookings.length === 0 ? (
              <div className="border border-lux-border bg-white p-10 text-center">
                <p className="font-lux-display text-2xl text-lux-maroon">No ceremonies booked yet</p>
                <p className="mt-2 text-sm text-lux-muted">Reserve a Pooja, Homam, or E-Pooja to track it here.</p>
                <Link to="/services" className="mt-5 inline-block bg-lux-maroon px-6 py-3 text-xs uppercase tracking-[0.18em] text-lux-ivory">
                  Browse Services
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <Link
                    key={b.id}
                    to={`/account/bookings/${b.id}`}
                    className="block border border-lux-border bg-white p-6 transition hover:border-lux-gold"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-lux-gold">{b.booking_code}</p>
                        <h3 className="mt-1 font-lux-display text-2xl font-semibold text-lux-maroon">{b.service_name_snapshot}</h3>
                      </div>
                      <span className="border border-lux-gold/50 bg-lux-parchment px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-lux-maroon">
                        {b.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-lux-muted">
                      {b.city_snapshot} · {String(b.ceremony_date).slice(0, 10)} · {b.language_snapshot}
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-lux-border/80 pt-3 text-xs">
                      <span>Pandit: {b.pandit_name || 'Awaiting assignment'}</span>
                      <span className="font-semibold text-lux-ink">
                        {b.is_enquiry ? 'On Enquiry' : `₹${Number(b.total_amount).toLocaleString('en-IN')}`}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Profile Management */}
          <form onSubmit={saveProfile} className="lg:col-span-5 border border-lux-gold/50 bg-white p-7 space-y-4 h-fit">
            <h2 className="flex items-center gap-2 font-lux-display text-2xl font-medium text-lux-maroon">
              <User className="h-5 w-5 text-lux-gold" /> Profile & Sankalp Defaults
            </h2>
            {savedMsg && (
              <p className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-900">
                <Check className="h-4 w-4 text-emerald-700" /> {savedMsg}
              </p>
            )}
            <input placeholder="Full Name" value={profile.fullName} onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon" />
            <input placeholder="Phone" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Gotra" value={profile.gotra} onChange={(e) => setProfile({ ...profile, gotra: e.target.value })} className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon" />
              <input placeholder="Nakshatra" value={profile.nakshatra} onChange={(e) => setProfile({ ...profile, nakshatra: e.target.value })} className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon" />
            </div>
            <input placeholder="Rashi" value={profile.rashi} onChange={(e) => setProfile({ ...profile, rashi: e.target.value })} className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon" />
            <input placeholder="Default City" value={profile.defaultCity} onChange={(e) => setProfile({ ...profile, defaultCity: e.target.value })} className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon" />
            <textarea rows={2} placeholder="Default Address" value={profile.defaultAddress} onChange={(e) => setProfile({ ...profile, defaultAddress: e.target.value })} className="w-full border border-lux-border px-3.5 py-2.5 text-sm outline-none focus:border-lux-maroon" />
            <button type="submit" className="w-full bg-lux-maroon py-3 text-xs uppercase tracking-[0.18em] text-lux-ivory hover:bg-lux-maroon-deep transition">
              Save Preferences
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
