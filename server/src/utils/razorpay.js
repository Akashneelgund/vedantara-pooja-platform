import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import { env, isRazorpayConfigured } from '../config/env.js';

let client = null;

function getClient() {
  if (!isRazorpayConfigured()) return null;
  if (!client) {
    client = new Razorpay({
      key_id: env.razorpayKeyId,
      key_secret: env.razorpayKeySecret,
    });
  }
  return client;
}

export async function createRazorpayOrder({ amountInr, receipt, notes = {} }) {
  const rz = getClient();
  if (!rz) {
    return { configured: false, order: null };
  }
  const order = await rz.orders.create({
    amount: Math.round(amountInr * 100), // paise
    currency: 'INR',
    receipt,
    notes,
  });
  return { configured: true, order };
}

export function verifyRazorpaySignature({ orderId, paymentId, signature }) {
  if (!isRazorpayConfigured()) return false;
  const expected = crypto
    .createHmac('sha256', env.razorpayKeySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}
