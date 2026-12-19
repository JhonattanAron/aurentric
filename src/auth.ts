import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import { D1Adapter } from '@auth/d1-adapter'
import { getCloudflareContext } from '@opennextjs/cloudflare'

export const { handlers, auth, signIn, signOut } = NextAuth(async () => {
  const { env } = await getCloudflareContext({ async: true })
  const d1Adapter = D1Adapter(env.DB)

  return {
    adapter: {
      ...d1Adapter,
      // Google access and refresh tokens are not needed by Aurentric Accounts.
      async linkAccount(account) {
        await d1Adapter.linkAccount?.({
          ...account,
          access_token: undefined,
          refresh_token: undefined,
          id_token: undefined,
          expires_at: undefined,
          token_type: undefined,
          scope: undefined,
          oauth_token: undefined,
          oauth_token_secret: undefined,
        })
      },
    },
    providers: [
      Google({
        clientId: env.AUTH_GOOGLE_ID,
        clientSecret: env.AUTH_GOOGLE_SECRET,
      }),
    ],
    secret: env.AUTH_SECRET,
    session: { strategy: 'database' },
    trustHost: true,
    callbacks: {
      session({ session, user }) {
        session.user.id = user.id
        return session
      },
    },
    events: {
      async signIn({ user }) {
        if (!user.id) return
        await env.DB.batch([
          env.DB.prepare(
          "UPDATE users SET lastLoginAt = datetime('now'), updatedAt = datetime('now') WHERE id = ?",
          ).bind(user.id),
          env.DB.prepare(`
            INSERT INTO audit_logs (id, actor_user_id, event_type, target_type, target_id, metadata_json)
            VALUES (?, ?, 'account.login', 'user', ?, '{}')
          `).bind(crypto.randomUUID(), user.id, user.id),
        ])
      },
    },
  }
})
