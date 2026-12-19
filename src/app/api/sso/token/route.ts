import { createAccountsAuthorizationServer } from '@/lib/accounts/oidc-server'
import { handleVanillaError, requestFromVanilla, responseToVanilla } from '@jmondi/oauth2-server/vanilla'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type')?.split(';')[0].trim()
  if (contentType !== 'application/x-www-form-urlencoded') {
    return NextResponse.json({ error: 'Token requests must use application/x-www-form-urlencoded.' }, { status: 400 })
  }

  try {
    const { env } = await getCloudflareContext({ async: true })
    const server = createAccountsAuthorizationServer(env)
    const oauthResponse = await server.respondToAccessTokenRequest(await requestFromVanilla(request))
    const response = responseToVanilla(oauthResponse)
    response.headers.set('Cache-Control', 'no-store')
    response.headers.set('Pragma', 'no-cache')
    return response
  } catch (error) {
    const response = responseToVanilla(handleVanillaError(error))
    response.headers.set('Cache-Control', 'no-store')
    response.headers.set('Pragma', 'no-cache')
    return response
  }
}
