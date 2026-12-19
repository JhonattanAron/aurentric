import { auth } from '@/auth'
import { completeAuthorization } from '@/lib/accounts/complete-authorization'
import { createAccountsAuthorizationServer } from '@/lib/accounts/oidc-server'
import { requestFromVanilla, responseToVanilla, handleVanillaError } from '@jmondi/oauth2-server/vanilla'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { NextResponse } from 'next/server'

const allowedParameters = new Set([
  'client_id', 'redirect_uri', 'response_type', 'scope', 'state', 'nonce',
  'code_challenge', 'code_challenge_method', 'max_age', 'prompt', 'login_hint',
])

export async function GET(request: Request) {
  const url = new URL(request.url)
  if ([...url.searchParams.keys()].some((key) => !allowedParameters.has(key))) {
    return NextResponse.json({ error: 'Solicitud de autorización no válida.' }, { status: 400 })
  }
  for (const name of ['client_id', 'redirect_uri', 'response_type', 'scope', 'state', 'nonce', 'code_challenge', 'code_challenge_method']) {
    if (url.searchParams.getAll(name).length !== 1) {
      return NextResponse.json({ error: `Falta el parámetro ${name} o aparece más de una vez.` }, { status: 400 })
    }
  }
  if ((url.searchParams.get('state') || '').length > 1024 || (url.searchParams.get('nonce') || '').length > 512) {
    return NextResponse.json({ error: 'Los parámetros de seguridad exceden el tamaño permitido.' }, { status: 400 })
  }

  try {
    const { env } = await getCloudflareContext({ async: true })
    const server = createAccountsAuthorizationServer(env)
    const authorizationRequest = await server.validateAuthorizationRequest(await requestFromVanilla(request))
    if (!authorizationRequest.nonce || !authorizationRequest.state) {
      return NextResponse.json({ error: 'OIDC requiere state y nonce.' }, { status: 400 })
    }

    const session = await auth()
    const id = crypto.randomUUID()
    const expiresAt = new Date(Date.now() + 10 * 60_000).toISOString()
    const params = Object.fromEntries(url.searchParams.entries())
    const userId = session?.user?.id ?? null

    await env.DB.prepare(`
      INSERT INTO authorization_requests (
        id, client_id, user_id, redirect_uri, state, nonce, code_challenge,
        code_challenge_method, scopes_json, params_json, expires_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'S256', ?, ?, ?)
    `).bind(
      id,
      authorizationRequest.client.id,
      userId,
      authorizationRequest.redirectUri,
      authorizationRequest.state,
      authorizationRequest.nonce,
      authorizationRequest.codeChallenge,
      JSON.stringify(authorizationRequest.scopes.map(({ name }) => name)),
      JSON.stringify(params),
      expiresAt,
    ).run()

    const consentUrl = new URL('/accounts/consent', env.SSO_ISSUER)
    consentUrl.searchParams.set('requestId', id)
    const loginUrl = new URL('/accounts/login', env.SSO_ISSUER)
    loginUrl.searchParams.set('returnTo', `${consentUrl.pathname}${consentUrl.search}`)

    if (!userId) return NextResponse.redirect(loginUrl)

    const user = await env.DB.prepare(`
      SELECT id, status FROM users WHERE id = ?
    `).bind(userId).first<{ id: string; status: string }>()
    if (user?.status !== 'active') return NextResponse.redirect(loginUrl)

    const application = await env.DB.prepare('SELECT id FROM applications WHERE client_id = ?')
      .bind(authorizationRequest.client.id).first<{ id: string }>()
    const grant = application && await env.DB.prepare(`
      SELECT scopes_json FROM application_authorizations
      WHERE user_id = ? AND application_id = ? AND revoked_at IS NULL
    `).bind(userId, application.id).first<{ scopes_json: string }>()
    const grantedScopes: string[] = grant ? JSON.parse(grant.scopes_json) : []
    const requestedScopes = authorizationRequest.scopes.map(({ name }) => name)

    if (requestedScopes.every((scope) => grantedScopes.includes(scope))) {
      const profile = await env.DB.prepare(`
        SELECT id, name, email, emailVerified, image, lastLoginAt FROM users
        WHERE id = ? AND status = 'active'
      `).bind(userId).first<{
        id: string; name: string | null; email: string | null; emailVerified: string | null;
        image: string | null; lastLoginAt: string | null
      }>()
      if (!profile) return NextResponse.redirect(loginUrl)

      const pending = await env.DB.prepare('SELECT * FROM authorization_requests WHERE id = ?')
        .bind(id).first<{
          id: string; client_id: string; user_id: string | null; redirect_uri: string; state: string; nonce: string;
          scopes_json: string; params_json: string; expires_at: string; completed_at: string | null
        }>()
      if (!pending) return NextResponse.json({ error: 'Solicitud no encontrada.' }, { status: 400 })

      // Mark the authorization request through the same single-use path used by the consent action.
      const location = await completeAuthorization(env.DB, env, pending, profile)
      return NextResponse.redirect(location)
    }

    return NextResponse.redirect(consentUrl)
  } catch (error) {
    if (error instanceof Error && error.message.includes('configuration')) {
      return NextResponse.json({ error: 'Aurentric Accounts aún no está configurado.' }, { status: 503 })
    }
    return responseToVanilla(handleVanillaError(error))
  }
}
