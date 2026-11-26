import React from 'react';
import { BRAND_IDENTITY } from '../data/radiantData';
import { 
  Phone, 
  Mail, 
  ArrowUp, 
  MessageSquare
} from 'lucide-react';
import { InstagramIcon } from './Icons';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#03060C] border-t border-white/10 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          
          {/* Col 1 & 2: Brand Heritage & Core Profile */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Logo Emblem */}
            <div className="flex items-center gap-3">
              <div className="h-12 w-auto p-1.5 bg-white rounded-lg shadow-md flex items-center justify-center shrink-0">
                <img 
                  src="/images/radiant-window-systems-logo.jpg" 
                  alt="Radiant Window Systems LLP Official Logo" 
                  className="h-full w-auto object-contain" 
                />
              </div>

              <div>
                <span className="text-base font-extrabold tracking-tight flex items-center gap-1.5">
                  <span className="text-white">RADIANT</span>
                  <span className="text-[#E31B23]">WINDOW</span>
                  <span className="text-white">SYSTEMS</span>
                  <span className="text-[#E31B23]">LLP</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-slate-400 font-mono">
                  System Aluminium & uPVC Windows & Doors • Est. 2007
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              South India's trusted manufacturer of precision-engineered System Aluminium and tropicalized uPVC window & door systems powered by AMAZE by Akshara multi-chamber extrusions.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300">
                1st in Erode
              </span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300">
                16 Certifications
              </span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300">
                100% Lead Free
              </span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-emerald-400">
                RERA Approved
              </span>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={BRAND_IDENTITY.contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp: +91 9944663943</span>
              </a>
            </div>
          </div>

          {/* Col 3: Systems & Profiles */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-mono">
              AMAZE Systems (CAD)
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#upvc-systems" className="hover:text-white transition-colors">AZ01-WHG Casement Frame</a></li>
              <li><a href="#upvc-systems" className="hover:text-white transition-colors">AZ05-WHG Casement Sash</a></li>
              <li><a href="#upvc-systems" className="hover:text-white transition-colors">AZ11-WH 2-Track Sliding</a></li>
              <li><a href="#upvc-systems" className="hover:text-white transition-colors">AZ12-WH 3-Track Sliding</a></li>
              <li><a href="#upvc-systems" className="hover:text-white transition-colors">AZ66-WH Round Bay Pole</a></li>
              <li><a href="#upvc-systems" className="hover:text-white transition-colors">AR01-AR66 GI Reinforcements</a></li>
            </ul>
          </div>

          {/* Col 4: Finishes & Products */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-mono">
              ASA Finishes & Spectrum
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#finishes" className="hover:text-white transition-colors">Golden Oak ASA Woodgrain</a></li>
              <li><a href="#finishes" className="hover:text-white transition-colors">Dark Oak & Walnut</a></li>
              <li><a href="#finishes" className="hover:text-white transition-colors">Mahagony & Shadow Black</a></li>
              <li><a href="#finishes" className="hover:text-white transition-colors">Architectural Pure White</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">System Aluminium Slimline</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Glass Façade Glazing</a></li>
            </ul>
          </div>

          {/* Col 5: Verified Factories & Contacts */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-mono">
              Brochure Contacts
            </h4>
            
            <div className="space-y-2 text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E31B23]" />
                <a href={`tel:${BRAND_IDENTITY.contacts.phoneCallable}`} className="hover:text-white font-mono">
                  {BRAND_IDENTITY.contacts.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                <a href={`mailto:${BRAND_IDENTITY.contacts.email}`} className="hover:text-white break-all">
                  {BRAND_IDENTITY.contacts.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <InstagramIcon className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <a 
                  href={BRAND_IDENTITY.contacts.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white"
                >
                  @{BRAND_IDENTITY.contacts.instagramHandle}
                </a>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-slate-400 space-y-1 font-mono">
              <div><strong>Plant 01:</strong> Erode Collectorate (638011)</div>
              <div><strong>Plant 02:</strong> Achettipalli, Hosur</div>
              <div><strong>Extruder:</strong> Akshara Polymers, Chengalpattu</div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Source Mapping Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div>
            © 2026 Radiant Window Systems LLP. All rights reserved. Content mapped to Radiant Corporate Documentation & AMAZE Catalogue.
          </div>

          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-slate-300 transition-colors">About</a>
            <span>•</span>
            <a href="#upvc-systems" className="hover:text-slate-300 transition-colors">AMAZE Profiles</a>
            <span>•</span>
            <a href="#factories" className="hover:text-slate-300 transition-colors">Factories</a>
            <span>•</span>
            <button 
              onClick={scrollToTop} 
              className="p-2 rounded bg-white/5 hover:bg-white/10 text-slate-300 transition-colors flex items-center gap-1.5"
              title="Scroll to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
