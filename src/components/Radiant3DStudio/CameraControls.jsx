import React from 'react';
import { Camera } from 'lucide-react';

export const CameraControls = ({ presets, activePreset, onSelectPreset }) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Camera className="w-3.5 h-3.5 text-[#E31B23]" />
          <span>Camera Viewpoints</span>
        </span>
        <span className="text-[11px] font-mono text-slate-500">
          360° Studio
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {presets.map((preset) => {
          const isActive = activePreset.id === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`px-2.5 py-2 rounded-lg text-xs font-mono transition-all duration-200 border text-center ${
                isActive
                  ? 'bg-[#E31B23] text-white border-[#E31B23] font-bold shadow-md shadow-red-950/30'
                  : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
