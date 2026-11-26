import React, { useState, useCallback } from 'react';
import { PRODUCTS_3D, FINISHES_3D, CAMERA_PRESETS } from './configuratorData';
import { WindowViewer } from './WindowViewer';
import { ConfiguratorPanel } from './ConfiguratorPanel';
import { Box, Sparkles, ShieldCheck } from 'lucide-react';
import './radiant3d.css';

export const Radiant3DStudio = () => {
  const [activeProduct, setActiveProduct] = useState(PRODUCTS_3D[0]);
  const [activeFinish, setActiveFinish] = useState(FINISHES_3D[0]);
  const [openProgress, setOpenProgress] = useState(0.25);
  const [activeCameraPreset, setActiveCameraPreset] = useState(CAMERA_PRESETS[0]);
  const [isAutoRotate, setIsAutoRotate] = useState(false);

  // Switch product and reset open progress to default
  const handleSelectProduct = useCallback((product) => {
    setActiveProduct(product);
    setOpenProgress(product.defaultOpen / product.maxOpen);
  }, []);

  // Switch finish
  const handleSelectFinish = useCallback((finish) => {
    setActiveFinish(finish);
  }, []);

  // Handle open progress slider
  const handleOpenProgressChange = useCallback((val) => {
    setOpenProgress(val);
  }, []);

  // Camera preset selection
  const handleSelectCameraPreset = useCallback((preset) => {
    setActiveCameraPreset(preset);
    setIsAutoRotate(false);
  }, []);

  // Toggle turntable auto-rotation
  const handleToggleAutoRotate = useCallback(() => {
    setIsAutoRotate((prev) => !prev);
  }, []);

  // Reset view to default perspective
  const handleResetView = useCallback(() => {
    setActiveCameraPreset(CAMERA_PRESETS[0]);
    setIsAutoRotate(false);
  }, []);

  // Seamless Enquiry Integration
  const handleEnquireSpec = useCallback((product, finish) => {
    // 1. Dispatch custom event for quote form integration
    const specMessage = `Configured in Radiant 3D Studio:\n• System: ${product.name} (${product.profileCode})\n• Finish: ${finish.name} (${finish.category})\n• Reinforcement: ${product.reinforcement}\n• Acoustic: ${product.acoustic}\n• Dimensions: ${product.dimensionsDisplay}`;

    window.dispatchEvent(
      new CustomEvent('radiant:configureSpec', {
        detail: {
          systemPreference: 'uPVC Systems (AMAZE by Akshara)',
          message: specMessage
        }
      })
    );

    // 2. Smoothly scroll to the quote form
    const quoteEl = document.getElementById('quote-section');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <section id="finishes" className="py-24 sm:py-32 relative bg-[#070D18] border-t border-white/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">
              <Box className="w-3.5 h-3.5" />
              <span>RADIANT 3D STUDIO • INTERACTIVE ARCHITECTURAL CONFIGURATOR</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Design & Configure in <span className="text-gradient-red">Real-Time 3D</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 font-light leading-relaxed">
              Explore 360° architectural models of our flagship AMAZE Casement and Sliding systems. Test operable hinged and sliding mechanisms, inspect genuine ASA woodgrain textures, and prepare custom BOQ specs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>25-Yr Anti-Fading ASA Warranty</span>
            </span>
            <span className="text-xs font-mono text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>WebGL Hardware Accelerated</span>
            </span>
          </div>
        </div>

        {/* Studio Layout: 3D Viewer (7 Cols) + Configurator Panel (5 Cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: 3D Studio Canvas & Controls (7 Cols) */}
          <div className="lg:col-span-7">
            <WindowViewer
              product={activeProduct}
              finish={activeFinish}
              openProgress={openProgress}
              onOpenProgressChange={handleOpenProgressChange}
              cameraPreset={activeCameraPreset}
              isAutoRotate={isAutoRotate}
              onToggleAutoRotate={handleToggleAutoRotate}
              onResetView={handleResetView}
            />

            {/* Hardware Mechanism Guidance Note */}
            <div className="mt-4 p-4 rounded-xl glass-panel border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="text-slate-400">
                <strong className="text-white font-medium">Mechanism:</strong> {activeProduct.mechanismDescription}
              </div>
              <div className="text-red-400 font-mono text-[11px] shrink-0">
                100% Lead-Free Multi-Chamber Core
              </div>
            </div>
          </div>

          {/* Right Column: Customization Controls & Specifications (5 Cols) */}
          <div className="lg:col-span-5">
            <ConfiguratorPanel
              products={PRODUCTS_3D}
              activeProduct={activeProduct}
              onSelectProduct={handleSelectProduct}
              finishes={FINISHES_3D}
              activeFinish={activeFinish}
              onSelectFinish={handleSelectFinish}
              cameraPresets={CAMERA_PRESETS}
              activeCameraPreset={activeCameraPreset}
              onSelectCameraPreset={handleSelectCameraPreset}
              onEnquireSpec={handleEnquireSpec}
            />
          </div>

        </div>

      </div>
    </section>
  );
};
