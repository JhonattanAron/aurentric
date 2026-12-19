'use client';

import React from 'react';
import { PLATFORMS_DATA } from '../data/content';
import { ArrowUpRight, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const PlatformsSection: React.FC = () => {
  return (
    <section id="plataformas" className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header Apple */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f5f7] border border-black/[0.05] text-[#1d1d1f] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#0071e3]" />
            Ecosistema de Software
          </div>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight font-['Space_Grotesk']">
            Nuestras Plataformas Propietarias
          </h2>
          <p className="mt-4 text-[#86868b] text-base sm:text-lg leading-relaxed">
            Sistemas completos en producción diseñados, arquitecturados y operados por <strong>Aurentric Platforms</strong>.
          </p>
        </div>

        {/* Platforms Showcase Cards Apple Style */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PLATFORMS_DATA.map((platform, idx) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="apple-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                {/* Header & Badges */}
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <span className="text-[11px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-[#f5f5f7] text-[#1d1d1f]">
                    {platform.category}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#34c759]/10 text-[#248a3d] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34c759]" />
                    {platform.badge}
                  </span>
                </div>

                {/* Platform Name & Tagline */}
                <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-[#1d1d1f] font-['Space_Grotesk'] tracking-tight">
                  {platform.name}
                </h3>
                <p className="mt-2 text-[#0071e3] font-medium text-sm sm:text-base">
                  {platform.tagline}
                </p>

                {/* Description */}
                <p className="mt-4 text-[#6e6e73] text-sm leading-relaxed">
                  {platform.description}
                </p>

                {/* Key Features List */}
                <div className="mt-6 space-y-2.5">
                  {platform.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1d1d1f]">
                      <CheckCircle2 className="w-4 h-4 text-[#0071e3] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Metrics Highlights Apple */}
                <div className="mt-8 grid grid-cols-2 gap-4 py-4 px-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.04]">
                  {platform.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className="flex flex-col">
                      <span className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] font-['Space_Grotesk'] flex items-center gap-1">
                        <TrendingUp className="w-4 h-4 text-[#0071e3]" />
                        {metric.value}
                      </span>
                      <span className="text-xs text-[#86868b] mt-0.5">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-6 border-t border-black/[0.06] flex items-center justify-between">
                <div className="text-xs text-[#86868b] font-mono">
                  {platform.url.replace('https://', '')}
                </div>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#1d1d1f] hover:bg-black transition-all duration-200 shadow-sm"
                >
                  <span>Ingresar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
