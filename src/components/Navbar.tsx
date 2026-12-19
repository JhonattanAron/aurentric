'use client';

import React, { useState } from 'react';
import { Menu, X, ArrowRight, Sparkles, Layers } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 liquid-glass border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo / Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <img 
              src="/logo.png" 
              alt="Aurentric" 
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg font-bold tracking-tight text-[#1d1d1f] font-['Space_Grotesk']">
                  AURENTRIC
                </span>
                <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-black/[0.04] text-[#86868b] border border-black/[0.06] font-semibold">
                  Platforms
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#plataformas" className="text-[13px] font-medium text-[#1d1d1f]/80 hover:text-[#0071e3] transition-colors flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#86868b]" />
              Plataformas
            </a>
            <a href="#servicios" className="text-[13px] font-medium text-[#1d1d1f]/80 hover:text-[#0071e3] transition-colors">
              Servicios IA
            </a>
            <a href="#agentes" className="text-[13px] font-medium text-[#1d1d1f]/80 hover:text-[#0071e3] transition-colors flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#0071e3]" />
              Agentes WhatsApp & Voz
            </a>
            <a href="#contacto" className="text-[13px] font-medium text-[#1d1d1f]/80 hover:text-[#0071e3] transition-colors">
              Contacto
            </a>
          </div>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium text-white bg-[#1d1d1f] hover:bg-black transition-all duration-200 shadow-sm hover:shadow"
            >
              <span>Agendar Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#1d1d1f] hover:bg-black/[0.04] focus:outline-none"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-black/[0.06] px-4 pt-3 pb-6 space-y-2">
          <a
            href="#plataformas"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-[#1d1d1f] hover:bg-black/[0.03]"
          >
            Plataformas
          </a>
          <a
            href="#servicios"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-[#1d1d1f] hover:bg-black/[0.03]"
          >
            Servicios IA
          </a>
          <a
            href="#agentes"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-[#1d1d1f] hover:bg-black/[0.03]"
          >
            Agentes WhatsApp & Voz
          </a>
          <a
            href="#contacto"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-[#1d1d1f] hover:bg-black/[0.03]"
          >
            Contacto
          </a>
          <div className="pt-2">
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#1d1d1f]"
            >
              <span>Solicitar Demostración</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
