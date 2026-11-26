import React, { useState } from 'react';
import { AMAZE_CATALOG_SYSTEMS } from '../data/radiantData';
import { 
  Layers, 
  Maximize2, 
  X, 
  Ruler, 
  FileText
} from 'lucide-react';

export const UpvcTechnicalCatalog = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [activeProfileIdx, setActiveProfileIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentSystem = AMAZE_CATALOG_SYSTEMS[activeTab];
  const activeProfile = currentSystem.profiles[activeProfileIdx] || currentSystem.profiles[0];

  return (
    <section id="upvc-systems" className="py-24 sm:py-32 relative bg-[#050B14] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">
              TECHNICAL REPOSITORY • AMAZE BY AKSHARA POLYMERS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              uPVC Profile Systems <span className="text-gradient-red">& Engineering Drawings</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 font-light">
              Authentic architectural CAD profiles, dimensions, and chamber cross-sections mapped directly from the AMAZE technical catalogue. No fabricated dimensions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-300 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
              DIN 16830 / IS 277 Reinforcements
            </span>
          </div>
        </div>

        {/* 5 Technical Tabs */}
        <div className="flex overflow-x-auto pb-3 gap-2.5 mb-10 no-scrollbar border-b border-white/10">
          {AMAZE_CATALOG_SYSTEMS.map((sys, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={sys.id}
                onClick={() => {
                  setActiveTab(idx);
                  setActiveProfileIdx(0);
                }}
                className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 flex items-center gap-2.5 ${
                  isActive
                    ? 'bg-[#E31B23] text-white shadow-lg shadow-red-950/40 border border-red-500/50'
                    : 'bg-white/[0.03] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                <Layers className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{sys.title}</span>
              </button>
            );
          })}
        </div>

        {/* System Overview Strip */}
        <div className="glass-panel p-5 sm:p-6 rounded-2xl mb-8 border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-mono text-red-400 mb-1">
              <span>{currentSystem.pageRef}</span>
              <span>•</span>
              <span className="text-white font-semibold">{currentSystem.systemSpec}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-4xl leading-relaxed">
              {currentSystem.overview}
            </p>
          </div>

          <a
            href="#quote-section"
            className="shrink-0 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-mono border border-white/10 flex items-center gap-2 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#E31B23]" />
            <span>Request Profile Samples</span>
          </a>
        </div>

        {/* Two-Column Workspace: Left Authentic Drawing Scanner + Right Profile Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Authentic AMAZE Drawing Preview (7 Cols) */}
          <div className="lg:col-span-7 glass-panel p-4 sm:p-6 rounded-2xl border-white/10 space-y-4">
            
            <div className="flex justify-between items-center text-xs text-slate-400 font-mono pb-2 border-b border-white/10">
              <span className="flex items-center gap-1.5 text-slate-200">
                <Ruler className="w-4 h-4 text-[#E31B23]" />
                Original Millimeter Profile Drawing ({currentSystem.pageRef})
              </span>
              <button
                onClick={() => setLightboxOpen(true)}
                className="flex items-center gap-1 text-red-400 hover:text-white transition-colors"
                title="Inspect in Fullscreen"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Click to Enlarge</span>
              </button>
            </div>

            {/* Catalogue Drawing Image with Click-to-Enlarge */}
            <div 
              onClick={() => setLightboxOpen(true)}
              className="relative rounded-xl overflow-hidden bg-white p-2 sm:p-4 cursor-pointer group shadow-2xl transition-all hover:ring-2 hover:ring-[#E31B23]/50"
            >
              <img
                src={currentSystem.catalogueImg}
                alt={`${currentSystem.title} AMAZE Catalogue Technical Drawing`}
                className="w-full h-[400px] sm:h-[480px] object-contain object-center group-hover:scale-[1.02] transition-transform duration-300"
              />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-4 right-4 bg-[#050B14]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 text-[11px] font-mono text-white flex items-center gap-1.5">
                <Maximize2 className="w-3 h-3 text-[#E31B23]" />
                <span>Zoom Technical Diagram</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-2">
              <span>Extruded by AKSHARA POLYMERSS</span>
              <span>100% Virgin Lead-Free Polymer</span>
            </div>

          </div>

          {/* Right Column: Profile Specs & Selector (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Select Profile Section ({currentSystem.profiles.length} items):
            </div>

            {/* Scrollable Profiles List */}
            <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1 no-scrollbar">
              {currentSystem.profiles.map((prof, pIdx) => {
                const isSelected = activeProfileIdx === pIdx;
                return (
                  <button
                    key={prof.code}
                    onClick={() => setActiveProfileIdx(pIdx)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-200 border flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-[#0E1A30] border-[#E31B23] shadow-lg shadow-red-950/30'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs font-bold text-red-400 bg-red-950/40 px-2 py-0.5 rounded border border-red-800/40">
                        {prof.code}
                      </span>
                      <span className="text-[11px] font-mono text-slate-300">
                        {prof.dims}
                      </span>
                    </div>

                    <div className="text-sm font-bold text-white">
                      {prof.name}
                    </div>

                    <div className="text-xs text-slate-400 leading-snug">
                      {prof.role}
                    </div>

                    {prof.rebate && (
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                        Feature / Rebate: <span className="text-slate-300">{prof.rebate}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Profile Highlight Box */}
            <div className="glass-panel p-4 rounded-xl border-white/15 bg-[#0A1322]">
              <div className="text-[11px] font-mono text-red-400 uppercase tracking-widest mb-1">
                Selected Profile Code
              </div>
              <div className="text-lg font-bold text-white flex items-center justify-between">
                <span>{activeProfile.name}</span>
                <span className="font-mono text-[#E31B23] text-sm">{activeProfile.code}</span>
              </div>
              <div className="mt-2 text-xs text-slate-300 font-mono flex items-center justify-between border-t border-white/10 pt-2">
                <span>Dimensions: {activeProfile.dims}</span>
                <a
                  href="#quote-section"
                  className="text-red-400 hover:text-white transition-colors"
                >
                  Quote this code →
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Accessible Fullscreen Technical Drawing Lightbox Modal */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-[#02050B]/95 backdrop-blur-xl flex flex-col p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="flex justify-between items-center text-white pb-4 border-b border-white/10 max-w-6xl mx-auto w-full">
            <div>
              <span className="text-xs font-mono text-red-400 uppercase">AMAZE High-Resolution Drawing Scan</span>
              <h3 className="text-lg font-bold">{currentSystem.title} — {currentSystem.pageRef}</h3>
            </div>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close drawing viewer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div 
            className="flex-1 flex items-center justify-center p-4 overflow-auto max-w-6xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentSystem.catalogueImg}
              alt={`${currentSystem.title} Full Technical Drawing`}
              className="max-h-[80vh] w-auto object-contain rounded-lg shadow-2xl bg-white p-4"
            />
          </div>

          <div className="text-center text-xs font-mono text-slate-400 pt-2 border-t border-white/10 max-w-6xl mx-auto w-full">
            Press ESC or click anywhere outside to close drawing viewer. Authentic unedited technical drawing from Amaze Profile UPVC catalogue.
          </div>
        </div>
      )}

    </section>
  );
};
