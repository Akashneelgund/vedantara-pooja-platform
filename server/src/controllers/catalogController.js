import { query } from '../db/pool.js';

export async function getCategories(_req, res, next) {
  try {
    const r = await query('SELECT * FROM service_categories WHERE is_active = TRUE ORDER BY sort_order ASC, name ASC');
    return res.json({ categories: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function getServices(req, res, next) {
  try {
    const { category, search } = req.query;
    const params = [];
    let sql = `
      SELECT s.*, c.slug AS category_slug, c.name AS category_name
      FROM services s
      LEFT JOIN service_categories c ON c.id = s.category_id
      WHERE s.is_active = TRUE
    `;
    if (category && category !== 'all') {
      params.push(category);
      sql += ` AND c.slug = $${params.length}`;
    }
    if (search) {
      params.push(`%${search}%`);
      sql += ` AND (s.name ILIKE $${params.length} OR s.short_desc ILIKE $${params.length})`;
    }
    sql += ' ORDER BY s.is_featured DESC, s.is_popular DESC, s.id ASC';
    const r = await query(sql, params);
    return res.json({ services: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function getServiceBySlug(req, res, next) {
  try {
    const r = await query(
      `SELECT s.*, c.slug AS category_slug, c.name AS category_name
       FROM services s
       LEFT JOIN service_categories c ON c.id = s.category_id
       WHERE s.slug = $1 AND s.is_active = TRUE`,
      [req.params.slug]
    );
    if (!r.rows[0]) return res.status(404).json({ error: 'Service not found' });
    return res.json({ service: r.rows[0] });
  } catch (err) {
    return next(err);
  }
}

export async function getLocations(_req, res, next) {
  try {
    const r = await query('SELECT * FROM locations WHERE is_active = TRUE ORDER BY is_temple_destination ASC, city_name ASC');
    return res.json({ locations: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function getLanguages(_req, res, next) {
  try {
    const r = await query('SELECT * FROM languages WHERE is_active = TRUE ORDER BY name ASC');
    return res.json({ languages: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function getPandits(_req, res, next) {
  try {
    const r = await query('SELECT * FROM pandits WHERE is_active = TRUE ORDER BY rating_avg DESC, experience_years DESC');
    return res.json({ pandits: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function getMaterials(_req, res, next) {
  try {
    const r = await query('SELECT * FROM pooja_materials WHERE is_active = TRUE ORDER BY price ASC');
    return res.json({ materials: r.rows });
  } catch (err) {
    return next(err);
  }
}

export async function getReviews(_req, res, next) {
  try {
    const r = await query('SELECT * FROM reviews WHERE is_approved = TRUE ORDER BY created_at DESC LIMIT 20');
    return res.json({ reviews: r.rows });
  } catch (err) {
    return next(err);
  }
}
