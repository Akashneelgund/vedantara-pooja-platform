import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  Sparkles,
  Users,
  UserCheck,
  MapPin,
  Package,
  CreditCard,
  MessageSquareQuote,
  Mail,
  FileDown,
  LogOut,
  AlertTriangle,
  RefreshCw,
  Check,
  X,
  Plus,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { PageMeta } from '../../components/PageMeta';
import { CITIES, LANGUAGES, SAMAGRI_BOXES } from '../../shared/data/catalog';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
  { id: 'services', label: 'Services & Categories', icon: Sparkles },
  { id: 'pandits', label: 'Pandits & Purohits', icon: UserCheck },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'locations', label: 'Locations & Languages', icon: MapPin },
  { id: 'materials', label: 'Samagri Materials', icon: Package },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'reviews', label: 'Reviews', icon: MessageSquareQuote },
  { id: 'enquiries', label: 'Enquiries', icon: Mail },
  { id: 'reports', label: 'Reports', icon: FileDown },
];

const STATUS_BADGE = {
  PENDING: 'bg-amber-50 text-amber-900 border-amber-300',
  APPROVED: 'bg-emerald-50 text-emerald-900 border-emerald-300',
  ASSIGNED: 'bg-blue-50 text-blue-900 border-blue-300',
  COMPLETED: 'bg-lux-gold-pale text-lux-maroon border-lux-gold',
  REJECTED: 'bg-red-50 text-red-900 border-red-300',
  CANCELLED: 'bg-neutral-100 text-neutral-700 border-neutral-300',
};

