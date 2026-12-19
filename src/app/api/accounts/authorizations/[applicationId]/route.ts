import { auth } from '@/auth'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { NextResponse } from 'next/server'

export async function DELETE(request: Request, { params }: { params: Promise<{ applicationId: string }> }) {
  const origin = request.headers.get('origin')
  if (!origin || new URL(origin).origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: 'Origen de solicitud no válido.' }, { status: 403 })
  }
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Autenticación requerida.' }, { status: 401 })

  const { applicationId } = await params
  const { env } = await getCloudflareContext({ async: true })
  const result = await env.DB.prepare(`
    UPDATE application_authorizations SET revoked_at = datetime('now')
    WHERE user_id = ? AND application_id = ? AND revoked_at IS NULL
  `).bind(session.user.id, applicationId).run()
  if (result.meta.changes !== 1) {
    return NextResponse.json({ error: 'No se encontró una autorización activa.' }, { status: 404 })
  }
  await env.DB.batch([
    env.DB.prepare(`
      UPDATE oauth_tokens SET revoked_at = datetime('now')
      WHERE user_id = ? AND client_id = (SELECT client_id FROM applications WHERE id = ?)
        AND revoked_at IS NULL
    `).bind(session.user.id, applicationId),
    env.DB.prepare(`
      INSERT INTO audit_logs (id, actor_user_id, event_type, target_type, target_id, metadata_json)
      SELECT ?, ?, 'authorization.revoked', 'application', id, '{}'
      FROM applications WHERE id = ?
    `).bind(crypto.randomUUID(), session.user.id, applicationId),
  ])
  return new NextResponse(null, { status: 204 })
}
