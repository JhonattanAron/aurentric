import { createAccountsAuthorizationServer } from '@/lib/accounts/oidc-server'
import { responseToVanilla } from '@jmondi/oauth2-server/vanilla'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { env } = await getCloudflareContext({ async: true })
    const response = responseToVanilla(createAccountsAuthorizationServer(env).openidConfiguration())
    response.headers.set('Cache-Control', 'public, max-age=3600')
    return response
  } catch {
    return NextResponse.json({ error: 'Aurentric Accounts aún no está configurado.' }, { status: 503 })
  }
}
