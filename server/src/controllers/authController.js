import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { query } from '../db/pool.js';
import { signToken } from '../middleware/auth.js';

const registerSchema = z.object({
  fullName: z.string().min(2).max(160),
  email: z.string().email().max(160),
  phone: z.string().min(8).max(30),
  password: z.string().min(8).max(100),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const profileSchema = z.object({
  fullName: z.string().min(2).max(160).optional(),
  phone: z.string().min(8).max(30).optional(),
  gotra: z.string().max(100).optional(),
  nakshatra: z.string().max(100).optional(),
  rashi: z.string().max(100).optional(),
  defaultCity: z.string().max(100).optional(),
  defaultAddress: z.string().max(500).optional(),
});

export async function register(req, res, next) {
  try {
    const data = registerSchema.parse(req.body);
    const hash = await bcrypt.hash(data.password, 12);
    const userRes = await query(
      `INSERT INTO users (email, password_hash, role, full_name, phone)
       VALUES ($1, $2, 'customer', $3, $4)
       RETURNING id, email, role, full_name, phone, created_at`,
      [data.email.toLowerCase(), hash, data.fullName, data.phone]
    );
    const user = userRes.rows[0];
    await query('INSERT INTO customers (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING', [user.id]);
    const token = signToken(user);
    return res.status(201).json({ token, user });
  } catch (err) {
    return next(err);
  }
}

export async function login(req, res, next) {
  try {
    const data = loginSchema.parse(req.body);
    const userRes = await query(
      `SELECT id, email, password_hash, role, full_name, phone, is_active
       FROM users WHERE email = $1`,
      [data.email.toLowerCase()]
    );
    const user = userRes.rows[0];
    if (!user || !user.is_active) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    const ok = await bcrypt.compare(data.password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    const token = signToken(user);
    const { password_hash: _hidden, ...safeUser } = user;
    return res.json({ token, user: safeUser });
  } catch (err) {
    return next(err);
  }
}

export async function me(req, res, next) {
  try {
    const userRes = await query(
      `SELECT u.id, u.email, u.role, u.full_name, u.phone, u.created_at,
              c.gotra, c.nakshatra, c.rashi, c.default_city, c.default_address
       FROM users u
       LEFT JOIN customers c ON c.user_id = u.id
       WHERE u.id = $1`,
      [req.user.sub]
    );
    if (!userRes.rows[0]) return res.status(404).json({ error: 'User not found' });
    return res.json({ user: userRes.rows[0] });
  } catch (err) {
    return next(err);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const data = profileSchema.parse(req.body);
    if (data.fullName || data.phone) {
      await query(
        `UPDATE users SET
           full_name = COALESCE($1, full_name),
           phone = COALESCE($2, phone),
           updated_at = NOW()
         WHERE id = $3`,
        [data.fullName || null, data.phone || null, req.user.sub]
      );
    }
    await query(
      `INSERT INTO customers (user_id, gotra, nakshatra, rashi, default_city, default_address)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (user_id) DO UPDATE SET
         gotra = COALESCE($2, customers.gotra),
         nakshatra = COALESCE($3, customers.nakshatra),
         rashi = COALESCE($4, customers.rashi),
         default_city = COALESCE($5, customers.default_city),
         default_address = COALESCE($6, customers.default_address),
         updated_at = NOW()`,
      [
        req.user.sub,
        data.gotra ?? null,
        data.nakshatra ?? null,
        data.rashi ?? null,
        data.defaultCity ?? null,
        data.defaultAddress ?? null,
      ]
    );
    return me(req, res, next);
  } catch (err) {
    return next(err);
  }
}
