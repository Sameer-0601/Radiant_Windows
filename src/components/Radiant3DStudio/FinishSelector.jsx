import React, { useState } from 'react';
import { Palette, ShieldCheck, Check } from 'lucide-react';

export const FinishSelector = ({ finishes, activeFinish, onSelectFinish }) => {
  const [activeTab, setActiveTab] = useState('asa');

  const filteredFinishes = finishes.filter((f) => 
    activeTab === 'asa' ? f.tab === 'asa' : f.tab === 'solid'
  );

  return (
    <div className="space-y-4">
      {/* Header and Tab Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5 text-[#E31B23]" />
          <span>Surface Finish & Texture</span>
        </span>

        {/* Tab switch */}
        <div className="inline-flex rounded-lg bg-black/40 p-1 border border-white/10 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('asa')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold transition-all ${
              activeTab === 'asa'
                ? 'bg-[#E31B23] text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ASA Textured (6)
          </button>
          <button
            onClick={() => setActiveTab('solid')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold transition-all ${
              activeTab === 'solid'
                ? 'bg-[#E31B23] text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Solid (1)
          </button>
        </div>
      </div>

      {/* Swatch Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {filteredFinishes.map((item) => {
          const isSelected = activeFinish.id === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectFinish(item)}
              className={`group p-2.5 rounded-xl text-left transition-all duration-300 relative border flex flex-col justify-between h-24 overflow-hidden ${
                isSelected
                  ? 'border-[#E31B23] ring-2 ring-[#E31B23]/40 shadow-lg shadow-red-950/30'
                  : 'border-white/10 hover:border-white/30'
              }`}
              style={{ background: item.gradient || item.hex }}
            >
              <div className="relative z-10 flex justify-between items-start w-full">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.hex }} />
                {isSelected && (
                  <span className="w-4 h-4 rounded-full bg-[#E31B23] text-white flex items-center justify-center text-[9px] shadow-md">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
              </div>

              <div className="relative z-10 bg-[#050B14]/85 backdrop-blur-md px-2 py-1 rounded-md text-white font-bold text-xs mt-auto w-full flex items-center justify-between">
                <span>{item.name}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Finish Insight Card */}
      <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-xs">
            {activeFinish.name} • {activeFinish.category}
          </span>
          <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            25-Yr Anti-Fading
          </span>
        </div>
        <p className="text-[11px] text-slate-300 leading-relaxed font-light">
          {activeFinish.description}
        </p>
      </div>
    </div>
  );
};
