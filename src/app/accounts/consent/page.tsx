import { auth } from '@/auth'
import type { PendingAuthorization } from '@/lib/accounts/complete-authorization'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { approveAuthorization, denyAuthorization } from './actions'

type ConsentPageProps = {
  searchParams: Promise<{ requestId?: string; error?: string }>
}

const scopeDescriptions: Record<string, string> = {
  openid: 'Identificar tu cuenta Aurentric',
  profile: 'Ver tu nombre e imagen de perfil',
  email: 'Ver tu correo electrónico y su estado de verificación',
}

export default async function ConsentPage({ searchParams }: ConsentPageProps) {
  const params = await searchParams
  const session = await auth()
  const returnTo = `/accounts/consent?requestId=${encodeURIComponent(params.requestId || '')}`
  if (!session?.user?.id) redirect(`/accounts/login?returnTo=${encodeURIComponent(returnTo)}`)
  if (!params.requestId) return <ConsentMessage message="La solicitud de autorización no es válida." />

  const { env } = await getCloudflareContext({ async: true })
  const request = await env.DB.prepare(`
    SELECT r.id, r.client_id, r.user_id, r.redirect_uri, r.state, r.nonce,
      r.scopes_json, r.params_json, r.expires_at, r.completed_at,
      a.name AS application_name, a.logo_url
    FROM authorization_requests r
    JOIN applications a ON a.client_id = r.client_id
    WHERE r.id = ? AND r.expires_at > datetime('now')
      AND r.completed_at IS NULL AND a.status = 'active'
  `).bind(params.requestId).first<PendingAuthorization & { application_name: string; logo_url: string | null }>()

  if (!request || (request.user_id && request.user_id !== session.user.id)) {
    return <ConsentMessage message="La solicitud expiró o ya fue procesada. Regresa a la aplicación e inténtalo de nuevo." />
  }

  const user = await env.DB.prepare('SELECT status FROM users WHERE id = ?')
    .bind(session.user.id).first<{ status: string }>()
  if (user?.status !== 'active') return <ConsentMessage message="La cuenta no está activa." />

  let scopes: string[]
  try {
    scopes = JSON.parse(request.scopes_json) as string[]
  } catch {
    return <ConsentMessage message="No pudimos leer los permisos solicitados." />
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5f7] px-4 py-14">
      <section className="w-full max-w-lg rounded-3xl border border-black/[0.08] bg-white p-7 shadow-sm sm:p-9">
        <div className="flex items-center gap-3">
          {request.logo_url && <img src={request.logo_url} alt="" className="h-12 w-12 rounded-2xl object-cover" />}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0071e3]">Aurentric Accounts</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#1d1d1f]">Continuar con Aurentric</h1>
          </div>
        </div>

        <p className="mt-6 text-sm leading-6 text-[#6e6e73]">
          <strong className="text-[#1d1d1f]">{request.application_name}</strong> solicita acceso a tu cuenta.
        </p>
        <div className="mt-5 rounded-2xl bg-[#f5f5f7] p-4">
          <p className="text-xs font-semibold text-[#1d1d1f]">Se compartirá</p>
          <ul className="mt-3 space-y-2">
            {scopes.map((scope) => <li key={scope} className="flex gap-2 text-sm text-[#6e6e73]"><span className="text-emerald-600">✓</span>{scopeDescriptions[scope] || scope}</li>)}
          </ul>
        </div>
        {params.error && <p role="alert" className="mt-4 text-sm text-red-600">La solicitud anterior expiró o no se pudo completar. Inicia el proceso otra vez desde la aplicación.</p>}
        <div className="mt-6 flex flex-col gap-3">
          <form action={approveAuthorization}>
            <input type="hidden" name="requestId" value={request.id} />
            <button className="w-full rounded-full bg-[#1d1d1f] px-5 py-3 text-sm font-semibold text-white hover:bg-black">Autorizar y continuar</button>
          </form>
          <form action={denyAuthorization}>
            <input type="hidden" name="requestId" value={request.id} />
            <button className="w-full rounded-full border border-[#d2d2d7] bg-white px-5 py-3 text-sm font-semibold text-[#1d1d1f] hover:bg-[#f5f5f7]">Cancelar</button>
          </form>
        </div>
        <p className="mt-6 text-center text-xs leading-5 text-[#86868b]">Sesión iniciada como {session.user.email || session.user.name || 'usuario Aurentric'}.</p>
        <Link href="/accounts" className="mt-4 block text-center text-xs text-[#6e6e73] underline underline-offset-2">Administrar aplicaciones conectadas</Link>
      </section>
    </main>
  )
}

function ConsentMessage({ message }: { message: string }) {
  return <main className="flex min-h-screen items-center justify-center bg-[#f5f5f7] px-4"><section className="max-w-md rounded-3xl border border-black/[0.08] bg-white p-8 text-center"><h1 className="text-xl font-semibold text-[#1d1d1f]">Aurentric Accounts</h1><p className="mt-3 text-sm leading-6 text-[#6e6e73]">{message}</p><Link href="/accounts" className="mt-6 inline-block text-sm font-medium text-[#0071e3]">Ir a mi cuenta</Link></section></main>
}
