import { z } from 'zod';
import { query } from '../db/pool.js';
import { createRazorpayOrder, verifyRazorpaySignature } from '../utils/razorpay.js';

const orderSchema = z.object({ bookingId: z.string().uuid() });
const verifySchema = z.object({
  bookingId: z.string().uuid(),
  razorpay_order_id: z.string().min(4),
  razorpay_payment_id: z.string().min(4),
  razorpay_signature: z.string().min(10),
});

export async function createPaymentOrder(req, res, next) {
  try {
    const { bookingId } = orderSchema.parse(req.body);
    const bRes = await query('SELECT * FROM bookings WHERE id = $1', [bookingId]);
    const booking = bRes.rows[0];
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    const result = await createRazorpayOrder({
      amountInr: Number(booking.total_amount),
      receipt: booking.booking_code,
      notes: { bookingId: booking.id },
    });

    if (!result.configured) {
      return res.status(503).json({
        code: 'GATEWAY_NOT_CONFIGURED',
        error: 'Razorpay API keys are not configured yet. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server/.env.',
      });
    }

    await query(
      `INSERT INTO payments (booking_id, gateway, gateway_order_id, amount, status)
       VALUES ($1, 'razorpay', $2, $3, 'CREATED')`,
      [booking.id, result.order.id, booking.total_amount]
    );

    return res.json({ order: result.order });
  } catch (err) {
    return next(err);
  }
}

export async function verifyPayment(req, res, next) {
  try {
    const data = verifySchema.parse(req.body);
    const valid = verifyRazorpaySignature({
      orderId: data.razorpay_order_id,
      paymentId: data.razorpay_payment_id,
      signature: data.razorpay_signature,
    });
    if (!valid) {
      return res.status(400).json({ error: 'Invalid payment signature verification failed.' });
    }
    await query(
      `UPDATE payments SET gateway_payment_id = $1, gateway_signature = $2, status = 'CAPTURED', verified_at = NOW()
       WHERE booking_id = $3 AND gateway_order_id = $4`,
      [data.razorpay_payment_id, data.razorpay_signature, data.bookingId, data.razorpay_order_id]
    );
    await query(`UPDATE bookings SET status = 'APPROVED', updated_at = NOW() WHERE id = $1`, [data.bookingId]);
    return res.json({ verified: true });
  } catch (err) {
    return next(err);
  }
}
