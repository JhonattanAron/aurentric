import {
  AuthorizationServer,
  DateInterval,
  JwtService,
  OAuthException,
  type OAuthAuthCodeRepository,
  type OAuthClientRepository,
  type OAuthScope,
  type OAuthScopeRepository,
  type OAuthTokenRepository,
  type OAuthUserRepository,
  type JwtInterface,
} from '@jmondi/oauth2-server'

type AccountsEnv = Pick<CloudflareEnv, 'DB' | 'SSO_ISSUER' | 'SSO_PRIVATE_KEY' | 'SSO_KEY_ID'>
type AppRow = {
  id: string
  client_id: string
  name: string
  client_type: 'public' | 'confidential'
  scopes_json: string
  status: 'active' | 'disabled'
}
type UserRow = {
  id: string
  name: string | null
  email: string | null
  emailVerified: string | null
  image: string | null
}
type TokenRow = {
  token_hash: string
  user_id: string
  client_id: string
  scopes_json: string
  access_token_expires_at: string
  revoked_at: string | null
  originating_auth_code_hash: string | null
}

function randomToken(byteLength: number) {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength))
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
}

async function hash(value: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function equalDigest(left: string, right: string) {
  if (left.length !== right.length) return false
  let mismatch = 0
  for (let i = 0; i < left.length; i += 1) mismatch |= left.charCodeAt(i) ^ right.charCodeAt(i)
  return mismatch === 0
}

function scopesFromJson(value: string): OAuthScope[] {
  const scopes: unknown = JSON.parse(value)
  if (!Array.isArray(scopes) || scopes.some((scope) => typeof scope !== 'string')) return []
  return scopes.map((name) => ({ name }))
}

export function createAccountsAuthorizationServer(env: AccountsEnv) {
  if (!env.SSO_ISSUER || !env.SSO_PRIVATE_KEY || !env.SSO_KEY_ID) {
    throw new Error('Aurentric Accounts OIDC signing configuration is incomplete.')
  }

  const issuerUrl = new URL(env.SSO_ISSUER)
  if (issuerUrl.protocol !== 'https:' || issuerUrl.pathname !== '/' || issuerUrl.search || issuerUrl.hash) {
    throw new Error('SSO_ISSUER must be an HTTPS origin without a path, query, or fragment.')
  }
  const issuer = issuerUrl.origin

  const clientRepository: OAuthClientRepository = {
    async getByIdentifier(clientId) {
      const app = await env.DB.prepare(`
        SELECT id, client_id, name, client_type, scopes_json, status
        FROM applications WHERE client_id = ? AND status = 'active'
      `).bind(clientId).first<AppRow>()
      if (!app) throw OAuthException.invalidClient()

      const redirectResult = await env.DB.prepare(
        'SELECT redirect_uri FROM application_redirect_uris WHERE application_id = ? ORDER BY redirect_uri',
      ).bind(app.id).all<{ redirect_uri: string }>()
      const scopes = scopesFromJson(app.scopes_json)
      return {
        id: app.client_id,
        name: app.name,
        secret: app.client_type === 'confidential' ? 'confidential-client' : null,
        redirectUris: redirectResult.results.map(({ redirect_uri }) => redirect_uri),
        allowedGrants: ['authorization_code'],
        scopes,
        clientType: app.client_type,
      }
    },

    async isClientValid(grantType, client, clientSecret) {
      if (grantType !== 'authorization_code' || !client.allowedGrants.includes(grantType)) return false
      if (!client.secret) return !clientSecret
      if (!clientSecret) return false

      const app = await env.DB.prepare('SELECT id FROM applications WHERE client_id = ? AND status = \'active\'')
        .bind(client.id).first<{ id: string }>()
      if (!app) return false

      const secrets = await env.DB.prepare(`
        SELECT secret_hash FROM application_secrets
        WHERE application_id = ? AND revoked_at IS NULL
          AND (expires_at IS NULL OR expires_at > datetime('now'))
      `).bind(app.id).all<{ secret_hash: string }>()
      const suppliedHash = await hash(clientSecret)
      return secrets.results.some(({ secret_hash }) => equalDigest(secret_hash, suppliedHash))
    },
  }

  const userRepository: OAuthUserRepository = {
    async getUserByCredentials(identifier) {
      const user = await env.DB.prepare(`
        SELECT id, name, email, emailVerified, image FROM users
        WHERE id = ? AND status = 'active'
      `).bind(String(identifier)).first<UserRow>()
      return user ? {
        id: user.id,
        name: user.name,
        email: user.email,
        emailVerified: user.emailVerified,
        image: user.image,
      } : undefined
    },
  }

  const scopeRepository: OAuthScopeRepository = {
    async getAllByIdentifiers(scopeNames) {
      return [...new Set(scopeNames)].map((name) => ({ name }))
    },
    async finalize(scopes, _grantType, client) {
      const allowed = new Set(client.scopes.map(({ name }) => name))
      const requested = scopes.map(({ name }) => name)
      if (!requested.includes('openid') || requested.some((name) => !allowed.has(name))) {
        throw OAuthException.invalidScope(requested.find((name) => !allowed.has(name)) || 'openid')
      }
      return scopes
    },
  }

  const authCodeRepository: OAuthAuthCodeRepository = {
    async issueAuthCode(client, user, scopes) {
      return {
        code: randomToken(32),
        client,
        user,
        scopes,
        expiresAt: new Date(Date.now() + 60_000),
      }
    },

    async persist(authCode) {
      if (!authCode.user?.id || !authCode.redirectUri || !authCode.codeChallenge || authCode.codeChallengeMethod !== 'S256') {
        throw OAuthException.invalidGrant('Authorization code is missing a required binding.')
      }
      await env.DB.prepare(`
        INSERT INTO authorization_codes (
          code_hash, user_id, client_id, redirect_uri, code_challenge,
          code_challenge_method, nonce, scopes_json, expires_at
        ) VALUES (?, ?, ?, ?, ?, 'S256', ?, ?, ?)
      `).bind(
        await hash(authCode.code),
        String(authCode.user.id),
        authCode.client.id,
        authCode.redirectUri,
        authCode.codeChallenge,
        authCode.nonce ?? '',
        JSON.stringify(authCode.scopes.map(({ name }) => name)),
        authCode.expiresAt.toISOString(),
      ).run()
    },

    async getByIdentifier(code) {
      const row = await env.DB.prepare(`
        SELECT code_hash, user_id, client_id, redirect_uri, code_challenge,
          code_challenge_method, nonce, scopes_json, expires_at, consumed_at
        FROM authorization_codes WHERE code_hash = ?
      `).bind(await hash(code)).first<{
        code_hash: string
        user_id: string
        client_id: string
        redirect_uri: string
        code_challenge: string
        code_challenge_method: 'S256'
        nonce: string
        scopes_json: string
        expires_at: string
        consumed_at: string | null
      }>()
      if (!row) throw OAuthException.invalidGrant('Authorization code is invalid or expired.')

      const [client, user] = await Promise.all([
        clientRepository.getByIdentifier(row.client_id),
        userRepository.getUserByCredentials(row.user_id),
      ])
      if (!user) throw OAuthException.invalidGrant('The user is no longer active.')
      return {
        code,
        client,
        user,
        scopes: scopesFromJson(row.scopes_json),
        redirectUri: row.redirect_uri,
        codeChallenge: row.code_challenge,
        codeChallengeMethod: row.code_challenge_method,
        nonce: row.nonce || undefined,
        expiresAt: new Date(row.expires_at),
      }
    },

    async isRevoked(code) {
      const result = await env.DB.prepare(`
        UPDATE authorization_codes SET consumed_at = datetime('now')
        WHERE code_hash = ? AND consumed_at IS NULL AND expires_at > datetime('now')
      `).bind(await hash(code)).run()
      return result.meta.changes !== 1
    },

    async revoke(code) {
      await env.DB.prepare(`
        UPDATE authorization_codes SET consumed_at = COALESCE(consumed_at, datetime('now'))
        WHERE code_hash = ?
      `).bind(await hash(code)).run()
    },
  }

  const tokenRepository: OAuthTokenRepository = {
    async issueToken(client, scopes, user) {
      if (!user) throw OAuthException.invalidGrant('An authenticated user is required.')
      return {
        accessToken: randomToken(32),
        accessTokenExpiresAt: new Date(Date.now() + 15 * 60_000),
        client,
        user,
        scopes,
      }
    },

    async issueRefreshToken(accessToken) {
      // The first Accounts release intentionally issues short-lived access tokens only.
      return accessToken
    },

    async persist(token) {
      if (!token.user?.id) throw OAuthException.invalidGrant('An authenticated user is required.')
      await env.DB.prepare(`
        INSERT INTO oauth_tokens (
          token_hash, user_id, client_id, scopes_json, access_token_expires_at,
          originating_auth_code_hash
        ) VALUES (?, ?, ?, ?, ?, ?)
      `).bind(
        await hash(token.accessToken),
        String(token.user.id),
        token.client.id,
        JSON.stringify(token.scopes.map(({ name }) => name)),
        token.accessTokenExpiresAt.toISOString(),
        token.originatingAuthCodeId ? await hash(token.originatingAuthCodeId) : null,
      ).run()
    },

    async revoke(token) {
      await env.DB.prepare("UPDATE oauth_tokens SET revoked_at = datetime('now') WHERE token_hash = ?")
        .bind(await hash(token.accessToken)).run()
    },

    async revokeDescendantsOf(authCodeId) {
      await env.DB.prepare(`
        UPDATE oauth_tokens SET revoked_at = datetime('now')
        WHERE originating_auth_code_hash = ? AND revoked_at IS NULL
      `).bind(await hash(authCodeId)).run()
    },

    async isRefreshTokenRevoked() {
      return true
    },

    async getByRefreshToken() {
      throw OAuthException.invalidGrant('Refresh tokens are disabled.')
    },

    async getByAccessToken(accessTokenId) {
      const token = await env.DB.prepare(`
        SELECT token_hash, user_id, client_id, scopes_json,
          access_token_expires_at, revoked_at, originating_auth_code_hash
        FROM oauth_tokens WHERE token_hash = ?
      `).bind(await hash(accessTokenId)).first<TokenRow>()
      if (!token) throw OAuthException.invalidToken('Access token is not active.')

      const [client, user] = await Promise.all([
        clientRepository.getByIdentifier(token.client_id),
        userRepository.getUserByCredentials(token.user_id),
      ])
      if (!user) throw OAuthException.invalidToken('The user is no longer active.')
      return {
        accessToken: accessTokenId,
        accessTokenExpiresAt: new Date(token.access_token_expires_at),
        refreshToken: null,
        client,
        user,
        scopes: scopesFromJson(token.scopes_json),
      }
    },

    async isAccessTokenRevoked(token) {
      const row = await env.DB.prepare('SELECT revoked_at FROM oauth_tokens WHERE token_hash = ?')
        .bind(await hash(token.accessToken)).first<{ revoked_at: string | null }>()
      return !row || row.revoked_at !== null
    },
  }

  const jwt = new JwtService({ key: env.SSO_PRIVATE_KEY, kid: env.SSO_KEY_ID })
  const jwtWithClientAudience: JwtInterface = {
    verify: (...args) => jwt.verify(...args),
    decode: (...args) => jwt.decode(...args),
    sign: (...args) => jwt.sign(...args),
    getKeySet: () => jwt.getKeySet(),
    extraTokenFields: ({ client }) => ({ aud: client.id }),
  }

  const server = new AuthorizationServer(
    clientRepository,
    tokenRepository,
    scopeRepository,
    jwtWithClientAudience,
    {
      issuer,
      requiresPKCE: true,
      requiresS256: true,
      useOpaqueAuthorizationCodes: true,
      oidc: {
        authorizationEndpoint: `${issuer}/api/sso/authorize`,
        tokenEndpoint: `${issuer}/api/sso/token`,
        userinfoEndpoint: `${issuer}/api/sso/userinfo`,
        jwksUri: `${issuer}/api/sso/jwks`,
        getUserClaims: async (subject) => {
          const user = await env.DB.prepare(`
            SELECT id, name, email, emailVerified, image FROM users
            WHERE id = ? AND status = 'active'
          `).bind(subject).first<UserRow>()
          if (!user) throw OAuthException.invalidToken('The user is no longer active.')
          return {
            sub: user.id,
            name: user.name ?? undefined,
            email: user.email ?? undefined,
            email_verified: Boolean(user.emailVerified),
            picture: user.image ?? undefined,
          }
        },
      },
    },
  )

  // Only Authorization Code + PKCE is enabled in the first release.
  delete server.enabledGrantTypes.client_credentials
  delete server.enabledGrantTypes.refresh_token
  server.enableGrantType({
    grant: 'authorization_code',
    authCodeRepository,
    userRepository,
    authCodeTTL: new DateInterval('60s'),
  })

  return server
}
