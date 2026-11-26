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
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
              Interactive 3D Engine
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
            Configure Your System
          </h3>
          <p className="text-slate-400 text-xs font-light mt-1">
            Customize window profile type, surface texture, and visualize real-time hardware movement.
          </p>
        </div>

        {/* 1. Product Type Selector */}
        <ProductSelector
          products={products}
          activeProduct={activeProduct}
          onSelectProduct={onSelectProduct}
        />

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
