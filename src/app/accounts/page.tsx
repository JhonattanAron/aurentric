import { auth, signOut } from '@/auth'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export default async function AccountsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/accounts/login')

  const { env } = await getCloudflareContext({ async: true })
  const authorizations = await env.DB.prepare(`
    SELECT applications.id, applications.name, applications.logo_url,
      application_authorizations.scopes_json, application_authorizations.created_at
    FROM application_authorizations
    JOIN applications ON applications.id = application_authorizations.application_id
    WHERE application_authorizations.user_id = ?
      AND application_authorizations.revoked_at IS NULL
      AND applications.status = 'active'
    ORDER BY application_authorizations.created_at DESC
  `).bind(session.user.id).all<{
    id: string
    name: string
    logo_url: string | null
    scopes_json: string
    created_at: string
  }>()

  async function logout() {
    'use server'
    await signOut({ redirectTo: '/accounts/login' })
  }

  async function revokeAuthorization(formData: FormData) {
    'use server'
    const currentSession = await auth()
    if (!currentSession?.user?.id) redirect('/accounts/login')
    const applicationId = String(formData.get('applicationId') || '')
    const { env: currentEnv } = await getCloudflareContext({ async: true })
    const result = await currentEnv.DB.prepare(`
      UPDATE application_authorizations SET revoked_at = datetime('now')
      WHERE user_id = ? AND application_id = ? AND revoked_at IS NULL
    `).bind(currentSession.user.id, applicationId).run()
    if (result.meta.changes === 1) {
      await currentEnv.DB.batch([
        currentEnv.DB.prepare(`
          UPDATE oauth_tokens SET revoked_at = datetime('now')
          WHERE user_id = ? AND client_id = (SELECT client_id FROM applications WHERE id = ?)
            AND revoked_at IS NULL
        `).bind(currentSession.user.id, applicationId),
        currentEnv.DB.prepare(`
          INSERT INTO audit_logs (id, actor_user_id, event_type, target_type, target_id, metadata_json)
          SELECT ?, ?, 'authorization.revoked', 'application', id, '{}'
          FROM applications WHERE id = ?
        `).bind(crypto.randomUUID(), currentSession.user.id, applicationId),
      ])
    }
    revalidatePath('/accounts')
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] px-4 py-16">
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071e3]">Aurentric Accounts</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1d1d1f]">Tu cuenta</h1>
          </div>
          <form action={logout}>
            <button className="rounded-full border border-[#d2d2d7] bg-white px-4 py-2 text-sm font-medium text-[#1d1d1f] hover:bg-[#fafafa]">Cerrar sesión</button>
          </form>
        </header>

        <section className="rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-[#1d1d1f]">Perfil</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div><p className="text-xs text-[#86868b]">Nombre</p><p className="mt-1 text-sm font-medium text-[#1d1d1f]">{session.user.name || '—'}</p></div>
            <div><p className="text-xs text-[#86868b]">Correo</p><p className="mt-1 text-sm font-medium text-[#1d1d1f]">{session.user.email || '—'}</p></div>
            <div className="sm:col-span-2"><p className="text-xs text-[#86868b]">Aurentric ID</p><p className="mt-1 break-all font-mono text-xs text-[#1d1d1f]">{session.user.id}</p></div>
          </div>
        </section>

        <section className="rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-[#1d1d1f]">Aplicaciones conectadas</h2>
          {authorizations.results.length === 0 ? (
            <p className="mt-3 text-sm text-[#6e6e73]">Aún no has autorizado aplicaciones de Aurentric.</p>
          ) : (
            <ul className="mt-4 divide-y divide-black/[0.06]">
              {authorizations.results.map((application) => (
                <li key={application.id} className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    {application.logo_url && <img src={application.logo_url} alt="" className="h-9 w-9 rounded-xl object-cover" />}
                    <div><p className="text-sm font-semibold text-[#1d1d1f]">{application.name}</p><p className="text-xs text-[#86868b]">Conectada el {application.created_at}</p></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-right text-xs text-[#6e6e73]">{JSON.parse(application.scopes_json).join(', ')}</span>
                    <form action={revokeAuthorization}>
                      <input type="hidden" name="applicationId" value={application.id} />
                      <button className="rounded-full border border-[#d2d2d7] px-3 py-1.5 text-xs font-medium text-[#1d1d1f] hover:bg-[#fafafa]">Revocar</button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="text-xs leading-5 text-[#86868b]">Cerrar esta sesión central no cierra automáticamente las sesiones locales que ya existan en otras aplicaciones.</p>
      </div>
    </main>
  )
}
