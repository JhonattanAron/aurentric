'use client'

import { FormEvent, useState } from 'react'

type CreatedApplication = {
  application: { client_id: string; name: string; client_type: string }
  client_secret?: string
  secret_notice?: string
}

export function ApplicationForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [created, setCreated] = useState<CreatedApplication | null>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setCreated(null)

    const formElement = event.currentTarget
    const form = new FormData(formElement)
    try {
      const response = await fetch('/api/admin/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          description: form.get('description'),
          client_type: form.get('client_type'),
          redirect_uris: String(form.get('redirect_uris') || '').split(/\r?\n/).map((uri) => uri.trim()).filter(Boolean),
        }),
      })

      const result: { error?: string; application?: CreatedApplication['application']; client_secret?: string; secret_notice?: string } = await response.json()
      if (!response.ok || !result.application) {
        setError(result.error || 'No se pudo registrar la aplicación.')
      } else {
        setCreated(result as CreatedApplication)
        formElement.reset()
      }
    } catch {
      setError('No se pudo conectar con el servidor. Inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="grid gap-3 rounded-2xl border border-black/[0.08] bg-[#fafafa] p-4 sm:grid-cols-2">
        <label className="space-y-1 text-xs font-medium text-[#6e6e73]">
          Nombre de la aplicación
          <input name="name" required minLength={2} maxLength={100} className="w-full rounded-xl border border-[#d2d2d7] bg-white px-3 py-2 text-sm text-[#1d1d1f]" />
        </label>
        <label className="space-y-1 text-xs font-medium text-[#6e6e73]">
          Tipo de cliente
          <select name="client_type" className="w-full rounded-xl border border-[#d2d2d7] bg-white px-3 py-2 text-sm text-[#1d1d1f]">
            <option value="public">Público (web, móvil o escritorio)</option>
            <option value="confidential">Confidencial (backend)</option>
          </select>
        </label>
        <label className="space-y-1 text-xs font-medium text-[#6e6e73] sm:col-span-2">
          Descripción
          <input name="description" maxLength={500} className="w-full rounded-xl border border-[#d2d2d7] bg-white px-3 py-2 text-sm text-[#1d1d1f]" />
        </label>
        <label className="space-y-1 text-xs font-medium text-[#6e6e73] sm:col-span-2">
          URLs de retorno autorizadas (una por línea)
          <textarea name="redirect_uris" required rows={3} placeholder="https://app.aurentric.com/auth/callback" className="w-full rounded-xl border border-[#d2d2d7] bg-white px-3 py-2 font-mono text-xs text-[#1d1d1f]" />
        </label>
        <button disabled={loading} className="rounded-full bg-[#1d1d1f] px-4 py-2 text-sm font-semibold text-white hover:bg-black disabled:opacity-60 sm:col-span-2">
          {loading ? 'Registrando…' : 'Registrar aplicación'}
        </button>
      </form>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {created && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-[#1d1d1f]">
          <p className="font-semibold">{created.application.name} quedó registrada.</p>
          <p className="mt-2 text-xs text-[#6e6e73]">Client ID</p>
          <code className="break-all text-xs">{created.application.client_id}</code>
          {created.client_secret && <>
            <p className="mt-3 text-xs text-[#6e6e73]">Client Secret · se muestra una sola vez</p>
            <code className="break-all text-xs">{created.client_secret}</code>
          </>}
          <p className="mt-3 text-xs">{created.secret_notice || 'Copia los datos de cliente y guárdalos en el gestor de secretos de la aplicación.'}</p>
        </div>
      )}
    </div>
  )
}
