import React, { useState } from 'react';
import { PRODUCTS_SERVICES } from '../data/radiantData';
import { 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

export const ProductsServices = () => {
  const [activeProduct, setActiveProduct] = useState(0);

  const selected = PRODUCTS_SERVICES[activeProduct];

  return (
    <section id="products" className="py-24 sm:py-32 relative bg-[#070D18] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">
              OUR PRODUCTS & SERVICES • BROCHURE PAGE 3
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Architectural Systems <span className="text-gradient-red">& Turnkey Execution</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 font-light">
              End-to-end architectural fenestration manufactured to exact millimeter site surveys and high-wind tropical resistance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-400 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
              5 Core Specializations
            </span>
          </div>
        </div>

        {/* 5 Interactive Product Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {PRODUCTS_SERVICES.map((prod, idx) => {
            const isActive = activeProduct === idx;
            return (
              <button
                key={prod.id}
                onClick={() => setActiveProduct(idx)}
                className={`p-4 rounded-xl text-left transition-all duration-300 border flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#0E1A30] border-[#E31B23] shadow-lg shadow-red-950/30'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-xs font-mono font-bold ${isActive ? 'text-[#E31B23]' : 'text-slate-500'}`}>
                    SYSTEM {prod.index}
                  </span>
                  {isActive && <div className="w-2 h-2 rounded-full bg-[#E31B23]"></div>}
                </div>
                <h3 className="text-sm font-bold text-white leading-tight">
                  {prod.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Featured Product Architectural Detail Showcase */}
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border-white/10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Specs & Narrative (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-block text-[11px] font-mono uppercase tracking-wider text-red-400 bg-red-950/30 px-2.5 py-0.5 rounded border border-red-800/40 mb-2">
                  {selected.subtitle}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {selected.title}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                  {selected.description}
                </p>
              </div>

              {/* Technical Configurations List */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                  {selected.id === 'false-ceiling' ? 'System Features & Engineering Highlights:' : 'Configuration Options (Brochure Page 3):'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selected.specs.map((item, sIdx) => (
                    <div 
                      key={sIdx} 
                      className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex items-start gap-2.5 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E31B23] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                <a
                  href="#quote-section"
                  className="px-6 py-3 rounded-xl bg-[#E31B23] hover:bg-[#C4141B] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-red-950/40 border border-red-500/40 flex items-center gap-2"
                >
                  <span>Request Project Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                {selected.id === 'upvc-systems' && (
                  <a
                    href="#upvc-systems"
                    className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-wider transition-colors border border-white/10 flex items-center gap-2"
                  >
                    <span>View AMAZE Drawings</span>
                  </a>
                )}

                <span className="text-[11px] font-mono text-slate-500 ml-auto">
                  Source: {selected.brochureRef}
                </span>
              </div>

            </div>

            {/* Right Architectural Brochure Image (5 Cols) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-[#0A1322] group">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-80 sm:h-96 object-contain p-2 object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent opacity-80"></div>
                
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-[#050B14]/80 backdrop-blur-md border border-white/10 flex justify-between items-center text-xs">
                  <div>
                    <span className="text-[10px] font-mono text-red-400 block">BROCHURE REFERENCE</span>
                    <span className="text-white font-bold">{selected.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Class A Standard</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
