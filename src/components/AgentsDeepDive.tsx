'use client';

import React, { useState } from 'react';
import { MessageSquare, Phone, Check, ArrowRight, Play, Volume2, Bot, CornerDownLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const AgentsDeepDive: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'voice'>('whatsapp');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const toggleVoiceSim = () => {
    setIsPlayingAudio(!isPlayingAudio);
  };

  return (
    <section id="agentes" className="py-24 relative bg-[#fbfbfd] border-t border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#eef2ff] text-[#4f46e5] uppercase tracking-wider">
            Agentes Especializados
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight font-['Space_Grotesk']">
            Canales de Alta Conversión con IA
          </h2>
          <p className="mt-4 text-[#86868b] text-base sm:text-lg">
            Interactúa con tus clientes a través de WhatsApp y Telefonía de Voz, con Inteligencia Artificial que comprende el contexto y resuelve en segundos.
          </p>
        </div>

        {/* Tab Selector Apple Segmented Control */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex p-1 rounded-full bg-[#e8e8ed] border border-black/[0.04]">
            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'whatsapp'
                  ? 'bg-white text-[#1d1d1f] shadow-sm'
                  : 'text-[#6e6e73] hover:text-[#1d1d1f]'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-[#15803d]" />
              <span>Agente WhatsApp IA</span>
            </button>
            <button
              onClick={() => setActiveTab('voice')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'voice'
                  ? 'bg-white text-[#1d1d1f] shadow-sm'
                  : 'text-[#6e6e73] hover:text-[#1d1d1f]'
              }`}
            >
              <Phone className="w-4 h-4 text-[#4f46e5]" />
              <span>Agente Telefónico (Voz IA)</span>
            </button>
          </div>
        </div>

        {/* Content Showcase */}
        <div className="mt-12">
          {activeTab === 'whatsapp' ? (
            /* WhatsApp Agent Clean Light Mockup */
            <motion.div
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e3f9e5] text-[#15803d] text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                  Atención Ininterrumpida 24/7
                </div>
                <h3 className="text-3xl font-bold text-[#1d1d1f] font-['Space_Grotesk'] tracking-tight">
                  Vende, asesora y agenda citas de forma natural.
                </h3>
                <p className="text-[#6e6e73] text-base leading-relaxed">
                  Nuestros agentes de WhatsApp procesan consultas complejas sin menús rígidos. Comprenden lenguaje natural, consultan inventario en tiempo real, generan enlaces de pago y agendan citas en tu CRM.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="p-4 rounded-2xl bg-white border border-black/[0.06] shadow-sm">
                    <h4 className="font-semibold text-[#1d1d1f] text-sm">Cierre de Ventas</h4>
                    <p className="text-xs text-[#86868b] mt-1">Recomendaciones personalizadas basadas en tu catálogo.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-black/[0.06] shadow-sm">
                    <h4 className="font-semibold text-[#1d1d1f] text-sm">Conectividad Total</h4>
                    <p className="text-xs text-[#86868b] mt-1">Integración con ERPs, CRMs y Google Calendar.</p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1d1d1f] hover:bg-black text-white font-medium text-xs sm:text-sm transition-all shadow-sm"
                  >
                    <span>Cotizar Agente WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Mockup Chat UI Light */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="w-full max-w-md rounded-3xl bg-white border border-black/[0.08] shadow-lg overflow-hidden">
                  {/* Chat header */}
                  <div className="bg-[#f5f5f7] px-5 py-3.5 border-b border-black/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#e3f9e5] text-[#15803d] flex items-center justify-center font-bold">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#1d1d1f] flex items-center gap-1.5">
                          Asistente IA Aurentric
                          <span className="w-2 h-2 rounded-full bg-[#34c759]" />
                        </div>
                        <div className="text-[10px] text-[#86868b]">En línea • Respuesta inmediata</div>
                      </div>
                    </div>
                  </div>

                  {/* Chat Body Light */}
                  <div className="p-4 space-y-3 min-h-[300px] bg-[#fbfbfd] text-xs">
                    {/* User message */}
                    <div className="flex justify-end">
                      <div className="max-w-[80%] bg-[#dcf8c6] text-[#111b21] p-3 rounded-2xl rounded-tr-none shadow-xs">
                        <p>Hola, quiero automatizar la cobranza y notificaciones de mi cartera de créditos.</p>
                        <span className="text-[9px] text-gray-500 block text-right mt-1">10:42 AM</span>
                      </div>
                    </div>

                    {/* Agent reply */}
                    <div className="flex justify-start">
                      <div className="max-w-[85%] bg-white text-[#1d1d1f] border border-black/[0.06] p-3 rounded-2xl rounded-tl-none shadow-xs">
                        <p>¡Hola! Con gusto te apoyo. En <strong>Aurentric Platforms</strong> contamos con dos soluciones:</p>
                        <ul className="mt-1.5 space-y-1 list-disc list-inside text-[#4b5563]">
                          <li><strong>MicroSystem:</strong> Plataforma integral de créditos y cobranza automática.</li>
                          <li><strong>Voice Bots IA:</strong> Llamadas telefónicas automáticas de cobranza amigable.</li>
                        </ul>
                        <p className="mt-1.5">¿Cuántos créditos o clientes gestionas actualmente al mes?</p>
                        <span className="text-[9px] text-[#86868b] block text-right mt-1">10:42 AM • IA Verificada</span>
                      </div>
                    </div>

                    {/* User reply */}
                    <div className="flex justify-end">
                      <div className="max-w-[80%] bg-[#dcf8c6] text-[#111b21] p-3 rounded-2xl rounded-tr-none shadow-xs">
                        <p>Aproximadamente 1,200. ¿Podemos agendar una demo hoy?</p>
                        <span className="text-[9px] text-gray-500 block text-right mt-1">10:43 AM</span>
                      </div>
                    </div>

                    {/* Agent instant action */}
                    <div className="flex justify-start">
                      <div className="max-w-[85%] bg-white text-[#1d1d1f] border border-black/[0.06] p-3 rounded-2xl rounded-tl-none shadow-xs">
                        <p>¡Excelente! Para ese volumen puedes optimizar un 65% de costos. Tengo disponibilidad hoy a las <strong>4:00 PM</strong> o <strong>5:30 PM</strong>. ¿Cuál te conviene?</p>
                        <span className="text-[9px] text-[#86868b] block text-right mt-1">10:43 AM</span>
                      </div>
                    </div>
                  </div>

                  {/* Chat input placeholder */}
                  <div className="p-3 bg-white border-t border-black/[0.06] flex items-center gap-2 text-xs">
                    <span className="flex-1 px-3 py-2 rounded-full bg-[#f5f5f7] text-[#86868b]">
                      Escribe un mensaje...
                    </span>
                    <button className="w-8 h-8 rounded-full bg-[#0071e3] text-white flex items-center justify-center">
                      <CornerDownLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Voice Agent Light Clean Demo */
            <motion.div
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef2ff] text-[#4f46e5] text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#4f46e5]" />
                  Voz Neuronal de Tiempo Real
                </div>
                <h3 className="text-3xl font-bold text-[#1d1d1f] font-['Space_Grotesk'] tracking-tight">
                  Llamadas fluidas con entonación natural humana.
                </h3>
                <p className="text-[#6e6e73] text-base leading-relaxed">
                  Agentes de voz con comprensión de intenciones, modulación y entonación regional. Capaces de realizar miles de llamadas concurrentes para recordatorios de pago, confirmaciones de pedidos o encuestas.
                </p>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-[#eef2ff] text-[#4f46e5] mt-1">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#1d1d1f]">Latencia ultra baja</h4>
                      <p className="text-xs text-[#86868b]">Tiempos de respuesta de ~500ms, simulando una conversación real sin pausas robóticas.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-[#eef2ff] text-[#4f46e5] mt-1">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#1d1d1f]">Marcación masiva simultánea</h4>
                      <p className="text-xs text-[#86868b]">Escala de 10 a miles de llamadas concurrentes sin incrementar tu equipo de call center.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1d1d1f] hover:bg-black text-white font-medium text-xs sm:text-sm transition-all shadow-sm"
                  >
                    <span>Solicitar Demo de Voz</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Voice Interactive Visualizer Clean */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="w-full max-w-md rounded-3xl bg-white border border-black/[0.08] p-6 shadow-lg relative">
                  <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#eef2ff] text-[#4f46e5] flex items-center justify-center">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-semibold text-[#1d1d1f]">Simulador de Voz Neuronal</h4>
                        <span className="text-[10px] text-[#86868b] font-mono">Aurentric Voice Engine</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#f5f5f7] text-[#1d1d1f]">
                      WebRTC / SIP
                    </span>
                  </div>

                  {/* Audio Wave Visualizer Simulation Light */}
                  <div className="my-8 py-8 px-4 rounded-2xl bg-[#f5f5f7] flex flex-col items-center justify-center">
                    <div className="flex items-center gap-1.5 h-16">
                      {[40, 75, 30, 90, 60, 100, 45, 80, 55, 95, 35, 70, 85, 40].map((h, i) => (
                        <div
                          key={i}
                          style={{ height: `${isPlayingAudio ? (h * 0.8) : 12}%` }}
                          className={`w-1.5 rounded-full transition-all duration-200 ${
                            isPlayingAudio ? 'bg-[#0071e3]' : 'bg-[#d2d2d7]'
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-xs text-[#86868b] text-center max-w-xs">
                      {isPlayingAudio
                        ? '"Buenos días, le contactamos de cobranza de MicroSystem para confirmar su pago..."'
                        : 'Presiona reproducir para simular la interacción por voz'}
                    </p>

                    <button
                      onClick={toggleVoiceSim}
                      className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-semibold shadow-sm transition-all"
                    >
                      {isPlayingAudio ? (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Pausar Simulación</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>Probar Voz Sintetizada</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[#fbfbfd] border border-black/[0.04]">
                      <span className="text-[#86868b] block text-[11px]">Tono y Acento</span>
                      <span className="font-semibold text-[#1d1d1f] mt-0.5 block">Español Neutro / Latam</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#fbfbfd] border border-black/[0.04]">
                      <span className="text-[#86868b] block text-[11px]">Detección Buzón</span>
                      <span className="font-semibold text-[#1d1d1f] mt-0.5 block">99.4% Precisión</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
};
