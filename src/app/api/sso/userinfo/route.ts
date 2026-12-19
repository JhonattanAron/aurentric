import { createAccountsAuthorizationServer } from '@/lib/accounts/oidc-server'
import { handleVanillaError, requestFromVanilla, responseToVanilla } from '@jmondi/oauth2-server/vanilla'
import { getCloudflareContext } from '@opennextjs/cloudflare'

export async function GET(request: Request) {
  return userInfo(request)
}

export async function POST(request: Request) {
  return userInfo(request)
}

async function userInfo(request: Request) {
  try {
    const { env } = await getCloudflareContext({ async: true })
    const server = createAccountsAuthorizationServer(env)
    return responseToVanilla(await server.userInfo(await requestFromVanilla(request)))
  } catch (error) {
    return responseToVanilla(handleVanillaError(error))
  }
}
