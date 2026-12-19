'use client';

import React from 'react';
import { SERVICES_DATA } from '../data/content';
import { MessageSquareCode, PhoneCall, Workflow, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap: Record<string, React.ReactNode> = {
  MessageSquareCode: <MessageSquareCode className="w-5 h-5 text-[#15803d]" />,
  PhoneCall: <PhoneCall className="w-5 h-5 text-[#4f46e5]" />,
  Workflow: <Workflow className="w-5 h-5 text-[#0071e3]" />,
  Cpu: <Cpu className="w-5 h-5 text-[#1d1d1f]" />
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="servicios" className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title & Tag Apple */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f5f7] border border-black/[0.05] text-[#1d1d1f] text-xs font-semibold uppercase tracking-wider">
            Ingeniería de Software & IA
          </div>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight font-['Space_Grotesk']">
            Servicios de Automatización & IA
          </h2>
          <p className="mt-4 text-[#86868b] text-base sm:text-lg leading-relaxed">
            Especialistas en crear soluciones de software e inteligencia artificial a la medida que potencian las capacidades operativas de tu empresa.
          </p>
        </div>

        {/* Services Grid Apple Style */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="apple-card rounded-3xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#f5f5f7] flex items-center justify-center">
                    {iconMap[service.iconName]}
                  </div>
                  {service.badge && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#0071e3]/10 text-[#0071e3]">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-[#1d1d1f] font-['Space_Grotesk'] tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[#0071e3] font-medium">
                  {service.tagline}
                </p>

                <p className="mt-3 text-[#6e6e73] text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 pt-6 border-t border-black/[0.05] space-y-2">
                  {service.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#1d1d1f]">
                      <CheckCircle2 className="w-4 h-4 text-[#34c759] shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0071e3] hover:underline"
                >
                  <span>Consultar por este servicio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
