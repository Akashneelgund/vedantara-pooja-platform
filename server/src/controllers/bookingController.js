import { z } from 'zod';
import { query } from '../db/pool.js';
import { queueNotification } from '../utils/notifications.js';

const createBookingSchema = z.object({
  serviceName: z.string().min(2).max(200),
  serviceSlug: z.string().optional(),
  city: z.string().min(2).max(100),
  venueType: z.enum(['home', 'office', 'temple', 'online']),
  ceremonyDate: z.string().min(8),
  timeSlot: z.string().min(2).max(120),
  language: z.string().min(2).max(60),
  samagriOption: z.enum(['complete', 'without', 'custom']),
  customSamagriNote: z.string().max(1000).optional(),
  baseAmount: z.number().min(0),
  samagriAmount: z.number().min(0),
  platformFee: z.number().min(0),
  gstAmount: z.number().min(0),
  totalAmount: z.number().min(0),
  isEnquiry: z.boolean().default(false),
  fullName: z.string().min(2).max(160),
  phone: z.string().min(8).max(30),
  email: z.string().email().max(160),
  gotra: z.string().max(100).optional(),
  nakshatra: z.string().max(100).optional(),
  address: z.string().max(500).optional(),
  specialInstructions: z.string().max(1000).optional(),
  ePoojaMode: z.string().max(20).optional(),
  prasadShippingCity: z.string().max(160).optional(),
});

function generateBookingCode() {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `VDT-${rand}`;
}

export async function createBooking(req, res, next) {
  try {
    const data = createBookingSchema.parse(req.body);

    let serviceId = null;
    if (data.serviceSlug) {
      const sRes = await query('SELECT id FROM services WHERE slug = $1', [data.serviceSlug]);
      serviceId = sRes.rows[0]?.id || null;
    }

    const bookingCode = generateBookingCode();
    const bRes = await query(
      `INSERT INTO bookings (
        booking_code, customer_user_id, service_id, service_name_snapshot, city_snapshot,
        language_snapshot, venue_type, ceremony_date, time_slot, samagri_option,
        status, is_enquiry, base_amount, samagri_amount, platform_fee, gst_amount, total_amount
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'PENDING',$11,$12,$13,$14,$15,$16)
      RETURNING *`,
      [
        bookingCode,
        req.user?.sub || null,
        serviceId,
        data.serviceName,
        data.city,
        data.language,
        data.venueType,
        data.ceremonyDate,
        data.timeSlot,
        data.samagriOption,
        data.isEnquiry,
        data.baseAmount,
        data.samagriAmount,
        data.platformFee,
        data.gstAmount,
        data.totalAmount,
      ]
    );
    const booking = bRes.rows[0];

    await query(
      `INSERT INTO booking_details (
        booking_id, full_name, phone, email, gotra, nakshatra, address,
        custom_samagri_note, special_instructions, e_pooja_mode, prasad_shipping_city
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        booking.id,
        data.fullName,
        data.phone,
        data.email,
        data.gotra || null,
        data.nakshatra || null,
        data.address || null,
        data.customSamagriNote || null,
        data.specialInstructions || null,
        data.ePoojaMode || null,
        data.prasadShippingCity || null,
      ]
    );

    await query(
      `INSERT INTO payments (booking_id, gateway, amount, status)
       VALUES ($1, 'razorpay', $2, 'GATEWAY_PENDING')`,
      [booking.id, data.totalAmount]
    );

    await queueNotification({
      userId: req.user?.sub || null,
      bookingId: booking.id,
      channel: 'EMAIL',
      recipient: data.email,
      template: 'BOOKING_CREATED',
      payload: { bookingCode, serviceName: data.serviceName },
    });

    return res.status(201).json({
      booking,
      paymentStatus: 'GATEWAY_PENDING',
      message: 'Booking draft persisted. Connect Razorpay credentials to complete online payment.',
    });
  } catch (err) {
    return next(err);
  }
}

export async function myBookings(req, res, next) {
  try {
    const r = await query(
      `SELECT b.*, d.full_name, d.phone, d.email, d.gotra, d.address,
              p.name AS pandit_name, pay.status AS payment_status
       FROM bookings b
       LEFT JOIN booking_details d ON d.booking_id = b.id
       LEFT JOIN pandits p ON p.id = b.assigned_pandit_id
       LEFT JOIN LATERAL (
         SELECT status FROM payments WHERE booking_id = b.id ORDER BY created_at DESC LIMIT 1
       ) pay ON TRUE
       WHERE b.customer_user_id = $1
       ORDER BY b.created_at DESC`,
      [req.user.sub]
    );
    return res.json({ bookings: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function getBookingById(req, res, next) {
  try {
    const r = await query(
      `SELECT b.*, d.full_name, d.phone, d.email, d.gotra, d.nakshatra, d.address,
              d.custom_samagri_note, d.special_instructions,
              p.name AS pandit_name, p.title AS pandit_title,
              pay.status AS payment_status, pay.gateway_order_id
       FROM bookings b
       LEFT JOIN booking_details d ON d.booking_id = b.id
       LEFT JOIN pandits p ON p.id = b.assigned_pandit_id
       LEFT JOIN LATERAL (
         SELECT status, gateway_order_id FROM payments WHERE booking_id = b.id ORDER BY created_at DESC LIMIT 1
       ) pay ON TRUE
       WHERE b.id = $1`,
      [req.params.id]
    );
    const booking = r.rows[0];
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (req.user.role !== 'admin' && booking.customer_user_id !== req.user.sub) {
      return res.status(403).json({ error: 'Access denied' });
    }
    return res.json({ booking });
  } catch (err) {
    return next(err);
  }
}

export async function cancelBooking(req, res, next) {
  try {
    const bRes = await query('SELECT * FROM bookings WHERE id = $1', [req.params.id]);
    const booking = bRes.rows[0];
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (req.user.role !== 'admin' && booking.customer_user_id !== req.user.sub) {
      return res.status(403).json({ error: 'Access denied' });
    }
    const upd = await query(
      `UPDATE bookings SET status = 'CANCELLED', updated_at = NOW() WHERE id = $1 RETURNING *`,
      [req.params.id]
    );
    return res.json({ booking: upd.rows[0] });
  } catch (err) {
    return next(err);
  }
}
