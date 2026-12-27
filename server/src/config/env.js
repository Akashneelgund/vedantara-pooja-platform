import dotenv from 'dotenv';
dotenv.config();

const databaseUrl = process.env.DATABASE_URL || '';

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  dbMode: process.env.DB_MODE || (databaseUrl ? 'external' : 'embedded'),
  databaseUrl,
  databaseSsl: process.env.DATABASE_SSL === 'true',
  jwtSecret: process.env.JWT_SECRET || 'dev-insecure-secret-change-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || '',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || '',
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || '',
  smtpHost: process.env.SMTP_HOST || '',
  whatsappToken: process.env.WHATSAPP_ACCESS_TOKEN || '',
  smsKey: process.env.SMS_PROVIDER_KEY || '',
  seedAdminEmail: process.env.SEED_ADMIN_EMAIL || 'admin@vedantara.in',
  seedAdminPassword: process.env.SEED_ADMIN_PASSWORD || 'Admin@Vedantara2026',
};

export const isRazorpayConfigured = () =>
  Boolean(env.razorpayKeyId && env.razorpayKeySecret);
