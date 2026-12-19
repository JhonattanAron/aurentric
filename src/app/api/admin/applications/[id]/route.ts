import { requireAccountsAdmin } from '@/lib/accounts/admin'
import { isAllowedRedirectUri } from '@/lib/accounts/redirect-uri'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const applicationUpdate = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  description: z.string().trim().max(500).optional(),
  logo_url: z.string().url().max(2048).nullable().optional(),
  status: z.enum(['active', 'disabled']).optional(),
  redirect_uris: z.array(z.string().min(1).max(2048)).min(1).max(30).optional(),
  scopes: z.array(z.enum(['openid', 'profile', 'email'])).min(1).max(3).optional(),
}).strict().refine((value) => Object.keys(value).length > 0)

type RouteContext = { params: Promise<{ id: string }> }

export async function PATCH(request: Request, { params }: RouteContext) {
  const admin = await requireAccountsAdmin(request)
  if (admin instanceof NextResponse) return admin

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: 'El cuerpo debe ser JSON válido.' }, { status: 400 })
  }

  const parsed = applicationUpdate.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Datos de actualización no válidos.', details: parsed.error.flatten() }, { status: 400 })
  }

  const { id } = await params
  const current = await admin.db.prepare(
    'SELECT id, client_id, client_type FROM applications WHERE id = ?',
  ).bind(id).first<{ id: string; client_id: string; client_type: 'public' | 'confidential' }>()
  if (!current) return NextResponse.json({ error: 'Aplicación no encontrada.' }, { status: 404 })

  const changes = parsed.data
  const redirectUris = changes.redirect_uris ? [...new Set(changes.redirect_uris)] : undefined
  if (redirectUris && (redirectUris.length !== changes.redirect_uris?.length ||
      redirectUris.some((uri) => !isAllowedRedirectUri(uri, current.client_type)))) {
    return NextResponse.json({ error: 'Cada URL de retorno debe ser única y cumplir la política del tipo de cliente.' }, { status: 400 })
  }

  const assignments: string[] = []
  const values: unknown[] = []
  if (changes.name !== undefined) { assignments.push('name = ?'); values.push(changes.name) }
  if (changes.description !== undefined) { assignments.push('description = ?'); values.push(changes.description) }
  if (changes.logo_url !== undefined) { assignments.push('logo_url = ?'); values.push(changes.logo_url) }
  if (changes.status !== undefined) { assignments.push('status = ?'); values.push(changes.status) }
  if (changes.scopes !== undefined) { assignments.push('scopes_json = ?'); values.push(JSON.stringify(changes.scopes)) }
  assignments.push("updated_at = datetime('now')")

  const statements = [
    admin.db.prepare(`UPDATE applications SET ${assignments.join(', ')} WHERE id = ?`).bind(...values, id),
  ]

  if (redirectUris) {
    statements.push(admin.db.prepare('DELETE FROM application_redirect_uris WHERE application_id = ?').bind(id))
    statements.push(...redirectUris.map((uri) => admin.db.prepare(
      'INSERT INTO application_redirect_uris (id, application_id, redirect_uri) VALUES (?, ?, ?)',
    ).bind(crypto.randomUUID(), id, uri)))
  }

  statements.push(admin.db.prepare(`
    INSERT INTO audit_logs (id, actor_user_id, event_type, target_type, target_id, metadata_json)
    VALUES (?, ?, 'application.updated', 'application', ?, ?)
  `).bind(crypto.randomUUID(), admin.userId, id, JSON.stringify({ changed_fields: Object.keys(changes) })))

  await admin.db.batch(statements)
  return NextResponse.json({ ok: true, client_id: current.client_id })
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const admin = await requireAccountsAdmin(request)
  if (admin instanceof NextResponse) return admin

  const { id } = await params
  const application = await admin.db.prepare(
    'SELECT client_id FROM applications WHERE id = ?',
  ).bind(id).first<{ client_id: string }>()
  if (!application) return NextResponse.json({ error: 'Aplicación no encontrada.' }, { status: 404 })

  await admin.db.batch([
    admin.db.prepare('DELETE FROM applications WHERE id = ?').bind(id),
    admin.db.prepare(`
      INSERT INTO audit_logs (id, actor_user_id, event_type, target_type, target_id, metadata_json)
      VALUES (?, ?, 'application.deleted', 'application', ?, ?)
    `).bind(crypto.randomUUID(), admin.userId, id, JSON.stringify({ client_id: application.client_id })),
  ])

  return NextResponse.json({ ok: true })
}
