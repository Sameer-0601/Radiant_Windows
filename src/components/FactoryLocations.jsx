import React from 'react';
import { BRAND_IDENTITY } from '../data/radiantData';
import { 
  MapPin, 
  Phone, 
  Factory, 
  ExternalLink 
} from 'lucide-react';

export const FactoryLocations = () => {
  return (
    <section id="factories" className="py-24 sm:py-32 relative bg-[#050B14] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">
            PHYSICAL INFRASTRUCTURE • BROCHURE PAGE 11
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Fabrication Plants <span className="text-gradient-red">& Manufacturing Units</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-light">
            Directly operated fabrication plants equipped with automated miter saws, 4-point welding, and certified installation teams across Tamil Nadu and South India.
          </p>
        </div>

        {/* 2 Verified Factory Plants Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {BRAND_IDENTITY.factories.map((fac) => (
            <div
              key={fac.id}
              className="glass-panel glass-panel-hover p-8 rounded-2xl border-white/10 flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-red-400 bg-[#E31B23]/10 border border-[#E31B23]/30 px-3 py-1 rounded-md">
                    FACTORY {fac.number}
                  </span>
                  <Factory className="w-5 h-5 text-slate-400" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {fac.title}
                </h3>

                <p className="text-xs text-red-400 font-medium mb-4">
                  {fac.type}
                </p>

                <div className="space-y-3 text-xs sm:text-sm text-slate-300 pt-2 border-t border-white/5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#E31B23] shrink-0 mt-0.5" />
                    <span>{fac.address}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#E31B23] shrink-0" />
                    <a 
                      href={`tel:${BRAND_IDENTITY.contacts.phoneCallable}`} 
                      className="hover:text-white transition-colors font-mono"
                    >
                      {fac.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Source: {fac.source}</span>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fac.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>Open Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Extrusion Manufacturing Partner Box (Akshara Polymers Chengalpattu) */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border-white/10 bg-[#070E1A]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                PROFILES EXTRUSION & COMPOUND FORMULATION PARTNER
              </span>
              <h4 className="text-lg sm:text-xl font-bold text-white">
                {BRAND_IDENTITY.extrusionPartner.name} — {BRAND_IDENTITY.extrusionPartner.brand}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300">
                {BRAND_IDENTITY.extrusionPartner.address}
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono text-slate-400">
                <span>Email: {BRAND_IDENTITY.extrusionPartner.email}</span>
                <span>•</span>
                <span>Web: {BRAND_IDENTITY.extrusionPartner.website}</span>
                <span>•</span>
                <span className="text-emerald-400">Make in India • 25-Year Warranty</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <a
                href={BRAND_IDENTITY.contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center px-4 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Connect on WhatsApp
              </a>
              <a
                href="#quote-section"
                className="w-full text-center px-4 py-3 rounded-xl bg-[#E31B23] hover:bg-[#C4141B] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Schedule Factory Visit
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
