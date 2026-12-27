import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env, isRazorpayConfigured } from './config/env.js';
import { bootstrapDatabase, checkDatabaseHealth } from './db/pool.js';
import { runSeed } from './db/seed.js';
import { authenticate, optionalAuth, requireRole } from './middleware/auth.js';
import { errorHandler } from './middleware/errorHandler.js';
import * as authCtrl from './controllers/authController.js';
import * as catCtrl from './controllers/catalogController.js';
import * as bookCtrl from './controllers/bookingController.js';
import * as payCtrl from './controllers/paymentController.js';
import * as enqCtrl from './controllers/enquiryController.js';
import * as adminCtrl from './controllers/adminController.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../../dist');

const app = express();

app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

// Health Check
app.get('/api/health', async (_req, res) => {
  const db = await checkDatabaseHealth();
  res.json({
    status: 'ok',
    service: 'vedantara-api',
    database: db,
    integrations: {
      razorpay: isRazorpayConfigured(),
      smtp: Boolean(env.smtpHost),
      whatsapp: Boolean(env.whatsappToken),
      smsOtp: Boolean(env.smsKey),
    },
  });
});

// Auth Routes
app.post('/api/auth/register', authCtrl.register);
app.post('/api/auth/login', authCtrl.login);
app.get('/api/auth/me', authenticate, authCtrl.me);
app.patch('/api/auth/profile', authenticate, authCtrl.updateProfile);

// Public Catalog Routes
app.get('/api/categories', catCtrl.getCategories);
app.get('/api/services', catCtrl.getServices);
app.get('/api/services/:slug', catCtrl.getServiceBySlug);
app.get('/api/locations', catCtrl.getLocations);
app.get('/api/languages', catCtrl.getLanguages);
app.get('/api/pandits', catCtrl.getPandits);
app.get('/api/materials', catCtrl.getMaterials);
app.get('/api/reviews', catCtrl.getReviews);

// Booking Routes
app.post('/api/bookings', optionalAuth, bookCtrl.createBooking);
app.get('/api/bookings/mine', authenticate, bookCtrl.myBookings);
app.get('/api/bookings/:id', authenticate, bookCtrl.getBookingById);
app.post('/api/bookings/:id/cancel', authenticate, bookCtrl.cancelBooking);

// Payment Routes (Real Razorpay integration)
app.post('/api/payments/razorpay/order', payCtrl.createPaymentOrder);
app.post('/api/payments/razorpay/verify', payCtrl.verifyPayment);

// Enquiries & Reviews
app.post('/api/enquiries', enqCtrl.createEnquiry);
app.post('/api/reviews', optionalAuth, enqCtrl.createReview);

// Admin Dashboard Routes (JWT + ADMIN RBAC)
const adminRouter = express.Router();
adminRouter.use(authenticate, requireRole('admin'));
adminRouter.get('/stats', adminCtrl.getDashboardStats);
adminRouter.get('/bookings', adminCtrl.listAllBookings);
adminRouter.patch('/bookings/:id', adminCtrl.updateBookingStatus);
adminRouter.post('/categories', adminCtrl.createCategory);
adminRouter.delete('/categories/:id', adminCtrl.deleteCategory);
adminRouter.post('/services', adminCtrl.createService);
adminRouter.delete('/services/:id', adminCtrl.deleteService);
adminRouter.post('/pandits', adminCtrl.createPandit);
adminRouter.get('/customers', adminCtrl.listCustomers);
adminRouter.get('/enquiries', adminCtrl.listEnquiries);
adminRouter.patch('/enquiries/:id', adminCtrl.updateEnquiryStatus);
adminRouter.get('/payments', adminCtrl.listPayments);
adminRouter.get('/reviews', adminCtrl.listAllReviews);
adminRouter.patch('/reviews/:id', adminCtrl.toggleReviewApproval);
app.use('/api/admin', adminRouter);

// Serve built Vite frontend in production (single-service Render deployment)
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get(/^\/(?!api\/).*/, (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.use(errorHandler);

bootstrapDatabase(runSeed)
  .then(async () => {
    const db = await checkDatabaseHealth();
    console.log(`Database ready (${db.mode})`);
    app.listen(env.port, () => {
      console.log(`Vedantara API listening on http://localhost:${env.port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err.message);
    process.exit(1);
  });
