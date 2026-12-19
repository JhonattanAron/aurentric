import { createAccountsAuthorizationServer } from '@/lib/accounts/oidc-server'
import { requestFromVanilla } from '@jmondi/oauth2-server/vanilla'
import type { OAuthUser } from '@jmondi/oauth2-server'
import type { D1Database } from '@cloudflare/workers-types'

export type PendingAuthorization = {
  id: string
  client_id: string
  user_id: string | null
  redirect_uri: string
  state: string
  nonce: string
  scopes_json: string
  params_json: string
  expires_at: string
  completed_at: string | null
}

export type AccountProfile = OAuthUser & {
  id: string
  name: string | null
  email: string | null
  emailVerified: string | null
  image: string | null
  lastLoginAt: string | null
}

export async function completeAuthorization(
  db: D1Database,
  env: CloudflareEnv,
  pending: PendingAuthorization,
  user: AccountProfile,
  options: { saveGrant?: boolean; scopes?: string[] } = {},
) {
  if (pending.completed_at || Date.parse(pending.expires_at) <= Date.now()) {
    throw new Error('La solicitud de autorización expiró o ya fue procesada.')
  }
  if (pending.user_id && pending.user_id !== user.id) {
    throw new Error('La solicitud pertenece a otra cuenta.')
  }

  const statements = [db.prepare(`
    UPDATE authorization_requests SET user_id = ?, completed_at = datetime('now')
    WHERE id = ? AND completed_at IS NULL AND expires_at > datetime('now')
      AND (user_id IS NULL OR user_id = ?)
  `).bind(user.id, pending.id, user.id)]

  statements.push(db.prepare(`
    INSERT INTO audit_logs (id, actor_user_id, event_type, target_type, target_id, metadata_json)
    VALUES (?, ?, 'authorization.approved', 'application', ?, ?)
  `).bind(crypto.randomUUID(), user.id, pending.client_id, JSON.stringify({
    scopes: options.scopes ?? JSON.parse(pending.scopes_json),
  })))

  if (options.saveGrant) {
    statements.push(db.prepare(`
      INSERT INTO application_authorizations (user_id, application_id, scopes_json)
      SELECT ?, id, ? FROM applications WHERE client_id = ? AND status = 'active'
      ON CONFLICT (user_id, application_id) DO UPDATE SET
        scopes_json = excluded.scopes_json, created_at = datetime('now'), revoked_at = NULL
    `).bind(user.id, JSON.stringify(options.scopes ?? []), pending.client_id))
  }

  const claimed = await db.batch(statements)
  if (claimed[0]?.meta.changes !== 1) throw new Error('La solicitud ya fue procesada o expiró.')

  const params = JSON.parse(pending.params_json) as Record<string, string>
  const authorizeUrl = new URL('/api/sso/authorize', env.SSO_ISSUER)
  for (const [key, value] of Object.entries(params)) authorizeUrl.searchParams.set(key, value)

  const server = createAccountsAuthorizationServer(env)
  const oauthRequest = await requestFromVanilla(new Request(authorizeUrl))
  const authorizationRequest = await server.validateAuthorizationRequest(oauthRequest)
  authorizationRequest.user = user
  authorizationRequest.isAuthorizationApproved = true

  if (authorizationRequest.maxAge !== undefined) {
    const authenticatedAt = user.lastLoginAt ? Date.parse(user.lastLoginAt) : NaN
    if (!Number.isFinite(authenticatedAt)) throw new Error('No se pudo validar cuándo inició sesión el usuario.')
    authorizationRequest.authTime = Math.floor(authenticatedAt / 1000)
  }

  const response = await server.completeAuthorizationRequest(authorizationRequest)
  const location = response.headers.location
  if (response.status !== 302 || typeof location !== 'string') {
    throw new Error('No se pudo completar la autorización.')
  }

  await db.prepare("UPDATE applications SET last_used_at = datetime('now') WHERE client_id = ? AND status = 'active'")
    .bind(pending.client_id).run()

  return location
}
