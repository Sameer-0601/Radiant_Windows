import React from 'react';
import { VERIFIED_STATS } from '../data/radiantData';

export const TrustStats = () => {
  return (
    <section className="relative -mt-8 sm:-mt-12 z-20 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border-white/10 shadow-2xl backdrop-blur-xl">
        
        {/* Editorial 5-Column Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {VERIFIED_STATS.map((stat, idx) => (
            <div 
              key={idx}
              className={`flex flex-col items-start ${idx > 0 ? 'pt-4 lg:pt-0 lg:pl-6' : ''}`}
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight flex items-baseline">
                <span>{stat.value}</span>
                {stat.value.includes('+') && (
                  <span className="text-[#E31B23] text-2xl font-bold ml-0.5">+</span>
                )}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-200 mt-1 uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>

        {/* Source Page Citation Footnote */}
        <div className="mt-6 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10px] text-slate-500 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>VERIFIED FACTUAL METRICS • RADIANT BROCHURE (PAGES 1 & 7)</span>
          </div>
          <span>Extrusion Partner: AKSHARA POLYMERSS • Totalis by HINDALCO++</span>
        </div>

      </div>
    </section>
  );
};
