import { z } from 'zod';
import { query } from '../db/pool.js';

const enquirySchema = z.object({
  fullName: z.string().min(2).max(160),
  phone: z.string().min(8).max(30),
  email: z.string().email().max(160),
  city: z.string().max(100).optional(),
  enquiryType: z.enum(['GENERAL', 'TEMPLE', 'CUSTOM_CEREMONY', 'MUHURTHAM']).default('GENERAL'),
  templeName: z.string().max(140).optional(),
  message: z.string().min(5).max(2000),
});

export async function createEnquiry(req, res, next) {
  try {
    const d = enquirySchema.parse(req.body);
    const r = await query(
      `INSERT INTO enquiries (full_name, phone, email, city, enquiry_type, temple_name, message)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      [d.fullName, d.phone, d.email, d.city || null, d.enquiryType, d.templeName || null, d.message]
    );
    return res.status(201).json({ enquiry: r.rows[0] });
  } catch (err) {
    return next(err);
  }
}

export async function createReview(req, res, next) {
  try {
    const schema = z.object({
      reviewerName: z.string().min(2).max(160),
      city: z.string().min(2).max(100),
      serviceLabel: z.string().min(2).max(160),
      rating: z.number().int().min(1).max(5),
      quote: z.string().min(10).max(1200),
    });
    const d = schema.parse(req.body);
    const r = await query(
      `INSERT INTO reviews (customer_user_id, reviewer_name, city, service_label, rating, quote, is_approved)
       VALUES ($1,$2,$3,$4,$5,$6,FALSE) RETURNING *`,
      [req.user?.sub || null, d.reviewerName, d.city, d.serviceLabel, d.rating, d.quote]
    );
    return res.status(201).json({ review: r.rows[0], message: 'Review submitted for moderation.' });
  } catch (err) {
    return next(err);
  }
}
