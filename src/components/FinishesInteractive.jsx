import React, { useState } from 'react';
import { FINISHES_DATA } from '../data/radiantData';
import { 
  Sun, 
  ShieldCheck 
} from 'lucide-react';

export const FinishesInteractive = () => {
  const [finishTab, setFinishTab] = useState('asa'); // 'asa' or 'solid'
  const [selectedAsa, setSelectedAsa] = useState(FINISHES_DATA.asaColours[0]);
  const [selectedSolid, setSelectedSolid] = useState(FINISHES_DATA.solidColours[0]);

  const activeFinish = finishTab === 'asa' ? selectedAsa : selectedSolid;

  return (
    <section id="finishes" className="py-24 sm:py-32 relative bg-[#070D18] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">
              COLOURS & TEXTURES • BROCHURE PAGES 4, 5 & 8
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Colours & Finishes <span className="text-gradient-red">Powered by ASA Technology</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 font-light">
              High-weatherability Acrylonitrile Styrene Acrylate (ASA) co-extrusion and authentic wood foils engineered with 25-Year Anti-Fading Warranty.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1.5 rounded-lg">
              25 Year Warranty (UV Protected)
            </span>
          </div>
        </div>

        {/* Tab Toggle: ASA Textured vs Solid Colours */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setFinishTab('asa')}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
              finishTab === 'asa'
                ? 'bg-[#E31B23] text-white shadow-lg shadow-red-950/40'
                : 'glass-panel text-slate-300 hover:text-white'
            }`}
          >
            ASA Textured Colours (6 Shades)
          </button>

          <button
            onClick={() => setFinishTab('solid')}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
              finishTab === 'solid'
                ? 'bg-[#E31B23] text-white shadow-lg shadow-red-950/40'
                : 'glass-panel text-slate-300 hover:text-white'
            }`}
          >
            Solid Architectural Colours (5 Shades)
          </button>
        </div>

        {/* Interactive Finishes Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Swatches Grid (5 Cols) */}
          <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-2xl border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {finishTab === 'asa' ? 'ASA Technology Woodgrain Palette' : 'Solid Co-extruded Palette'}
                </span>
                <span className="text-[11px] font-mono text-red-400">
                  Tap to Preview
                </span>
              </div>

              {/* Swatch List */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {finishTab === 'asa' ? (
                  FINISHES_DATA.asaColours.map((item) => {
                    const isSelected = selectedAsa.id === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setSelectedAsa(item)}
                        className={`p-3 rounded-xl text-left transition-all duration-200 border flex flex-col justify-between h-28 relative overflow-hidden ${
                          isSelected
                            ? 'border-[#E31B23] ring-2 ring-[#E31B23]/40'
                            : 'border-white/10 hover:border-white/20'
                        }`}
                        style={{ background: item.gradient || item.hex }}
                      >
                        <div className="relative z-10 flex justify-between items-start w-full">
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-[#E31B23] text-white flex items-center justify-center text-[10px] shadow">
                              ✓
                            </span>
                          )}
                        </div>
                        <div className="relative z-10 bg-[#050B14]/85 backdrop-blur-md px-2 py-1 rounded text-white font-bold text-xs mt-auto w-full">
                          {item.name}
                        </div>
                      </button>
                    );
                  })
                ) : (
                  FINISHES_DATA.solidColours.map((item) => {
                    const isSelected = selectedSolid.id === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setSelectedSolid(item)}
                        className={`p-3 rounded-xl text-left transition-all duration-200 border flex flex-col justify-between h-28 relative overflow-hidden ${
                          isSelected
                            ? 'border-[#E31B23] ring-2 ring-[#E31B23]/40'
                            : 'border-white/10 hover:border-white/20'
                        }`}
                        style={{ backgroundColor: item.hex }}
                      >
                        <div className="relative z-10 flex justify-between items-start w-full">
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-[#E31B23] text-white flex items-center justify-center text-[10px] shadow">
                              ✓
                            </span>
                          )}
                        </div>
                        <div className="relative z-10 bg-[#050B14]/85 backdrop-blur-md px-2 py-1 rounded text-white font-bold text-xs mt-auto w-full">
                          {item.name}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Performance Credentials Note */}
            <div className="mt-8 pt-6 border-t border-white/10 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Sun className="w-4 h-4 text-[#E31B23]" />
                <span>Zero yellowing under tropical 45°C+ South Indian sun.</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#E31B23]" />
                <span>25-Year Warranty on structural bond & UV colorfastness.</span>
              </div>
            </div>

          </div>

          {/* Interactive Architectural Visualizer Preview (7 Cols) */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl border-white/10 flex flex-col justify-between relative overflow-hidden">
            
            <div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 block">
                    ACTIVE ARCHITECTURAL SURFACE
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {activeFinish.name}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
                  {finishTab === 'asa' ? 'ASA Technology' : 'Solid Extrusion'}
                </span>
              </div>

              {/* Simulated Window Preview with Authentic Photo and Texture Tint */}
              <div className="relative rounded-2xl overflow-hidden border-4 p-4 shadow-2xl transition-all duration-500 bg-[#0A1322]"
                style={{
                  borderColor: activeFinish.hex,
                  background: activeFinish.gradient || activeFinish.hex
                }}
              >
                <div className="relative rounded-xl overflow-hidden h-[340px] sm:h-[380px] bg-[#050B14]">
                  <img
                    src="/assets/colour-window.jpg"
                    alt={`Radiant Window Systems LLP finish preview ${activeFinish.name}`}
                    className="w-full h-full object-contain p-2 object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent opacity-80"></div>

                  {/* Dynamic Floating Finish Spec Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-panel border-white/15 backdrop-blur-md">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div>
                        <div className="text-white font-bold text-sm">
                          Selected Finish: {activeFinish.name}
                        </div>
                        <p className="text-xs text-slate-300 mt-0.5">
                          {activeFinish.description || activeFinish.desc || "High-performance UV-resistant compound formulation."}
                        </p>
                      </div>
                      <a
                        href="#quote-section"
                        className="shrink-0 px-3.5 py-1.5 rounded-lg bg-[#E31B23] text-white text-xs font-semibold hover:bg-[#C4141B] transition-colors"
                      >
                        Request Sample Swatch
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Technical Source Tag */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>Source: Radiant Brochure Pages 4–5 & AMAZE Page 8</span>
              <span>100% Lead Free & RERA Approved</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
