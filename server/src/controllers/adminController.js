import { z } from 'zod';
import { query } from '../db/pool.js';

export async function getDashboardStats(_req, res, next) {
  try {
    const [bookingsCount, revenue, panditsCount, customersCount, enquiriesCount, byStatus, recentBookings] = await Promise.all([
      query('SELECT COUNT(*)::int AS total FROM bookings'),
      query(`SELECT COALESCE(SUM(total_amount), 0)::numeric AS total FROM bookings WHERE status NOT IN ('CANCELLED', 'REJECTED')`),
      query('SELECT COUNT(*)::int AS total FROM pandits WHERE is_active = TRUE'),
      query(`SELECT COUNT(*)::int AS total FROM users WHERE role = 'customer'`),
      query(`SELECT COUNT(*)::int AS total FROM enquiries WHERE status = 'NEW'`),
      query('SELECT status, COUNT(*)::int AS count FROM bookings GROUP BY status'),
      query(`
        SELECT b.id, b.booking_code, b.service_name_snapshot, b.city_snapshot, b.ceremony_date,
               b.status, b.total_amount, d.full_name
        FROM bookings b
        LEFT JOIN booking_details d ON d.booking_id = b.id
        ORDER BY b.created_at DESC LIMIT 8
      `),
    ]);
    return res.json({
      stats: {
        totalBookings: bookingsCount.rows[0].total,
        projectedValue: Number(revenue.rows[0].total),
        activePandits: panditsCount.rows[0].total,
        totalCustomers: customersCount.rows[0].total,
        newEnquiries: enquiriesCount.rows[0].total,
      },
      bookingsByStatus: byStatus.rows,
      recentBookings: recentBookings.rows,
    });
  } catch (err) {
    return next(err);
  }
}

