'use client';

import React from 'react';
import { STATS_DATA } from '../data/content';
import { motion } from 'framer-motion';

export const StatsSection: React.FC = () => {
  return (
    <section className="relative py-14 bg-[#f5f5f7] border-y border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS_DATA.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1d1d1f] tracking-tight font-['Space_Grotesk']">
                {item.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-semibold text-[#1d1d1f] tracking-normal">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs text-[#86868b] leading-tight">
                {item.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
