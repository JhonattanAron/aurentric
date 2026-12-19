'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, Phone, Mail, User, Building, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [website, setWebsite] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    servicio: 'whatsapp-agent',
    mensaje: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website }),
      });
      const result: { error?: string } = await response.json();
      if (!response.ok) throw new Error(result.error || 'No pudimos enviar tu solicitud.');
      setSubmitted(true);
      confetti({ particleCount: 90, spread: 60, origin: { y: 0.6 } });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No pudimos enviar tu solicitud.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-24 relative bg-[#f5f5f7] border-t border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info Column Apple */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/[0.05] text-[#1d1d1f] text-xs font-semibold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#0071e3]" />
              Inicia tu Proyecto
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight font-['Space_Grotesk'] leading-[1.1]">
              Construyamos el futuro de tu negocio con IA.
            </h2>

            <p className="text-[#6e6e73] text-base leading-relaxed">
              Ya sea que necesites implementar agentes para WhatsApp, automatizar tus llamadas de cobranza o desarrollar una plataforma a la medida como <strong>Invox-AI</strong> o <strong>MicroSystem</strong>, estamos listos para colaborar.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/[0.06] flex items-center justify-center text-[#0071e3] shadow-xs">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-[#86868b] block">Correo Directo</span>
                  <a href="mailto:contacto@aurentric.com" className="text-[#1d1d1f] font-medium hover:text-[#0071e3]">
                    contacto@aurentric.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="w-10 h-10 rounded-xl bg-white border border-black/[0.06] flex items-center justify-center text-[#15803d] shadow-xs">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-[#86868b] block">WhatsApp Corporativo</span>
                  <a href="https://wa.me/?text=Hola%20Aurentric,%20quiero%20información%20sobre%20sus%20servicios%20de%20IA" target="_blank" rel="noopener noreferrer" className="text-[#1d1d1f] font-medium hover:text-[#15803d]">
                    Conversar con un especialista
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="pt-6 border-t border-black/[0.06]">
              <h4 className="text-xs font-semibold text-[#86868b] uppercase tracking-wider mb-2.5">
                Plataformas del grupo
              </h4>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://invoxai.aurentric.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-white hover:bg-black hover:text-white text-xs text-[#1d1d1f] border border-black/[0.06] transition-all shadow-xs"
                >
                  invoxai.aurentric.com ↗
                </a>
                <a
                  href="https://microsystem.aurentric.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-white hover:bg-black hover:text-white text-xs text-[#1d1d1f] border border-black/[0.06] transition-all shadow-xs"
                >
                  microsystem.aurentric.com ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column Apple Minimalist */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-8 sm:p-10 border border-black/[0.08] shadow-sm">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-14 h-14 bg-[#e3f9e5] text-[#15803d] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1d1d1f]">¡Solicitud Recibida!</h3>
                  <p className="text-[#6e6e73] text-sm max-w-md mx-auto">
                    Gracias por tu interés en <strong>Aurentric Platforms</strong>. Un arquitecto de soluciones se pondrá en contacto contigo a la brevedad.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2 rounded-full bg-[#f5f5f7] text-[#1d1d1f] text-xs font-medium hover:bg-[#e8e8ed]"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                    <label htmlFor="contact-website">Deja este campo vacío</label>
                    <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                  </div>
                  <h3 className="text-xl font-bold text-[#1d1d1f] font-['Space_Grotesk'] mb-6 tracking-tight">
                    Solicitar Propuesta o Demostración
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1d1d1f] mb-1.5">Nombre y Apellido</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#86868b] absolute left-3 top-3.5" />
                        <input
                          type="text"
                          required
                          value={formData.nombre}
                          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                          placeholder="Tu nombre"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-[#d2d2d7] text-[#1d1d1f] text-sm focus:outline-none focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1d1d1f] mb-1.5">Empresa u Organización</label>
                      <div className="relative">
                        <Building className="w-4 h-4 text-[#86868b] absolute left-3 top-3.5" />
                        <input
                          type="text"
                          value={formData.empresa}
                          onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                          placeholder="Nombre de tu empresa"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-[#d2d2d7] text-[#1d1d1f] text-sm focus:outline-none focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1d1d1f] mb-1.5">Correo Electrónico</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#86868b] absolute left-3 top-3.5" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="tu@empresa.com"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-[#d2d2d7] text-[#1d1d1f] text-sm focus:outline-none focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1d1d1f] mb-1.5">Teléfono / WhatsApp</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#86868b] absolute left-3 top-3.5" />
                        <input
                          type="tel"
                          required
                          value={formData.telefono}
                          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                          placeholder="+52 / +1 / +57..."
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-[#d2d2d7] text-[#1d1d1f] text-sm focus:outline-none focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1d1d1f] mb-1.5">Solución de interés</label>
                    <select
                      value={formData.servicio}
                      onChange={(e) => setFormData({ ...formData, servicio: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#d2d2d7] text-[#1d1d1f] text-sm focus:outline-none focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all"
                    >
                      <option value="whatsapp-agent">Agente de IA para WhatsApp</option>
                      <option value="voice-bot">Agente Telefónico de Voz (Voice Bot)</option>
                      <option value="invox-ai">Información sobre Invox AI (Facturación & Gestión)</option>
                      <option value="microsystem">Información sobre MicroSystem (Fintech & Créditos)</option>
                      <option value="automation">Automatización de Procesos Empresariales</option>
                      <option value="custom-dev">Desarrollo de Software o IA a Medida</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1d1d1f] mb-1.5">Mensaje o necesidad</label>
                    <textarea
                      rows={3}
                      value={formData.mensaje}
                      onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                      placeholder="Breve descripción del proceso que deseas optimizar..."
                      className="w-full p-3 rounded-xl bg-white border border-[#d2d2d7] text-[#1d1d1f] text-sm focus:outline-none focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all"
                    />
                  </div>

                  {submitError && (
                    <p role="alert" className="text-sm text-red-600">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full font-semibold text-white bg-[#1d1d1f] hover:bg-black transition-all text-sm mt-4 shadow-sm"
                  >
                    <span>{submitting ? 'Enviando…' : 'Enviar Solicitud'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
