import React from 'react';
import { 
  Factory, 
  Cpu, 
  ArrowRight 
} from 'lucide-react';

export const About = () => {
  const brandPartners = [
    { name: "ADITYA BIRLA", sub: "Building Solutions", role: "Material Consortium" },
    { name: "TOTALIS", sub: "By Hindalco++", role: "System Aluminium Architectural Alloy" },
    { name: "AKSHARA", sub: "Polymers", role: "High-UV Compound & Extrusion Technology" },
    { name: "AMAZE", sub: "uPVC Profiles", role: "Multi-Chamber Class A Fenestration" }
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative bg-[#050B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">
              WHO WE ARE • RADIANT WINDOW SYSTEMS LLP
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Transforming South Indian Skylines <br />
              <span className="text-gradient-red">With Precision Fenestration</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md font-light leading-relaxed">
            Proudly based in Bangalore, Hosur & Erode, Tamil Nadu. Transforming homes, commercial buildings, hospitals, industries, and institutions across South India since 2007.
          </p>
        </div>

        {/* Asymmetrical Editorial Composition: Narrative Card + Authentic Brochure Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Narrative & Capabilities (7 Cols) */}
          <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-2xl border-white/10 flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="border-l-2 border-[#E31B23] pl-4">
                <span className="text-xs font-mono uppercase tracking-widest text-red-400 block mb-1">
                  OUR PHILOSOPHY (BROCHURE PAGE 2)
                </span>
                <p className="text-lg sm:text-xl font-bold text-white italic">
                  “At Radiant Window Systems LLP, we don't just install windows — we open up new perspectives.”
                </p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Radiant Window Systems LLP is a trusted name in premium System-Aluminium & uPVC windows, doors, and false ceiling solutions. We specialize in delivering custom architectural systems that enhance energy efficiency, acoustics, aesthetics, and structural durability.
              </p>

              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Our in-house technical teams handle every phase with micron accuracy: from laser site survey and structural wind-load calculation to automated CNC miter fabrication, multi-point fusion welding, and certified installation.
              </p>

              {/* Verified Capability Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                  <div className="text-red-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Factory className="w-4 h-4" />
                    <span>In-House Fabrication</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Dual plants in Erode and Hosur with automated double-miter saws and 4-point profile welders.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                  <div className="text-blue-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" />
                    <span>Compound & Extrusion</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Extruded by Akshara Polymers (Chengalpattu) utilizing 100% virgin lead-free polymer compound.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                <span>Erode Collectorate Hub</span>
                <span>•</span>
                <span>Hosur Facility</span>
                <span>•</span>
                <span>Bangalore Studio</span>
              </div>
              <a
                href="#products"
                className="text-xs font-bold text-white hover:text-red-400 flex items-center gap-1 transition-colors uppercase tracking-wider"
              >
                <span>View Products Spectrum</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Authentic Page 2 Artwork & Brand Matrix (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Visual Image Card from Brochure Page 2 */}
            <div className="glass-panel p-2 rounded-2xl border-white/10 relative overflow-hidden group">
              <div className="h-64 sm:h-72 rounded-xl overflow-hidden relative bg-white/5 flex items-center justify-center">
                <img
                  src="/assets/about-architecture.jpg"
                  alt="Radiant Window Systems LLP Page 2 Corporate Architecture & Who We Are"
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent opacity-80 pointer-events-none"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 block mb-1">
                    RADIANT WINDOW SYSTEMS LLP
                  </span>
                  <div className="text-white font-bold text-sm">
                    Verified Brand Presentation & Technical Associations
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Material & Alloy Partners Grid */}
            <div className="glass-panel p-6 rounded-2xl border-white/10 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Official Material Associations (Page 2)
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {brandPartners.map((partner, pIdx) => (
                  <div key={pIdx} className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                    <span className="text-xs font-extrabold text-white block">
                      {partner.name}
                    </span>
                    <span className="text-[10px] text-red-400 font-medium block">
                      {partner.sub}
                    </span>
                    <span className="text-[9px] text-slate-400 block mt-0.5 leading-tight">
                      {partner.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
