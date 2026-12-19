import { requireAccountsAdmin } from '@/lib/accounts/admin'
import { isAllowedRedirectUri } from '@/lib/accounts/redirect-uri'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const applicationInput = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(500).default(''),
  logo_url: z.string().url().max(2048).optional(),
  client_type: z.enum(['public', 'confidential']),
  redirect_uris: z.array(z.string().min(1).max(2048)).min(1).max(30),
  scopes: z.array(z.enum(['openid', 'profile', 'email'])).min(1).max(3).default(['openid', 'profile', 'email']),
}).strict()

export async function GET() {
  const admin = await requireAccountsAdmin()
  if (admin instanceof NextResponse) return admin

  const result = await admin.db.prepare(`
    SELECT applications.id, applications.client_id, applications.name,
      applications.description, applications.logo_url, applications.client_type,
      applications.status, applications.scopes_json, applications.created_at,
      applications.updated_at, applications.last_used_at,
      COALESCE(json_group_array(application_redirect_uris.redirect_uri)
        FILTER (WHERE application_redirect_uris.redirect_uri IS NOT NULL), '[]') AS redirect_uris_json
    FROM applications
    LEFT JOIN application_redirect_uris ON application_redirect_uris.application_id = applications.id
    GROUP BY applications.id
    ORDER BY applications.created_at DESC
  `).all()

  return NextResponse.json({ applications: result.results })
}

export async function POST(request: Request) {
  const admin = await requireAccountsAdmin(request)
  if (admin instanceof NextResponse) return admin

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: 'El cuerpo debe ser JSON válido.' }, { status: 400 })
  }

  const parsed = applicationInput.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Datos de aplicación no válidos.', details: parsed.error.flatten() }, { status: 400 })
  }

  const input = parsed.data
  const redirectUris = [...new Set(input.redirect_uris)]
  if (redirectUris.length !== input.redirect_uris.length ||
      redirectUris.some((uri) => !isAllowedRedirectUri(uri, input.client_type))) {
    return NextResponse.json({ error: 'Cada URL de retorno debe ser única y cumplir la política del tipo de cliente.' }, { status: 400 })
  }

  const id = crypto.randomUUID()
  const randomToken = (bytes: number) => {
    const buffer = crypto.getRandomValues(new Uint8Array(bytes))
    return btoa(String.fromCharCode(...buffer)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
  }
  const clientId = `aur_${randomToken(24)}`
  const clientSecret = input.client_type === 'confidential' ? `aursec_${randomToken(32)}` : null
  const secretHash = clientSecret
    ? Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(clientSecret))))
        .map((byte) => byte.toString(16).padStart(2, '0')).join('')
    : null

  const statements = [
    admin.db.prepare(`
      INSERT INTO applications (id, client_id, name, description, logo_url, client_type, scopes_json)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).bind(id, clientId, input.name, input.description, input.logo_url ?? null, input.client_type, JSON.stringify(input.scopes)),
    ...redirectUris.map((uri) => admin.db.prepare(`
      INSERT INTO application_redirect_uris (id, application_id, redirect_uri) VALUES (?, ?, ?)
    `).bind(crypto.randomUUID(), id, uri)),
  ]

  if (clientSecret && secretHash) {
    statements.push(admin.db.prepare(`
      INSERT INTO application_secrets (id, application_id, secret_hash) VALUES (?, ?, ?)
    `).bind(crypto.randomUUID(), id, secretHash))
  }

  statements.push(admin.db.prepare(`
    INSERT INTO audit_logs (id, actor_user_id, event_type, target_type, target_id, metadata_json)
    VALUES (?, ?, 'application.created', 'application', ?, ?)
  `).bind(crypto.randomUUID(), admin.userId, id, JSON.stringify({ client_id: clientId, client_type: input.client_type })))

  await admin.db.batch(statements)

  return NextResponse.json({
    application: { id, client_id: clientId, name: input.name, client_type: input.client_type, redirect_uris: redirectUris },
    ...(clientSecret ? { client_secret: clientSecret } : {}),
    secret_notice: clientSecret ? 'Guarda el secreto ahora. No volverá a mostrarse.' : undefined,
  }, { status: 201 })
}
