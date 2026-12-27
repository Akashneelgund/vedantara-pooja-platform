import { env } from '../config/env.js';
import { query } from '../db/pool.js';

/**
 * Queues Email / WhatsApp / SMS notifications in PostgreSQL.
 * Records status as SKIPPED_NOT_CONFIGURED when external API credentials are absent.
 */
export async function queueNotification({ userId = null, bookingId = null, channel, recipient, template, payload = {} }) {
  const configured =
    (channel === 'EMAIL' && Boolean(env.smtpHost)) ||
    (channel === 'WHATSAPP' && Boolean(env.whatsappToken)) ||
    (channel === 'SMS' && Boolean(env.smsKey)) ||
    channel === 'IN_APP';

  const status = configured ? 'QUEUED' : 'SKIPPED_NOT_CONFIGURED';

  try {
    await query(
      `INSERT INTO notifications (user_id, booking_id, channel, recipient, template, payload, status)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7)`,
      [userId, bookingId, channel, recipient, template, JSON.stringify(payload), status]
    );
  } catch (err) {
    console.warn('[Notification log skipped]', err.message);
  }

  return { channel, status };
}
