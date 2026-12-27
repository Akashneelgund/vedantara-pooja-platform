import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PageMeta } from '../components/PageMeta';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    setSubmitting(true);
    try {
      await register(form);
      navigate('/account');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-lux-ivory min-h-[80vh] py-20 px-6 flex items-center justify-center">
      <PageMeta title="Create Account" description="Register for Vedantara to manage Pooja bookings, Gotra preferences, and history." />
      <div className="w-full max-w-md border border-lux-gold/50 bg-white p-9 shadow-lux-card">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-lux-gold/60 bg-lux-parchment text-lux-maroon">
            <UserPlus className="h-5 w-5" />
          </div>
          <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-lux-gold">Join Vedantara</p>
          <h1 className="mt-1 font-lux-display text-4xl font-medium text-lux-maroon">Create Account</h1>
        </div>

        {error && (
          <div className="mt-6 flex gap-2.5 border border-red-300 bg-red-50 p-3.5 text-xs text-red-900">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-lux-muted">Full Name</label>
            <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full border border-lux-border px-4 py-3 text-sm outline-none focus:border-lux-maroon" />
          </div>
          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-lux-muted">Phone Number</label>
            <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" className="w-full border border-lux-border px-4 py-3 text-sm outline-none focus:border-lux-maroon" />
          </div>
          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-lux-muted">Email Address</label>
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-lux-border px-4 py-3 text-sm outline-none focus:border-lux-maroon" />
          </div>
          <div>
            <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-lux-muted">Password (min 8 characters)</label>
            <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full border border-lux-border px-4 py-3 text-sm outline-none focus:border-lux-maroon" />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 bg-lux-maroon py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-lux-ivory hover:bg-lux-maroon-deep transition disabled:opacity-60"
          >
            <span>{submitting ? 'Creating account...' : 'Register'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-lux-muted">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-lux-maroon underline underline-offset-4">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