function exportCsv(filename, rows) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => JSON.stringify(r[h] ?? '')).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminDashboard() {
  const { user, loading, logout } = useAuth();
  const [tab, setTab] = useState('overview');
  const [health, setHealth] = useState(null);
  const [apiError, setApiError] = useState('');
  const [statsData, setStatsData] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [bookingFilter, setBookingFilter] = useState('ALL');
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pandits, setPandits] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [payments, setPayments] = useState([]);
  const [reviews, setReviews] = useState([]);

  // Quick-add forms
  const [newPandit, setNewPandit] = useState({ name: '', title: '', experienceYears: 12, city: 'Bangalore', lineage: '' });
  const [newCategory, setNewCategory] = useState({ name: '', shortName: '', slug: '', description: '' });

  const loadAll = async () => {
    setApiError('');
    try {
      const h = await api.health();
      setHealth(h);
    } catch (e) {
      setApiError(e.message);
      return;
    }

    if (!user || user.role !== 'admin') return;

    try {
      const [st, bk, sv, ct, pd, cu, eq, py, rv] = await Promise.all([
        api.admin.stats(),
        api.admin.bookings(bookingFilter),
        api.services(),
        api.categories(),
        api.pandits(),
        api.admin.customers(),
        api.admin.enquiries(),
        api.admin.payments(),
        api.admin.reviews(),
      ]);
      setStatsData(st);
      setBookings(bk.bookings || []);
      setServices(sv.services || []);
      setCategories(ct.categories || []);
      setPandits(pd.pandits || []);
      setCustomers(cu.customers || []);
      setEnquiries(eq.enquiries || []);
      setPayments(py.payments || []);
      setReviews(rv.reviews || []);
    } catch (err) {
      setApiError(err.message);
    }
  };

  useEffect(() => {
    if (!loading) loadAll();
  }, [loading, user, bookingFilter]);

  if (loading) {
    return <div className="min-h-screen bg-lux-ivory flex items-center justify-center text-sm text-lux-muted">Loading Admin Console...</div>;
  }

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const updateBooking = async (id, payload) => {
    try {
      await api.admin.updateBooking(id, payload);
      loadAll();
    } catch (e) {
      setApiError(e.message);
    }
  };

  const handleAddPandit = async (e) => {
    e.preventDefault();
    try {
      await api.admin.createPandit({ ...newPandit, experienceYears: Number(newPandit.experienceYears) });
      setNewPandit({ name: '', title: '', experienceYears: 12, city: 'Bangalore', lineage: '' });
      loadAll();
    } catch (err) {
      setApiError(err.message);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await api.admin.createCategory({
        ...newCategory,
        slug: newCategory.slug || newCategory.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      });
      setNewCategory({ name: '', shortName: '', slug: '', description: '' });
      loadAll();
    } catch (err) {
      setApiError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-lux-ivory text-lux-ink flex flex-col lg:flex-row font-lux-body">
      <PageMeta title="Admin Console" />

      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-lux-maroon-deep text-lux-ivory shrink-0 border-r border-lux-gold/30 flex flex-col">
        <div className="p-6 border-b border-lux-gold/25">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-lux-gold text-lux-gold-light font-lux-display text-lg">
              व
            </div>
            <div>
              <p className="font-lux-display text-xl tracking-[0.1em] leading-none">VEDANTARA</p>
              <p className="text-[9px] uppercase tracking-[0.24em] text-lux-gold mt-1">Admin Console</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-xs uppercase tracking-[0.14em] transition ${
                  active
                    ? 'bg-lux-gold text-lux-maroon-deep font-semibold'
                    : 'text-lux-gold-pale/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-lux-gold/25 space-y-2 text-xs">
          <Link to="/" className="flex items-center gap-2 px-3 py-2 text-lux-gold-pale/80 hover:text-white">
            <ExternalLink className="h-3.5 w-3.5" /> View Live Site
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-2 px-3 py-2 text-lux-gold-pale/80 hover:text-red-300"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 p-6 lg:p-10 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-lux-border pb-6 mb-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-lux-gold">Operations Suite</p>
            <h1 className="font-lux-display text-4xl font-medium text-lux-maroon">
              {TABS.find((t) => t.id === tab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {health && (
              <span
                className={`border px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] ${
                  health.database?.connected
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-amber-300 bg-amber-50 text-amber-900'
                }`}
              >
                PostgreSQL: {health.database?.connected ? 'Connected' : 'Offline'}
              </span>
            )}
            <button
              type="button"
              onClick={loadAll}
              className="inline-flex items-center gap-1.5 border border-lux-border bg-white px-4 py-2 text-xs uppercase tracking-[0.14em] text-lux-maroon hover:border-lux-maroon"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
          </div>
        </div>

        {apiError && (
          <div className="mb-8 flex gap-3 border border-amber-400 bg-amber-50 p-5 text-sm text-amber-950">
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
            <div>
              <p className="font-semibold">API / Database Connection Notice</p>
              <p className="mt-1 text-xs">{apiError}</p>
            </div>
          </div>
        )}

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { label: 'Total Bookings', value: statsData?.stats?.totalBookings ?? 0 },
                { label: 'Projected Value', value: `₹${(statsData?.stats?.projectedValue ?? 0).toLocaleString('en-IN')}` },
                { label: 'Active Pandits', value: statsData?.stats?.activePandits ?? 0 },
                { label: 'Customers', value: statsData?.stats?.totalCustomers ?? 0 },
                { label: 'New Enquiries', value: statsData?.stats?.newEnquiries ?? 0 },
              ].map((kpi) => (
                <div key={kpi.label} className="border border-lux-border bg-white p-5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-lux-gold">{kpi.label}</p>
                  <p className="mt-2 font-lux-display text-3xl font-semibold text-lux-maroon">{kpi.value}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 border border-lux-border bg-white p-6">
                <h2 className="font-lux-display text-2xl font-medium text-lux-maroon mb-4">Bookings by Status</h2>
                {(statsData?.bookingsByStatus || []).length === 0 ? (
                  <p className="text-xs text-lux-muted py-6">No bookings recorded yet in PostgreSQL.</p>
                ) : (
                  <div className="space-y-3">
                    {statsData.bookingsByStatus.map((row) => {
                      const pct = Math.max(8, Math.round((row.count / Math.max(1, statsData.stats.totalBookings)) * 100));
                      return (
                        <div key={row.status}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="font-medium">{row.status}</span>
                            <span>{row.count}</span>
                          </div>
                          <div className="h-2.5 bg-lux-parchment overflow-hidden">
                            <div className="h-full bg-lux-maroon" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 border border-lux-border bg-white p-6">
                <h2 className="font-lux-display text-2xl font-medium text-lux-maroon mb-4">Recent Bookings</h2>
                {(statsData?.recentBookings || []).length === 0 ? (
                  <p className="text-xs text-lux-muted py-6">No recent bookings yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-lux-border text-lux-gold uppercase tracking-wider">
                        <tr>
                          <th className="py-2 pr-3">Code</th>
                          <th className="py-2 pr-3">Ceremony</th>
                          <th className="py-2 pr-3">City</th>
                          <th className="py-2 pr-3">Status</th>
                          <th className="py-2 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-lux-border/60">
                        {statsData.recentBookings.map((b) => (
                          <tr key={b.id}>
                            <td className="py-3 pr-3 font-medium">{b.booking_code}</td>
                            <td className="py-3 pr-3">{b.service_name_snapshot}</td>
                            <td className="py-3 pr-3 text-lux-muted">{b.city_snapshot}</td>
                            <td className="py-3 pr-3">
                              <span className={`border px-2 py-0.5 text-[10px] ${STATUS_BADGE[b.status] || ''}`}>{b.status}</span>
                            </td>
                            <td className="py-3 text-right">₹{Number(b.total_amount).toLocaleString('en-IN')}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS */}
        {tab === 'bookings' && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {['ALL', 'PENDING', 'APPROVED', 'ASSIGNED', 'COMPLETED', 'REJECTED', 'CANCELLED'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setBookingFilter(st)}
                  className={`border px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] ${
                    bookingFilter === st ? 'border-lux-maroon bg-lux-maroon text-lux-ivory' : 'border-lux-border bg-white text-lux-muted'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            <div className="border border-lux-border bg-white overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-lux-border bg-lux-parchment text-lux-maroon uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Code</th>
                    <th className="p-3">Devotee</th>
                    <th className="p-3">Ceremony</th>
                    <th className="p-3">Date & City</th>
                    <th className="p-3">Pandit</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-lux-border/60">
                  {bookings.length === 0 ? (
                    <tr><td colSpan={7} className="p-8 text-center text-lux-muted">No bookings found.</td></tr>
                  ) : bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="p-3 font-medium">{b.booking_code}</td>
                      <td className="p-3">{b.full_name}<br /><span className="text-lux-muted">{b.phone}</span></td>
                      <td className="p-3">{b.service_name_snapshot}</td>
                      <td className="p-3">{String(b.ceremony_date).slice(0, 10)} · {b.city_snapshot}</td>
                      <td className="p-3">
                        <select
                          value={b.assigned_pandit_id || ''}
                          onChange={(e) => updateBooking(b.id, { status: 'ASSIGNED', assignedPanditId: Number(e.target.value) || null })}
                          className="border border-lux-border px-2 py-1 text-xs"
                        >
                          <option value="">Assign...</option>
                          {pandits.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                      </td>
                      <td className="p-3"><span className={`border px-2 py-0.5 text-[10px] ${STATUS_BADGE[b.status] || ''}`}>{b.status}</span></td>
                      <td className="p-3 space-x-1 whitespace-nowrap">
                        <button type="button" onClick={() => updateBooking(b.id, { status: 'APPROVED' })} className="border border-emerald-300 p-1 text-emerald-700" title="Approve"><Check className="h-3.5 w-3.5" /></button>
                        <button type="button" onClick={() => updateBooking(b.id, { status: 'REJECTED' })} className="border border-red-300 p-1 text-red-700" title="Reject"><X className="h-3.5 w-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SERVICES & CATEGORIES */}
        {tab === 'services' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 border border-lux-border bg-white p-6">
              <h2 className="font-lux-display text-2xl font-medium text-lux-maroon mb-4">Active Services ({services.length})</h2>
              <div className="divide-y divide-lux-border text-sm">
                {services.map((s) => (
                  <div key={s.id} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-lux-maroon">{s.name}</p>
                      <p className="text-xs text-lux-muted">{s.duration} · {s.base_price ? `₹${Number(s.base_price).toLocaleString('en-IN')}` : 'On Enquiry'}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => api.admin.deleteService(s.id).then(loadAll)}
                      className="text-xs text-red-700 hover:underline"
                    >
                      Archive
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <form onSubmit={handleAddCategory} className="lg:col-span-5 border border-lux-border bg-white p-6 space-y-3 h-fit">
              <h2 className="font-lux-display text-2xl font-medium text-lux-maroon flex items-center gap-2"><Plus className="h-4 w-4 text-lux-gold" /> Add Category</h2>
              <input required placeholder="Category Name" value={newCategory.name} onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })} className="w-full border border-lux-border px-3 py-2 text-sm" />
              <input required placeholder="Short Label" value={newCategory.shortName} onChange={(e) => setNewCategory({ ...newCategory, shortName: e.target.value })} className="w-full border border-lux-border px-3 py-2 text-sm" />
              <input placeholder="Slug (auto if blank)" value={newCategory.slug} onChange={(e) => setNewCategory({ ...newCategory, slug: e.target.value })} className="w-full border border-lux-border px-3 py-2 text-sm" />
              <textarea rows={2} placeholder="Description" value={newCategory.description} onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })} className="w-full border border-lux-border px-3 py-2 text-sm" />
              <button type="submit" className="w-full bg-lux-maroon py-2.5 text-xs uppercase tracking-[0.16em] text-lux-ivory">Save Category</button>
              <div className="pt-4 border-t border-lux-border text-xs text-lux-muted">
                Existing categories: {categories.length}
              </div>
            </form>
          </div>
        )}

        {/* PANDITS */}
        {tab === 'pandits' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 border border-lux-border bg-white p-6 divide-y divide-lux-border">
              {pandits.map((p) => (
                <div key={p.id} className="py-4 flex justify-between gap-4">
                  <div>
                    <p className="font-lux-display text-xl font-semibold text-lux-maroon">{p.name}</p>
                    <p className="text-xs text-lux-muted">{p.title} · {p.city} · {p.experience_years} yrs</p>
                  </div>
                  <span className="text-xs text-lux-gold">★ {p.rating_avg}</span>
                </div>
              ))}
            </div>
            <form onSubmit={handleAddPandit} className="lg:col-span-5 border border-lux-border bg-white p-6 space-y-3 h-fit">
              <h2 className="font-lux-display text-2xl font-medium text-lux-maroon">Add Vedic Scholar</h2>
              <input required placeholder="Full Name" value={newPandit.name} onChange={(e) => setNewPandit({ ...newPandit, name: e.target.value })} className="w-full border border-lux-border px-3 py-2 text-sm" />
              <input required placeholder="Title / Veda Specialization" value={newPandit.title} onChange={(e) => setNewPandit({ ...newPandit, title: e.target.value })} className="w-full border border-lux-border px-3 py-2 text-sm" />
              <input required type="number" placeholder="Years Experience" value={newPandit.experienceYears} onChange={(e) => setNewPandit({ ...newPandit, experienceYears: e.target.value })} className="w-full border border-lux-border px-3 py-2 text-sm" />
              <input required placeholder="City" value={newPandit.city} onChange={(e) => setNewPandit({ ...newPandit, city: e.target.value })} className="w-full border border-lux-border px-3 py-2 text-sm" />
              <input placeholder="Pathashala / Lineage" value={newPandit.lineage} onChange={(e) => setNewPandit({ ...newPandit, lineage: e.target.value })} className="w-full border border-lux-border px-3 py-2 text-sm" />
              <button type="submit" className="w-full bg-lux-maroon py-2.5 text-xs uppercase tracking-[0.16em] text-lux-ivory">Add Scholar</button>
            </form>
          </div>
        )}

        {/* CUSTOMERS */}
        {tab === 'customers' && (
          <div className="border border-lux-border bg-white overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-lux-border bg-lux-parchment uppercase tracking-wider text-lux-maroon">
                <tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Phone</th><th className="p-3">City</th><th className="p-3">Bookings</th></tr>
              </thead>
              <tbody className="divide-y divide-lux-border/60">
                {customers.length === 0 ? <tr><td colSpan={5} className="p-8 text-center text-lux-muted">No registered customers yet.</td></tr> :
                  customers.map((c) => (
                    <tr key={c.id}><td className="p-3 font-medium">{c.full_name}</td><td className="p-3">{c.email}</td><td className="p-3">{c.phone}</td><td className="p-3">{c.default_city || '—'}</td><td className="p-3">{c.bookings_count}</td></tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {/* LOCATIONS & LANGUAGES */}
        {tab === 'locations' && (
          <div className="grid gap-8 md:grid-cols-2">
            <div className="border border-lux-border bg-white p-6">
              <h2 className="font-lux-display text-2xl text-lux-maroon mb-4">Active Cities ({CITIES.length})</h2>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((c) => <span key={c} className="border border-lux-border bg-lux-parchment px-3 py-1 text-xs">{c}</span>)}
              </div>
            </div>
            <div className="border border-lux-border bg-white p-6">
              <h2 className="font-lux-display text-2xl text-lux-maroon mb-4">Languages ({LANGUAGES.length})</h2>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((l) => <span key={l} className="border border-lux-border bg-lux-parchment px-3 py-1 text-xs">{l}</span>)}
              </div>
            </div>
          </div>
        )}

        {/* MATERIALS */}
        {tab === 'materials' && (
          <div className="grid gap-6 md:grid-cols-3">
            {SAMAGRI_BOXES.map((m) => (
              <div key={m.name} className="border border-lux-border bg-white p-6">
                <h3 className="font-lux-display text-2xl text-lux-maroon">{m.name}</h3>
                <p className="text-xs text-lux-gold mt-1">{m.items}</p>
                <p className="mt-3 text-xs text-lux-muted">{m.note}</p>
                <p className="mt-4 font-lux-display text-2xl font-semibold">{m.price}</p>
              </div>
            ))}
          </div>
        )}

        {/* PAYMENTS */}
        {tab === 'payments' && (
          <div className="border border-lux-border bg-white overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-lux-border bg-lux-parchment uppercase tracking-wider text-lux-maroon">
                <tr><th className="p-3">Booking</th><th className="p-3">Ceremony</th><th className="p-3">Gateway</th><th className="p-3">Amount</th><th className="p-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-lux-border/60">
                {payments.length === 0 ? <tr><td colSpan={5} className="p-8 text-center text-lux-muted">No payment records yet.</td></tr> :
                  payments.map((p) => (
                    <tr key={p.id}><td className="p-3 font-medium">{p.booking_code}</td><td className="p-3">{p.service_name_snapshot}</td><td className="p-3 uppercase">{p.gateway}</td><td className="p-3">₹{Number(p.amount).toLocaleString('en-IN')}</td><td className="p-3">{p.status}</td></tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {/* REVIEWS */}
        {tab === 'reviews' && (
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <div className="border border-lux-border bg-white p-8 text-center text-sm text-lux-muted">No reviews awaiting moderation.</div>
            ) : reviews.map((r) => (
              <div key={r.id} className="border border-lux-border bg-white p-6 flex flex-wrap justify-between gap-4">
                <div>
                  <p className="font-semibold text-lux-maroon">{r.reviewer_name} · {r.city} ({r.rating}★)</p>
                  <p className="mt-1 text-sm text-lux-muted">“{r.quote}”</p>
                </div>
                <button
                  type="button"
                  onClick={() => api.admin.toggleReview(r.id, !r.is_approved).then(loadAll)}
                  className="border border-lux-gold px-4 py-2 text-xs uppercase tracking-wider h-fit"
                >
                  {r.is_approved ? 'Hide' : 'Approve'}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="space-y-4">
            {enquiries.length === 0 ? (
              <div className="border border-lux-border bg-white p-8 text-center text-sm text-lux-muted">No enquiries submitted yet.</div>
            ) : enquiries.map((eq) => (
              <div key={eq.id} className="border border-lux-border bg-white p-6 flex flex-wrap justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-lux-gold">{eq.enquiry_type} · {eq.city || '—'}</p>
                  <p className="font-semibold text-lux-maroon mt-1">{eq.full_name} ({eq.phone} · {eq.email})</p>
                  <p className="mt-2 text-sm text-lux-muted">{eq.message}</p>
                </div>
                <select
                  value={eq.status}
                  onChange={(e) => api.admin.updateEnquiry(eq.id, { status: e.target.value }).then(loadAll)}
                  className="border border-lux-border px-3 py-2 text-xs h-fit"
                >
                  <option>NEW</option>
                  <option>CONTACTED</option>
                  <option>RESOLVED</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {/* REPORTS */}
        {tab === 'reports' && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-lux-border bg-white p-6">
              <h3 className="font-lux-display text-2xl text-lux-maroon">Bookings Report</h3>
              <p className="mt-2 text-xs text-lux-muted">Download all bookings as CSV ({bookings.length} records).</p>
              <button
                type="button"
                onClick={() => exportCsv('vedantara-bookings.csv', bookings)}
                className="mt-5 inline-flex items-center gap-2 bg-lux-maroon px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-lux-ivory"
              >
                <FileDown className="h-4 w-4" /> Export CSV
              </button>
            </div>
            <div className="border border-lux-border bg-white p-6">
              <h3 className="font-lux-display text-2xl text-lux-maroon">Enquiries Report</h3>
              <p className="mt-2 text-xs text-lux-muted">Download contact & temple enquiries ({enquiries.length} records).</p>
              <button
                type="button"
                onClick={() => exportCsv('vedantara-enquiries.csv', enquiries)}
                className="mt-5 inline-flex items-center gap-2 bg-lux-maroon px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-lux-ivory"
              >
                <FileDown className="h-4 w-4" /> Export CSV
              </button>
            </div>
            <div className="border border-lux-border bg-white p-6">
              <h3 className="font-lux-display text-2xl text-lux-maroon">Customers Directory</h3>
              <p className="mt-2 text-xs text-lux-muted">Download customer directory ({customers.length} records).</p>
              <button
                type="button"
                onClick={() => exportCsv('vedantara-customers.csv', customers)}
                className="mt-5 inline-flex items-center gap-2 bg-lux-maroon px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-lux-ivory"
              >
                <FileDown className="h-4 w-4" /> Export CSV
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
