import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f5f5f7] border-t border-black/[0.06] text-[#86868b] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-3.5 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <img 
                src="/logo.png" 
                alt="Aurentric" 
                className="w-7 h-7 object-contain"
              />
              <span className="text-base font-bold text-[#1d1d1f] font-['Space_Grotesk'] tracking-tight">
                AURENTRIC
              </span>
            </div>
            <p className="text-[#6e6e73] text-xs leading-relaxed">
              Plataforma matriz y laboratorio tecnológico de IA. Creamos software empresarial e impulsamos agentes autónomos de alta fidelidad.
            </p>
            <div className="text-[11px] text-[#86868b]">
              © {new Date().getFullYear()} Aurentric Platforms Inc. Todos los derechos reservados.
            </div>
          </div>

          {/* Column 2: Plataformas Satélite */}
          <div>
            <h4 className="text-xs font-semibold text-[#1d1d1f] uppercase tracking-wider mb-4">
              Nuestras Plataformas
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://invoxai.aurentric.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1d1d1f] hover:text-[#0071e3] transition-colors flex items-center gap-1 group font-medium"
                >
                  <span>Invox AI</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5" />
                </a>
                <span className="text-[11px] text-[#86868b] block mt-0.5">Facturación & Gestión IA</span>
              </li>
              <li>
                <a
                  href="https://microsystem.aurentric.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1d1d1f] hover:text-[#0071e3] transition-colors flex items-center gap-1 group font-medium"
                >
                  <span>MicroSystem</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5" />
                </a>
                <span className="text-[11px] text-[#86868b] block mt-0.5">Fintech & Microcréditos</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Servicios */}
          <div>
            <h4 className="text-xs font-semibold text-[#1d1d1f] uppercase tracking-wider mb-4">
              Servicios de IA
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#agentes" className="hover:text-[#1d1d1f] transition-colors">
                  Agentes de IA para WhatsApp
                </a>
              </li>
              <li>
                <a href="#agentes" className="hover:text-[#1d1d1f] transition-colors">
                  Agentes Telefónicos (Voice Bots)
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-[#1d1d1f] transition-colors">
                  Automatización de Flujos
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-[#1d1d1f] transition-colors">
                  Desarrollo de Software a Medida
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Red y Contacto */}
          <div>
            <h4 className="text-xs font-semibold text-[#1d1d1f] uppercase tracking-wider mb-4">
              Contacto Directo
            </h4>
            <ul className="space-y-2 text-[#6e6e73]">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#0071e3]" />
                <span className="text-[#1d1d1f] font-medium">contacto@aurentric.com</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#34c759]" />
                <span>Alta Disponibilidad SLA</span>
              </li>
              <li className="text-[11px] text-[#86868b] pt-1">
                Servicios distribuidos y monitorizados globalmente.
              </li>
            </ul>
          </div>

        </div>

      </div>
    </footer>
  );
};
