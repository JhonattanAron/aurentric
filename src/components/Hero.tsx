'use client';

import React from 'react';
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-white">
      {/* Background soft ambient glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-gradient-to-b from-[#f5f5f7] via-[#fafafa] to-transparent rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split Grid 50% - 50% */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column (50% on Desktop -> 6 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Eyebrow Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f7] border border-black/[0.06] shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-[#0071e3]" />
              <span className="text-xs font-medium text-[#1d1d1f]">
                Ecosistema de Software & Agentes IA
              </span>
              <span className="text-xs text-[#0071e3] font-semibold flex items-center gap-0.5">
                Aurentric Platforms <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Display Typography Title */}
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1d1d1f] tracking-tight leading-[1.08] font-['Space_Grotesk']">
              Inteligencia Artificial diseñada con{' '}
              <span className="bg-gradient-to-r from-[#1d1d1f] via-[#0071e3] to-[#4338ca] bg-clip-text text-transparent">
                precisión absoluta.
              </span>
            </h1>

            {/* Description Body */}
            <p className="mt-6 text-base sm:text-lg text-[#6e6e73] leading-relaxed font-normal">
              Somos la plataforma matriz desarrolladora de software y sistemas autónomos de IA. Creamos{' '}
              <strong className="text-[#1d1d1f] font-semibold">agentes de WhatsApp</strong>,{' '}
              <strong className="text-[#1d1d1f] font-semibold">agentes telefónicos de voz humana</strong> y somos la casa tecnológica detrás de plataformas como{' '}
              <a href="https://invoxai.aurentric.com/" target="_blank" rel="noopener noreferrer" className="text-[#0071e3] font-semibold hover:underline">Invox AI</a> y{' '}
              <a href="https://microsystem.aurentric.com/" target="_blank" rel="noopener noreferrer" className="text-[#0071e3] font-semibold hover:underline">MicroSystem</a>.
            </p>

            {/* Call to Actions Apple Style */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <a
                href="#plataformas"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-[#0071e3] hover:bg-[#0077ed] shadow-md shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-200"
              >
                <span>Explorar Plataformas</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contacto"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium text-[#1d1d1f] bg-[#f5f5f7] hover:bg-[#e8e8ed] transition-all duration-200 border border-black/[0.04]"
              >
                <span>Solicitar Demostración</span>
              </a>
            </div>

            {/* Micro Highlights under CTA */}
            <div className="mt-10 pt-6 border-t border-black/[0.06] grid grid-cols-3 gap-4 w-full text-xs text-[#86868b]">
              <div>
                <span className="font-bold text-sm text-[#1d1d1f] block font-['Space_Grotesk']">+99.8%</span>
                <span className="text-[11px] text-[#6e6e73]">Disponibilidad SLA</span>
              </div>
              <div>
                <span className="font-bold text-sm text-[#1d1d1f] block font-['Space_Grotesk']">&lt; 500ms</span>
                <span className="text-[11px] text-[#6e6e73]">Latencia en Voz IA</span>
              </div>
              <div>
                <span className="font-bold text-sm text-[#1d1d1f] block font-['Space_Grotesk']">24/7/365</span>
                <span className="text-[11px] text-[#6e6e73]">Atención Autónoma</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column (50% on Desktop -> 6 cols) Epic Image & Liquid Glass Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient shadow glow behind the showcase */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-indigo-500/5 to-transparent rounded-3xl blur-2xl -z-10" />

            <div className="relative rounded-3xl overflow-hidden border border-black/[0.08] shadow-2xl shadow-black/[0.08] group bg-white">
              
              {/* Main Epic Mockup Image */}
              <img 
                src="/hero-interface.jpg" 
                alt="Aurentric Platforms Apple Studio Interface" 
                className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              />

              {/* Floating Liquid Glass Badge on top of image */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs liquid-glass rounded-2xl p-3.5 border border-white/80 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#0071e3] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1d1d1f] flex items-center gap-1.5">
                      Aurentric Intelligence Core
                      <span className="w-2 h-2 rounded-full bg-[#34c759] animate-pulse" />
                    </div>
                    <div className="text-[11px] text-[#6e6e73]">
                      Orquestación de voz y agentes en vivo
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Subtle sub-caption */}
            <div className="mt-3 flex items-center justify-between text-[11px] text-[#86868b] px-2 font-mono">
              <span>ESTUDIO VIRTUAL AURENTRIC</span>
              <span className="text-[#0071e3]">MULTI-AGENT CLUSTER</span>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
