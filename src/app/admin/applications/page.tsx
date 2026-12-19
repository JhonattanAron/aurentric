import { auth } from '@/auth'
import { ApplicationForm } from './ApplicationForm'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { redirect } from 'next/navigation'

export default async function AdminApplicationsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/accounts/login?returnTo=%2Fadmin%2Fapplications')

  const { env } = await getCloudflareContext({ async: true })
  const adminIds = new Set(env.AURENTRIC_ADMIN_IDS.split(',').map((id) => id.trim()).filter(Boolean))
  const account = await env.DB.prepare('SELECT status FROM users WHERE id = ?')
    .bind(session.user.id).first<{ status: string }>()
  if (!adminIds.has(session.user.id) || account?.status !== 'active') {
    return <main className="mx-auto max-w-xl px-4 py-24 text-center"><h1 className="text-2xl font-bold">Acceso restringido</h1><p className="mt-3 text-sm text-[#6e6e73]">Esta consola está disponible solo para administradores de Aurentric.</p></main>
  }

  const applications = await env.DB.prepare(`
    SELECT a.id, a.name, a.client_id, a.client_type, a.status, a.created_at,
      GROUP_CONCAT(r.redirect_uri, char(10)) AS redirect_uris
    FROM applications a
    LEFT JOIN application_redirect_uris r ON r.application_id = a.id
    GROUP BY a.id
    ORDER BY a.created_at DESC
  `).all<{
    id: string
    name: string
    client_id: string
    client_type: string
    status: string
    created_at: string
    redirect_uris: string | null
  }>()

  return (
    <main className="min-h-screen bg-[#f5f5f7] px-4 py-14">
      <div className="mx-auto max-w-5xl space-y-8">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071e3]">Aurentric Developer Console</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1d1d1f]">Aplicaciones</h1>
          <p className="mt-2 text-sm text-[#6e6e73]">Registra únicamente aplicaciones pertenecientes al ecosistema Aurentric.</p>
        </header>

        <section className="rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8">
          <h2 className="mb-5 text-lg font-semibold text-[#1d1d1f]">Registrar aplicación</h2>
          <ApplicationForm />
        </section>

        <section className="rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-[#1d1d1f]">Aplicaciones registradas</h2>
          {applications.results.length === 0 ? <p className="mt-3 text-sm text-[#6e6e73]">Todavía no hay aplicaciones registradas.</p> : (
            <ul className="mt-4 divide-y divide-black/[0.06]">
              {applications.results.map((application) => (
                <li key={application.id} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h3 className="font-semibold text-[#1d1d1f]">{application.name}</h3><code className="text-xs text-[#6e6e73]">{application.client_id}</code></div>
                    <div className="flex gap-2 text-xs"><span className="rounded-full bg-[#f5f5f7] px-3 py-1">{application.client_type}</span><span className="rounded-full bg-[#f5f5f7] px-3 py-1">{application.status}</span></div>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap break-all text-xs text-[#86868b]">{application.redirect_uris || 'Sin URLs de retorno'}</pre>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
