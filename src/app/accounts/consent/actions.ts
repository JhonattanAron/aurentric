'use server'

import { auth } from '@/auth'
import { completeAuthorization, type AccountProfile, type PendingAuthorization } from '@/lib/accounts/complete-authorization'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { redirect } from 'next/navigation'

async function getPending(requestId: string, userId: string) {
  const { env } = await getCloudflareContext({ async: true })
  const pending = await env.DB.prepare(`
    SELECT id, client_id, user_id, redirect_uri, state, nonce, scopes_json,
      params_json, expires_at, completed_at
    FROM authorization_requests
    WHERE id = ? AND expires_at > datetime('now') AND completed_at IS NULL
  `).bind(requestId).first<PendingAuthorization>()
  if (!pending || (pending.user_id && pending.user_id !== userId)) return null

  const user = await env.DB.prepare(`
    SELECT id, name, email, emailVerified, image, lastLoginAt
    FROM users WHERE id = ? AND status = 'active'
  `).bind(userId).first<AccountProfile>()
  if (!user) return null
  return { env, pending, user }
}

export async function approveAuthorization(formData: FormData) {
  const session = await auth()
  if (!session?.user?.id) redirect('/accounts/login')
  const requestId = String(formData.get('requestId') || '')
  const record = await getPending(requestId, session.user.id)
  if (!record) redirect('/accounts/consent?error=expired')

  let location: string
  try {
    const scopes = JSON.parse(record.pending.scopes_json) as string[]
    location = await completeAuthorization(
      record.env.DB,
      record.env,
      record.pending,
      record.user,
      { saveGrant: true, scopes },
    )
  } catch {
    redirect('/accounts/consent?error=unable-to-complete')
  }
  redirect(location)
}

export async function denyAuthorization(formData: FormData) {
  const session = await auth()
  if (!session?.user?.id) redirect('/accounts/login')
  const requestId = String(formData.get('requestId') || '')
  const record = await getPending(requestId, session.user.id)
  if (!record) redirect('/accounts/consent?error=expired')

  const results = await record.env.DB.batch([
    record.env.DB.prepare(`
      UPDATE authorization_requests SET user_id = ?, completed_at = datetime('now')
      WHERE id = ? AND completed_at IS NULL AND expires_at > datetime('now')
        AND (user_id IS NULL OR user_id = ?)
    `).bind(session.user.id, requestId, session.user.id),
    record.env.DB.prepare(`
      INSERT INTO audit_logs (id, actor_user_id, event_type, target_type, target_id, metadata_json)
      VALUES (?, ?, 'authorization.denied', 'application', ?, ?)
    `).bind(crypto.randomUUID(), session.user.id, record.pending.client_id, JSON.stringify({ scopes: JSON.parse(record.pending.scopes_json) })),
  ])
  if (results[0]?.meta.changes !== 1) redirect('/accounts/consent?error=expired')

  const callback = new URL(record.pending.redirect_uri)
  callback.searchParams.set('error', 'access_denied')
  callback.searchParams.set('state', record.pending.state)
  redirect(callback.toString())
}
