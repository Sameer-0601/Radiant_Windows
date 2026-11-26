import React from 'react';
import { WHY_RADIANT_CREDENTIALS, VERIFIED_CERTIFICATIONS } from '../data/radiantData';
import { 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  Leaf, 
  Sparkles, 
  Ruler, 
  Palette, 
  Wrench
} from 'lucide-react';

export const WhyRadiant = () => {
  const iconMap = {
    "01": Building2,
    "02": ShieldCheck,
    "03": CheckCircle2,
    "04": Leaf,
    "05": Sparkles,
    "06": Ruler,
    "07": Palette,
    "08": Wrench
  };

  return (
    <section id="why-radiant" className="py-24 sm:py-32 relative bg-[#050B14] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">
              WHY RADIANT WINDOW SYSTEMS LLP • BROCHURE PAGE 6
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Pioneering Credentials <span className="text-gradient-red">& Certified Quality</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 font-light">
              8 verifiable manufacturing differentiators established since 2007, backed by 16 international certifications.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-300 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
              16 International Certificates Holding Brand
            </span>
          </div>
        </div>

        {/* 8 Differentiators Editorial Grid (Varied Asymmetric Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {WHY_RADIANT_CREDENTIALS.map((cred) => {
            const IconComponent = iconMap[cred.num] || ShieldCheck;
            return (
              <div
                key={cred.num}
                className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between border-white/10 relative overflow-hidden group"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-red-400 group-hover:text-white group-hover:bg-[#E31B23] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-2xl font-extrabold text-[#E31B23]">
                      {cred.highlight}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug">
                    {cred.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {cred.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>STANDARD #{cred.num}</span>
                  <span className="text-emerald-400">VERIFIED</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verified Institutional Certifications Banner from Page 6 */}
        <div className="glass-panel p-8 rounded-2xl border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-red-400 block mb-1">
              INDEPENDENT TESTING & COMPLIANCE (BROCHURE PAGE 6)
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Recognized by Global Standards & Testing Bodies
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {VERIFIED_CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center flex flex-col justify-between hover:bg-white/[0.05] transition-colors"
              >
                <div>
                  <div className="text-sm font-extrabold text-white font-mono mb-1">
                    {cert.code}
                  </div>
                  <div className="text-xs font-bold text-slate-300 leading-tight">
                    {cert.title}
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 mt-2 leading-tight">
                  {cert.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
