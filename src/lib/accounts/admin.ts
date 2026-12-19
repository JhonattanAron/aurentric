import { auth } from '@/auth'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { NextResponse } from 'next/server'

export async function requireAccountsAdmin(request?: Request) {
  if (request && request.method !== 'GET') {
    const origin = request.headers.get('origin')
    if (!origin || new URL(origin).origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: 'Origen de solicitud no válido.' }, { status: 403 })
    }
  }

  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Autenticación requerida.' }, { status: 401 })
  }

  const { env } = await getCloudflareContext({ async: true })
  const allowedIds = new Set(
    env.AURENTRIC_ADMIN_IDS.split(',').map((id) => id.trim()).filter(Boolean),
  )

  if (!allowedIds.has(session.user.id)) {
    return NextResponse.json({ error: 'Acceso administrativo denegado.' }, { status: 403 })
  }

  const user = await env.DB.prepare('SELECT status FROM users WHERE id = ?')
    .bind(session.user.id).first<{ status: string }>()
  if (user?.status !== 'active') {
    return NextResponse.json({ error: 'La cuenta no está activa.' }, { status: 403 })
  }

  return { userId: session.user.id, db: env.DB }
}