export async function listAllBookings(req, res, next) {
  try {
    const { status } = req.query;
    const params = [];
    let sql = `
      SELECT b.*, d.full_name, d.phone, d.email, p.name AS pandit_name,
             pay.status AS payment_status
      FROM bookings b
      LEFT JOIN booking_details d ON d.booking_id = b.id
      LEFT JOIN pandits p ON p.id = b.assigned_pandit_id
      LEFT JOIN LATERAL (
        SELECT status FROM payments WHERE booking_id = b.id ORDER BY created_at DESC LIMIT 1
      ) pay ON TRUE
    `;
    if (status && status !== 'ALL') {
      params.push(status);
      sql += ` WHERE b.status = $1`;
    }
    sql += ' ORDER BY b.created_at DESC';
    const r = await query(sql, params);
    return res.json({ bookings: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function updateBookingStatus(req, res, next) {
  try {
    const schema = z.object({
      status: z.enum(['PENDING', 'APPROVED', 'REJECTED', 'ASSIGNED', 'COMPLETED', 'CANCELLED']),
      assignedPanditId: z.number().int().nullable().optional(),
      adminNotes: z.string().max(1000).optional(),
    });
    const d = schema.parse(req.body);
    const r = await query(
      `UPDATE bookings SET
         status = $1,
         assigned_pandit_id = COALESCE($2, assigned_pandit_id),
         admin_notes = COALESCE($3, admin_notes),
         updated_at = NOW()
       WHERE id = $4
       RETURNING *`,
      [d.status, d.assignedPanditId ?? null, d.adminNotes ?? null, req.params.id]
    );
    if (!r.rows[0]) return res.status(404).json({ error: 'Booking not found' });
    return res.json({ booking: r.rows[0] });
  } catch (err) {
    return next(err);
  }
}

export async function createCategory(req, res, next) {
  try {
    const schema = z.object({
      name: z.string().min(2).max(120),
      shortName: z.string().min(2).max(60),
      slug: z.string().min(2).max(100),
      description: z.string().max(500).optional(),
    });
    const d = schema.parse(req.body);
    const r = await query(
      `INSERT INTO service_categories (slug, name, short_name, description) VALUES ($1,$2,$3,$4) RETURNING *`,
      [d.slug, d.name, d.shortName, d.description || '']
    );
    return res.status(201).json({ category: r.rows[0] });
  } catch (err) {
    return next(err);
  }
}

export async function deleteCategory(req, res, next) {
  try {
    await query('DELETE FROM service_categories WHERE id = $1', [req.params.id]);
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
}

export async function createService(req, res, next) {
  try {
    const schema = z.object({
      name: z.string().min(2).max(200),
      slug: z.string().min(2).max(160),
      categoryId: z.number().int().nullable().optional(),
      shortDesc: z.string().min(5),
      description: z.string().min(5),
      basePrice: z.number().nullable().optional(),
      samagriPrice: z.number().optional(),
      duration: z.string().min(2),
      priestsCount: z.number().int().min(1).default(1),
    });
    const d = schema.parse(req.body);
    const r = await query(
      `INSERT INTO services (category_id, slug, name, short_desc, description, base_price, samagri_price, duration, priests_count, is_enquiry_only)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [d.categoryId || null, d.slug, d.name, d.shortDesc, d.description, d.basePrice ?? null, d.samagriPrice ?? 1500, d.duration, d.priestsCount, d.basePrice == null]
    );
    return res.status(201).json({ service: r.rows[0] });
  } catch (err) {
    return next(err);
  }
}

export async function deleteService(req, res, next) {
  try {
    await query('UPDATE services SET is_active = FALSE WHERE id = $1', [req.params.id]);
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
}

export async function createPandit(req, res, next) {
  try {
    const schema = z.object({
      name: z.string().min(2).max(160),
      title: z.string().min(2).max(160),
      experienceYears: z.number().int().min(1).max(70),
      lineage: z.string().max(200).optional(),
      city: z.string().min(2).max(100),
    });
    const d = schema.parse(req.body);
    const slug = `${d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const initials = d.name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
    const r = await query(
      `INSERT INTO pandits (slug, name, title, experience_years, lineage, city, initials)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [slug, d.name, d.title, d.experienceYears, d.lineage || '', d.city, initials]
    );
    return res.status(201).json({ pandit: r.rows[0] });
  } catch (err) {
    return next(err);
  }
}

export async function listCustomers(_req, res, next) {
  try {
    const r = await query(`
      SELECT u.id, u.full_name, u.email, u.phone, u.created_at,
             c.default_city, c.gotra,
             (SELECT COUNT(*)::int FROM bookings b WHERE b.customer_user_id = u.id) AS bookings_count
      FROM users u
      LEFT JOIN customers c ON c.user_id = u.id
      WHERE u.role = 'customer'
      ORDER BY u.created_at DESC
    `);
    return res.json({ customers: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function listEnquiries(_req, res, next) {
  try {
    const r = await query('SELECT * FROM enquiries ORDER BY created_at DESC');
    return res.json({ enquiries: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function updateEnquiryStatus(req, res, next) {
  try {
    const { status } = z.object({ status: z.enum(['NEW', 'CONTACTED', 'RESOLVED']) }).parse(req.body);
    const r = await query('UPDATE enquiries SET status = $1 WHERE id = $2 RETURNING *', [status, req.params.id]);
    return res.json({ enquiry: r.rows[0] });
  } catch (err) {
    return next(err);
  }
}

export async function listPayments(_req, res, next) {
  try {
    const r = await query(`
      SELECT p.*, b.booking_code, b.service_name_snapshot
      FROM payments p
      JOIN bookings b ON b.id = p.booking_id
      ORDER BY p.created_at DESC
    `);
    return res.json({ payments: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function listAllReviews(_req, res, next) {
  try {
    const r = await query('SELECT * FROM reviews ORDER BY created_at DESC');
    return res.json({ reviews: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function toggleReviewApproval(req, res, next) {
  try {
    const { isApproved } = z.object({ isApproved: z.boolean() }).parse(req.body);
    const r = await query('UPDATE reviews SET is_approved = $1 WHERE id = $2 RETURNING *', [isApproved, req.params.id]);
    return res.json({ review: r.rows[0] });
  } catch (err) {
    return next(err);
  }
}
