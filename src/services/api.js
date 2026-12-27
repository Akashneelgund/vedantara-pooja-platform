const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.hostname !== 'localhost'
    ? '/api'
    : 'http://localhost:5000/api');

const TOKEN_KEY = 'vedantara_auth_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function apiRequest(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    const err = new Error('Backend API is unreachable. Start the server (cd server && npm run dev) and verify PostgreSQL.');
    err.code = 'API_UNREACHABLE';
    throw err;
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.code = data.code;
    err.details = data.details;
    throw err;
  }
  return data;
}

export const api = {
  health: () => apiRequest('/health'),
  // Auth
  login: (body) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  register: (body) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  me: () => apiRequest('/auth/me'),
  updateProfile: (body) => apiRequest('/auth/profile', { method: 'PATCH', body: JSON.stringify(body) }),
  // Catalog
  categories: () => apiRequest('/categories'),
  services: (q = '') => apiRequest(`/services${q ? `?${q}` : ''}`),
  serviceBySlug: (slug) => apiRequest(`/services/${slug}`),
  locations: () => apiRequest('/locations'),
  languages: () => apiRequest('/languages'),
  pandits: () => apiRequest('/pandits'),
  materials: () => apiRequest('/materials'),
  reviews: () => apiRequest('/reviews'),
  // Bookings
  createBooking: (body) => apiRequest('/bookings', { method: 'POST', body: JSON.stringify(body) }),
  myBookings: () => apiRequest('/bookings/mine'),
  getBooking: (id) => apiRequest(`/bookings/${id}`),
  cancelBooking: (id) => apiRequest(`/bookings/${id}/cancel`, { method: 'POST' }),
  // Payments
  createRazorpayOrder: (bookingId) =>
    apiRequest('/payments/razorpay/order', { method: 'POST', body: JSON.stringify({ bookingId }) }),
  // Enquiries & Reviews
  createEnquiry: (body) => apiRequest('/enquiries', { method: 'POST', body: JSON.stringify(body) }),
  createReview: (body) => apiRequest('/reviews', { method: 'POST', body: JSON.stringify(body) }),
  // Admin
  admin: {
    stats: () => apiRequest('/admin/stats'),
    bookings: (status = 'ALL') => apiRequest(`/admin/bookings?status=${status}`),
    updateBooking: (id, body) => apiRequest(`/admin/bookings/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    createCategory: (body) => apiRequest('/admin/categories', { method: 'POST', body: JSON.stringify(body) }),
    deleteCategory: (id) => apiRequest(`/admin/categories/${id}`, { method: 'DELETE' }),
    createService: (body) => apiRequest('/admin/services', { method: 'POST', body: JSON.stringify(body) }),
    deleteService: (id) => apiRequest(`/admin/services/${id}`, { method: 'DELETE' }),
    createPandit: (body) => apiRequest('/admin/pandits', { method: 'POST', body: JSON.stringify(body) }),
    customers: () => apiRequest('/admin/customers'),
    enquiries: () => apiRequest('/admin/enquiries'),
    updateEnquiry: (id, body) => apiRequest(`/admin/enquiries/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    payments: () => apiRequest('/admin/payments'),
    reviews: () => apiRequest('/admin/reviews'),
    toggleReview: (id, isApproved) =>
      apiRequest(`/admin/reviews/${id}`, { method: 'PATCH', body: JSON.stringify({ isApproved }) }),
  },
};
