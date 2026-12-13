import React from 'react';
import { ProductSelector } from './ProductSelector';
import { FinishSelector } from './FinishSelector';
import { CameraControls } from './CameraControls';
import { 
  ArrowRight, 
  MessageSquare, 
  SlidersHorizontal
} from 'lucide-react';
import { BRAND_IDENTITY } from '../../data/radiantData';

export const ConfiguratorPanel = ({
  products,
  activeProduct,
  onSelectProduct,
  activeVariant,
  onSelectVariant,
  panelOpen,
  onPanelOpenChange,
  meshConfig,
  meshEnabled,
  onToggleMesh,
  finishes,
  activeFinish,
  onSelectFinish,
  cameraPresets,
  activeCameraPreset,
  onSelectCameraPreset,
  onEnquireSpec
}) => {
  // Construct direct WhatsApp link for this exact configuration
  const whatsappMsg = `*Enquiry from Radiant 3D Studio*%0A` +
    `*System:* ${encodeURIComponent(activeProduct.name)} (${activeProduct.profileCode})%0A` +
    `*Configuration:* ${encodeURIComponent(activeVariant?.label || 'Standard')}%0A` +
    `*Finish:* ${encodeURIComponent(activeFinish.name)} (${activeFinish.category})%0A` +
    `*Reinforcement:* ${encodeURIComponent(activeProduct.reinforcement)}%0A` +
    `*Acoustic Rating:* ${encodeURIComponent(activeProduct.acoustic)}%0A` +
    `*Dimensions:* ${encodeURIComponent(activeProduct.dimensionsDisplay)}%0A` +
    `Please share technical specifications and itemized BOQ quotation.`;

  const whatsappUrl = `https://wa.me/${BRAND_IDENTITY.contacts.whatsappNumber}?text=${whatsappMsg}`;

  return (
    <div className="glass-panel p-5 sm:p-7 rounded-2xl border-white/10 flex flex-col justify-between space-y-6">
      <div className="space-y-6">
        {/* Module Title Banner */}
        <div className="border-b border-white/10 pb-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-widest text-red-400 font-bold flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              ARCHITECTURAL CONFIGURATOR
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
            Configure Your System
          </h3>
          <p className="text-slate-400 text-xs font-light mt-1">
            Customize window profile type, surface texture, and visualize real-time hardware movement.
          </p>
        </div>

        {/* 1. Product Type & Panel/Track Selector */}
        <ProductSelector
          products={products}
          activeProduct={activeProduct}
          onSelectProduct={onSelectProduct}
          activeVariant={activeVariant}
          onSelectVariant={onSelectVariant}
        />

        {/* Independent Shutter / Panel Controls */}
        {activeVariant?.controls && activeVariant.controls.length > 0 && (
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                {activeProduct.id === 'casement' ? 'Independent Shutter Control' : 'Independent Track Control'}
              </span>
              {activeVariant.hasFixedCentre && (
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                  Centre Fixed
                </span>
              )}
            </div>
            <div className="space-y-2">
              {activeVariant.controls.map((ctrl) => {
                const val = panelOpen?.[ctrl.id] ?? ctrl.defaultValue ?? 0;
                const displayVal = activeProduct.id === 'casement'
                  ? `${Math.round(val * activeProduct.maxOpen)}°`
                  : `${Math.round(val * 100)}%`;
                return (
                  <div key={ctrl.id} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-300 font-medium">{ctrl.label}</span>
                      <span className="font-mono text-red-400">{displayVal}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={val}
                      onChange={(e) => onPanelOpenChange && onPanelOpenChange(ctrl.id, parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#E31B23]"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Optional Mosquito Mesh Toggle */}
        {meshConfig?.enabled && (
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                {meshConfig.label || 'Mosquito Mesh'}
              </span>
              <span className="text-[11px] text-slate-300">
                {meshEnabled ? 'Mesh Screen Added' : 'No Mesh'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onToggleMesh && onToggleMesh()}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                meshEnabled
                  ? 'bg-[#E31B23]/20 border-[#E31B23] text-white'
                  : 'bg-white/5 border-white/15 text-slate-300 hover:border-white/30'
              }`}
            >
              {meshEnabled ? 'Remove Mesh' : 'Add Mesh'}
            </button>
          </div>
        )}

        {/* 2. Finish & Material Selector */}
        <FinishSelector
          finishes={finishes}
          activeFinish={activeFinish}
          onSelectFinish={onSelectFinish}
        />

        {/* 3. Camera Viewpoint Presets */}
        <CameraControls
          presets={cameraPresets}
          activePreset={activeCameraPreset}
          onSelectPreset={onSelectCameraPreset}
        />

        {/* Technical Specification Matrix */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>Engineering Specs</span>
            <span className="text-white font-bold">{activeProduct.profileCode}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded-lg bg-black/30 border border-white/5">
              <span className="text-[10px] font-mono text-slate-500 block">PROFILE CORE</span>
              <span className="text-white font-semibold text-[11px]">{activeProduct.chambers}</span>
            </div>
            <div className="p-2 rounded-lg bg-black/30 border border-white/5">
              <span className="text-[10px] font-mono text-slate-500 block">REINFORCEMENT</span>
              <span className="text-white font-semibold text-[11px]">GI Steel (IS 277)</span>
            </div>
            <div className="p-2 rounded-lg bg-black/30 border border-white/5">
              <span className="text-[10px] font-mono text-slate-500 block">ACOUSTIC DAMPING</span>
              <span className="text-emerald-400 font-semibold text-[11px]">{activeProduct.acoustic.split(' ')[0]} {activeProduct.acoustic.split(' ')[1]} {activeProduct.acoustic.split(' ')[2]}</span>
            </div>
            <div className="p-2 rounded-lg bg-black/30 border border-white/5">
              <span className="text-[10px] font-mono text-slate-500 block">UV COLORFASTNESS</span>
              <span className="text-white font-semibold text-[11px]">25-Year Anti-Fade</span>
            </div>
          </div>
        </div>
      </div>

      {/* Enquiry CTAs Integrated with Existing Workflow */}
      <div className="pt-4 border-t border-white/10 space-y-2.5">
        <button
          onClick={() => onEnquireSpec(activeProduct, activeFinish)}
          className="w-full py-3.5 px-4 rounded-xl bg-[#E31B23] hover:bg-[#C4141B] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-950/40 group cursor-pointer"
        >
          <span>Request Quote with this Specification</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Chat on WhatsApp with Configured Spec</span>
        </a>
      </div>
    </div>
  );
};
