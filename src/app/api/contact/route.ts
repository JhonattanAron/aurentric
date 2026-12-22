import { NextResponse } from 'next/server'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { allowContactSubmission } from '@/lib/contact-rate-limit'

const fields = ['nombre', 'email', 'telefono', 'empresa', 'servicio', 'etapa', 'monto', 'mensaje'] as const
const recipient = 'cachagoaron@gmail.com'

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]!)
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > 12_000) {
    return NextResponse.json({ error: 'La solicitud excede el tamaño permitido.' }, { status: 413 })
  }

  let body: unknown

  try {
    const rawBody = await request.text()
    if (rawBody.length > 12_000) {
      return NextResponse.json({ error: 'La solicitud excede el tamaño permitido.' }, { status: 413 })
    }
    body = JSON.parse(rawBody)
  } catch {
    return NextResponse.json({ error: 'El cuerpo debe ser JSON válido.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Los datos del formulario no son válidos.' }, { status: 400 })
  }

  const data = body as Record<string, unknown>
  if (data.website !== undefined && typeof data.website !== 'string') {
    return NextResponse.json({ error: 'Los datos del formulario no son válidos.' }, { status: 400 })
  }
  // A quietly ignored honeypot catches basic form-filling bots without exposing the check.
  if (typeof data.website === 'string' && data.website.trim()) {
    return NextResponse.json({ ok: true }, { status: 201 })
  }
  const values = Object.fromEntries(fields.map((field) => [field, data[field]]))
  const required = ['nombre', 'email', 'telefono', 'servicio', 'etapa', 'mensaje']

  if (
    required.some((field) => typeof values[field as (typeof fields)[number]] !== 'string' || !(values[field as (typeof fields)[number]] as string).trim()) ||
    fields.some((field) => values[field] !== undefined && typeof values[field] !== 'string')
  ) {
    return NextResponse.json({ error: 'Completa los campos obligatorios.' }, { status: 400 })
  }

  const normalized = Object.fromEntries(fields.map((field) => [field, String(values[field] ?? '').trim()])) as Record<typeof fields[number], string>
  const email = normalized.email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'El correo electrónico no es válido.' }, { status: 400 })
  }

  if (
    normalized.nombre.length > 120 || normalized.email.length > 254 || normalized.telefono.length > 40 ||
    normalized.empresa.length > 160 || normalized.servicio.length > 100 || normalized.etapa.length > 40 ||
    normalized.monto.length > 60 || normalized.mensaje.length > 5000
  ) {
    return NextResponse.json({ error: 'Uno o más campos exceden el largo permitido.' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!apiKey || !from) {
    return NextResponse.json(
      { error: 'El formulario no está disponible temporalmente. Escríbenos a contacto@aurentric.com.' },
      { status: 503 },
    )
  }

  try {
    const { env } = await getCloudflareContext({ async: true })
    const ip = request.headers.get('cf-connecting-ip')?.trim() || 'unknown'
    const rateLimitSecret = process.env.AUTH_SECRET || apiKey
    const allowed = await allowContactSubmission(env.DB, rateLimitSecret, ip, normalized.email)
    if (!allowed) {
      return NextResponse.json(
        { error: 'Se alcanzó el límite temporal de solicitudes. Intenta de nuevo más tarde.' },
        { status: 429, headers: { 'Retry-After': '3600' } },
      )
    }
  } catch {
    // Fail closed: if D1 rate limiting is unavailable, do not send an unbounded number of emails.
    return NextResponse.json({ error: 'El formulario no está disponible temporalmente.' }, { status: 503 })
  }

  try {
    const rows = [
      ['Nombre', normalized.nombre],
      ['Correo', normalized.email],
      ['Teléfono', normalized.telefono],
      ['Proyecto o startup', normalized.empresa || 'Por definir'],
      ['Etapa', normalized.etapa],
      ['Interés', normalized.servicio],
      ['Capital aproximado', normalized.monto || 'Por definir'],
      ['Problema, mercado y avance', normalized.mensaje],
    ]
    const text = rows.map(([label, value]) => `${label}: ${value}`).join('\n')
    const html = `<h2>Nueva propuesta de startup desde Aurentric Platforms</h2><dl>${rows.map(([label, value]) => `<dt><strong>${escapeHtml(label)}</strong></dt><dd>${escapeHtml(value).replace(/\n/g, '<br>')}</dd>`).join('')}</dl>`
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: normalized.email,
        subject: 'Nueva propuesta de startup en Aurentric Platforms',
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    })

    if (!response.ok) throw new Error(`Resend respondió ${response.status}`)
  } catch {
    return NextResponse.json({ error: 'No pudimos enviar tu solicitud. Intenta de nuevo más tarde.' }, { status: 502 })
  }

  return NextResponse.json({ ok: true }, { status: 201 })
}
