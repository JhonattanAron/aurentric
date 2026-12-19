import type { D1Database } from '@cloudflare/workers-types'

const HOUR = 60 * 60 * 1000
const DAY = 24 * HOUR

async function digest(secret: string, value: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value))
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export async function allowContactSubmission(
  db: D1Database,
  secret: string,
  ip: string,
  email: string,
  now = Date.now(),
) {
  const [ipHash, emailHash] = await Promise.all([
    digest(secret, `ip:${ip}`),
    digest(secret, `email:${email.trim().toLowerCase()}`),
  ])
  const rules = [
    { key: 'global:hour', window: HOUR, limit: 10 },
    { key: 'global:day', window: DAY, limit: 30 },
    { key: `ip:${ipHash}:hour`, window: HOUR, limit: 5 },
    { key: `email:${emailHash}:day`, window: DAY, limit: 2 },
  ]

  const statements = [
    db.prepare('DELETE FROM contact_rate_limits WHERE expires_at <= ?').bind(now),
    ...rules.map(({ key, window, limit }) => {
      const windowStart = Math.floor(now / window) * window
      return db.prepare(`
        INSERT INTO contact_rate_limits (scope_key, window_start, hits, expires_at)
        VALUES (?, ?, 1, ?)
        ON CONFLICT (scope_key, window_start) DO UPDATE SET hits = hits + 1
        WHERE contact_rate_limits.hits < ?
        RETURNING hits
      `).bind(key, windowStart, windowStart + window * 2, limit)
    }),
  ]

  const results = await db.batch(statements)
  return results.slice(1).every((result) => result.meta.changes === 1)
}
