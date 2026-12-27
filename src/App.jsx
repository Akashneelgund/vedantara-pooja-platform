import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Production Option A — Premium Traditional Luxury
import { LuxuryLayout } from './concepts/luxury/LuxuryLayout';
import { LuxuryHome } from './concepts/luxury/LuxuryHome';
import { LuxuryServices } from './concepts/luxury/LuxuryServices';
import { LuxuryServiceDetail } from './concepts/luxury/LuxuryServiceDetail';
import { LuxuryBooking } from './concepts/luxury/LuxuryBooking';
import { LuxuryTemple } from './concepts/luxury/LuxuryTemple';
import { LuxuryEPooja } from './concepts/luxury/LuxuryEPooja';
import { LuxuryAbout } from './concepts/luxury/LuxuryAbout';
import { LuxuryContact } from './concepts/luxury/LuxuryContact';

// Auth, Account, FAQ & Legal Pages
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AccountPage } from './pages/AccountPage';
import { BookingDetailPage } from './pages/BookingDetailPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';

// Admin Dashboard Suite
import { AdminDashboard } from './pages/admin/AdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Standalone Admin Console */}
          <Route path="/admin/*" element={<AdminDashboard />} />

          {/* Public Option A — Premium Traditional Luxury Website */}
          <Route path="/" element={<LuxuryLayout />}>
            <Route index element={<LuxuryHome />} />
            <Route path="services" element={<LuxuryServices />} />
            <Route path="services/:slug" element={<LuxuryServiceDetail />} />
            <Route path="book" element={<LuxuryBooking />} />
            <Route path="temple-services" element={<LuxuryTemple />} />
            <Route path="e-pooja" element={<LuxuryEPooja />} />
            <Route path="about" element={<LuxuryAbout />} />
            <Route path="contact" element={<LuxuryContact />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="account" element={<AccountPage />} />
            <Route path="account/bookings" element={<AccountPage />} />
            <Route path="account/bookings/:id" element={<BookingDetailPage />} />
            <Route path="faq" element={<FaqPage />} />
            <Route path="privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="terms" element={<LegalPage type="terms" />} />
            <Route path="cancellation-refund" element={<LegalPage type="refund" />} />
          </Route>

          {/* Graceful redirect for legacy /luxury links */}
          <Route path="/luxury/*" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
