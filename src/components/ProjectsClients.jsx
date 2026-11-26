import React, { useState } from 'react';
import { 
  VERIFIED_PROJECTS, 
  KEY_REGIONAL_PROJECTS, 
  VERIFIED_CLIENTS 
} from '../data/radiantData';
import { 
  MapPin, 
  Maximize2
} from 'lucide-react';

export const ProjectsClients = () => {
  const [filter, setFilter] = useState('All'); // 'All', 'Completed', 'On Going'
  const [showClientBoard, setShowClientBoard] = useState(false);

  const filteredProjects = VERIFIED_PROJECTS.filter((p) => {
    if (filter === 'All') return true;
    return p.status.toLowerCase() === filter.toLowerCase();
  });

  return (
    <section id="projects" className="py-24 sm:py-32 relative bg-[#070D18] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">
              SHAPING SKYLINES WITH EXCELLENCE • BROCHURE PAGES 7, 8 & 9
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Our Marquee Projects <span className="text-gradient-red">& Execution Portfolio</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 font-light">
              Verified installations across metropolitan high-rises, commercial developments, and private luxury residences with certified glazing areas.
            </p>
          </div>

          {/* Project Status Filter Tabs */}
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10 self-start lg:self-end">
            {['All', 'Completed', 'On Going'].map((btn) => (
              <button
                key={btn}
                onClick={() => setFilter(btn)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  filter === btn
                    ? 'bg-[#E31B23] text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>

        {/* Marquee Projects Grid (Pages 8 & 9) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {filteredProjects.map((proj) => {
            const isCompleted = proj.status.toLowerCase() === 'completed';
            return (
              <div
                key={proj.id}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border-white/10 flex flex-col justify-between group"
              >
                <div>
                  {/* Project Image from Brochure */}
                  <div className="relative h-48 overflow-hidden bg-[#0A1322]">
                    <img
                      src={proj.image}
                      alt={`${proj.title} ${proj.city}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent opacity-80"></div>
                    
                    {/* Location Badge */}
                    <div className="absolute top-3 left-3 bg-[#050B14]/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-mono text-slate-200 border border-white/10 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#E31B23]" />
                      <span>{proj.city}</span>
                    </div>

                    {/* Status Badge */}
                    <div className={`absolute bottom-3 right-3 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono border flex items-center gap-1.5 ${
                      isCompleted 
                        ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/30' 
                        : 'bg-amber-950/80 text-amber-400 border-amber-500/30'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${isCompleted ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'}`}></span>
                      <span>{proj.status}</span>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="p-5">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-xs font-mono font-bold text-red-400">
                        {proj.area}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        {proj.brochureRef}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                      {proj.title}
                    </h3>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {proj.highlight}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span>{proj.category}</span>
                    <a href="#quote-section" className="text-red-400 hover:text-white transition-colors">
                      Inquire Specs →
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Regional Landmark Projects (Page 7) */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border-white/10 mb-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-red-400 block mb-1">
                A STRONG NETWORK ACROSS INDIA • BROCHURE PAGE 7
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Key Regional Landmark Projects
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-400 bg-white/5 px-3 py-1 rounded-lg border border-white/10">
              Delhi, Mumbai, Chennai, Lucknow, Coimbatore, Hyderabad
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {KEY_REGIONAL_PROJECTS.map((proj, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between hover:bg-white/[0.04] transition-colors"
              >
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {proj.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#E31B23]" />
                    <span>{proj.city}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">{proj.tag}</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded">
                  {proj.page}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Valuable Clients (Page 10) */}
        <div className="glass-panel p-8 sm:p-10 rounded-2xl border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider mb-2">
                OUR VALUABLE CLIENTS • BROCHURE PAGE 10
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Trusted by South India's Most Esteemed Institutions
              </h3>
            </div>

            <button
              onClick={() => setShowClientBoard(!showClientBoard)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold flex items-center gap-2 border border-white/10 transition-colors"
            >
              <span>{showClientBoard ? 'Hide Logo Board' : 'View Page 10 Logo Board'}</span>
              <Maximize2 className="w-3.5 h-3.5 text-red-400" />
            </button>
          </div>

          {/* Expandable Authentic Client Logos Page Scan from Page 10 */}
          {showClientBoard && (
            <div className="mb-10 p-3 rounded-xl bg-white border border-white/20 shadow-2xl">
              <img
                src="/assets/brochure-page-10.jpg"
                alt="Radiant Window Systems LLP Page 10 Valuable Clients Official Artwork"
                className="w-full h-auto object-contain rounded-lg"
              />
              <div className="text-center text-[11px] font-mono text-slate-600 pt-2">
                Source: Radiant Window Systems LLP Corporate Brochure Page 10 — Official Client Artwork
              </div>
            </div>
          )}

          {/* 16 Verified Client Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
            {VERIFIED_CLIENTS.map((client, cIdx) => (
              <div
                key={cIdx}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between hover:bg-white/[0.05] transition-colors"
              >
                <div>
                  <div className="text-sm font-bold text-white leading-snug">
                    {client.name}
                  </div>
                  <div className="text-[11px] text-red-400 font-medium mt-1">
                    {client.category}
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-white/5 text-[10px] font-mono text-slate-400">
                  {client.region}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
