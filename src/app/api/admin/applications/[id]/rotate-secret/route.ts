import { requireAccountsAdmin } from '@/lib/accounts/admin'
import { NextResponse } from 'next/server'

type RouteContext = { params: Promise<{ id: string }> }

export async function POST(request: Request, { params }: RouteContext) {
  const admin = await requireAccountsAdmin(request)
  if (admin instanceof NextResponse) return admin

  const { id } = await params
  const application = await admin.db.prepare(
    'SELECT client_id, client_type FROM applications WHERE id = ?',
  ).bind(id).first<{ client_id: string; client_type: string }>()
  if (!application) return NextResponse.json({ error: 'Aplicación no encontrada.' }, { status: 404 })
  if (application.client_type !== 'confidential') {
    return NextResponse.json({ error: 'Los clientes públicos no usan client secrets.' }, { status: 400 })
  }

  const bytes = crypto.getRandomValues(new Uint8Array(32))
  const secret = `aursec_${btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')}`
  const secretHash = Array.from(new Uint8Array(await crypto.subtle.digest(
    'SHA-256', new TextEncoder().encode(secret),
  ))).map((byte) => byte.toString(16).padStart(2, '0')).join('')

  await admin.db.batch([
    admin.db.prepare("UPDATE application_secrets SET revoked_at = datetime('now') WHERE application_id = ? AND revoked_at IS NULL")
      .bind(id),
    admin.db.prepare('INSERT INTO application_secrets (id, application_id, secret_hash) VALUES (?, ?, ?)')
      .bind(crypto.randomUUID(), id, secretHash),
    admin.db.prepare(`
      INSERT INTO audit_logs (id, actor_user_id, event_type, target_type, target_id, metadata_json)
      VALUES (?, ?, 'application.secret_rotated', 'application', ?, ?)
    `).bind(crypto.randomUUID(), admin.userId, id, JSON.stringify({ client_id: application.client_id })),
  ])

  return NextResponse.json({ client_id: application.client_id, client_secret: secret, secret_notice: 'Guarda el secreto ahora. No volverá a mostrarse.' })
}
