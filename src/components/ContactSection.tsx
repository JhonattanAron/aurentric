'use client'

import React, { useState } from 'react'
import { ArrowUpRight, Building2, CheckCircle2, Mail, Phone, Send, User } from 'lucide-react'
import confetti from 'canvas-confetti'

const initialForm = {
  nombre: '',
  email: '',
  telefono: '',
  empresa: '',
  servicio: 'capital-tecnologia',
  etapa: 'idea',
  monto: '',
  mensaje: '',
}

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [website, setWebsite] = useState('')
  const [formData, setFormData] = useState(initialForm)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website }),
      })
      const result: { error?: string } = await response.json()
      if (!response.ok) throw new Error(result.error || 'No pudimos enviar tu propuesta.')
      setSubmitted(true)
      confetti({ particleCount: 90, spread: 60, origin: { y: 0.6 } })
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No pudimos enviar tu propuesta.')
    } finally {
      setSubmitting(false)
    }
  }

  const updateField = (field: keyof typeof initialForm, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }))
  }

  return (
    <section id="contacto" className="border-t border-black/[0.05] bg-[#f5f5f7] py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <span className="inline-flex rounded-full border border-black/[0.05] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1d1d1f]">
            Proyectos y alianzas
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[1.1] tracking-tight text-[#1d1d1f] sm:text-5xl">
            ¿Tienes una idea con potencial de startup?
          </h2>
          <p className="text-base leading-relaxed text-[#6e6e73]">
            Cuéntanos qué quieres construir, quién está detrás y en qué etapa se encuentra. Si vemos encaje, exploraremos una alianza con capital y equipo tecnológico.
          </p>

          <div className="flex items-center gap-3 pt-2 text-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.06] bg-white text-[#0071e3]">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <span className="block text-xs text-[#86868b]">Contacto</span>
              <a href="mailto:contacto@aurentric.com" className="font-medium text-[#1d1d1f] hover:text-[#0071e3]">contacto@aurentric.com</a>
            </div>
          </div>

          <div className="border-t border-black/[0.06] pt-6">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#86868b]">Productos del ecosistema</h3>
            <div className="flex flex-wrap gap-2">
              <a href="https://invoxai.aurentric.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-black/[0.06] bg-white px-3 py-1.5 text-xs text-[#1d1d1f] transition hover:bg-black hover:text-white">
                Invox AI <ArrowUpRight className="h-3 w-3" />
              </a>
              <a href="https://microsystem.aurentric.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-black/[0.06] bg-white px-3 py-1.5 text-xs text-[#1d1d1f] transition hover:bg-black hover:text-white">
                MicroSystem <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-black/[0.08] bg-white p-7 shadow-sm sm:p-10">
            {submitted ? (
              <div className="space-y-4 py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e3f9e5] text-[#15803d]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-[#1d1d1f]">¡Propuesta recibida!</h3>
                <p className="mx-auto max-w-md text-sm text-[#6e6e73]">
                  Gracias por compartirla. Revisaremos la información y nos pondremos en contacto si vemos una oportunidad para construir juntos.
                </p>
                <button onClick={() => { setSubmitted(false); setFormData(initialForm) }} className="mt-4 rounded-full bg-[#f5f5f7] px-5 py-2 text-xs font-medium text-[#1d1d1f] hover:bg-[#e8e8ed]">
                  Presentar otra idea
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="contact-website">Deja este campo vacío</label>
                  <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                </div>
                <div>
                  <h3 className="font-['Space_Grotesk'] text-xl font-bold tracking-tight text-[#1d1d1f]">Presenta tu startup o idea</h3>
                  <p className="mt-1 text-sm text-[#86868b]">Cuéntanos lo esencial para iniciar la conversación.</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-medium text-[#1d1d1f]">
                    Nombre del fundador
                    <span className="relative mt-1.5 block">
                      <User className="absolute left-3 top-3 h-4 w-4 text-[#86868b]" />
                      <input required maxLength={120} value={formData.nombre} onChange={(event) => updateField('nombre', event.target.value)} placeholder="Tu nombre" className="w-full rounded-xl border border-[#d2d2d7] bg-white py-2.5 pl-9 pr-4 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20" />
                    </span>
                  </label>
                  <label className="block text-xs font-medium text-[#1d1d1f]">
                    Nombre del proyecto
                    <span className="relative mt-1.5 block">
                      <Building2 className="absolute left-3 top-3 h-4 w-4 text-[#86868b]" />
                      <input maxLength={160} value={formData.empresa} onChange={(event) => updateField('empresa', event.target.value)} placeholder="Startup o idea" className="w-full rounded-xl border border-[#d2d2d7] bg-white py-2.5 pl-9 pr-4 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20" />
                    </span>
                  </label>
                  <label className="block text-xs font-medium text-[#1d1d1f]">
                    Correo electrónico
                    <input type="email" required maxLength={254} value={formData.email} onChange={(event) => updateField('email', event.target.value)} placeholder="tu@empresa.com" className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-2.5 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20" />
                  </label>
                  <label className="block text-xs font-medium text-[#1d1d1f]">
                    Teléfono
                    <span className="relative mt-1.5 block">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-[#86868b]" />
                      <input type="tel" required maxLength={40} value={formData.telefono} onChange={(event) => updateField('telefono', event.target.value)} placeholder="+57 / +52 / +1..." className="w-full rounded-xl border border-[#d2d2d7] bg-white py-2.5 pl-9 pr-4 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20" />
                    </span>
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-medium text-[#1d1d1f]">
                    Etapa del proyecto
                    <select required value={formData.etapa} onChange={(event) => updateField('etapa', event.target.value)} className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-2.5 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20">
                      <option value="idea">Idea</option>
                      <option value="validacion">Validando el mercado</option>
                      <option value="mvp">MVP o prototipo</option>
                      <option value="lanzada">Startup lanzada</option>
                    </select>
                  </label>
                  <label className="block text-xs font-medium text-[#1d1d1f]">
                    ¿Qué buscas construir juntos?
                    <select required value={formData.servicio} onChange={(event) => updateField('servicio', event.target.value)} className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-2.5 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20">
                      <option value="capital-tecnologia">Capital y equipo tecnológico</option>
                      <option value="validacion">Validar una oportunidad</option>
                      <option value="mvp">Construir un MVP</option>
                      <option value="crecimiento">Impulsar una startup existente</option>
                      <option value="alianza">Explorar una alianza para co-crear</option>
                    </select>
                  </label>
                </div>

                <label className="block text-xs font-medium text-[#1d1d1f]">
                  Capital aproximado que buscas <span className="font-normal text-[#86868b]">(opcional)</span>
                  <input maxLength={60} value={formData.monto} onChange={(event) => updateField('monto', event.target.value)} placeholder="Indica monto y moneda, si ya lo tienes definido" className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-2.5 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20" />
                </label>

                <label className="block text-xs font-medium text-[#1d1d1f]">
                  Problema, mercado y avance actual
                  <textarea required rows={4} maxLength={5000} value={formData.mensaje} onChange={(event) => updateField('mensaje', event.target.value)} placeholder="¿Qué problema resuelve? ¿Para quién? ¿Qué han validado y qué necesitan para avanzar?" className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white p-3 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20" />
                </label>

                {submitError && <p role="alert" className="text-sm text-red-600">{submitError}</p>}
                <button type="submit" disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1d1d1f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60">
                  <span>{submitting ? 'Enviando propuesta…' : 'Enviar propuesta'}</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
                <p className="text-center text-[11px] leading-relaxed text-[#86868b]">Enviar la propuesta no garantiza inversión. Los términos se definen tras la evaluación y un acuerdo formal.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
