import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sliders, 
  MessageSquare, 
  CheckCircle2,
  Box
} from 'lucide-react';
import { BRAND_IDENTITY } from '../data/radiantData';

export const Hero = ({ videoSrc = null, mobileVideoSrc = null }) => {
  const [videoFailed, setVideoFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewportQuery = window.matchMedia('(max-width: 767px)');

    const onMotionChange = (e) => setPrefersReducedMotion(e.matches);
    const onViewportChange = (e) => setIsMobileViewport(e.matches);

    motionQuery.addEventListener('change', onMotionChange);
    viewportQuery.addEventListener('change', onViewportChange);
    return () => {
      motionQuery.removeEventListener('change', onMotionChange);
      viewportQuery.removeEventListener('change', onViewportChange);
    };
  }, []);

  const activeVideoSrc = isMobileViewport && mobileVideoSrc ? mobileVideoSrc : videoSrc;
  const shouldRenderVideo = Boolean(activeVideoSrc) && !videoFailed && !prefersReducedMotion;
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-28 overflow-hidden bg-[#050B14]">
      {/* Background Architectural Grid & Subtle Ambient Radial Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>
      <div className="absolute top-1/4 -left-36 w-96 h-96 bg-[#E31B23]/12 rounded-full blur-[140px] pointer-events-none animate-ambient-glow"></div>
      <div className="absolute top-1/2 -right-36 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none animate-ambient-glow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Asymmetrical Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Actions (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Heritage & Foundation Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] sm:text-xs text-slate-300 max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#E31B23] animate-pulse shrink-0"></span>
              <span className="font-bold text-white tracking-wider uppercase font-mono shrink-0">SINCE {BRAND_IDENTITY.foundingYear}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400 truncate">Erode & Hosur Pioneer</span>
            </div>

            {/* Main Title — Large Editorial Typography */}
            <h1 className="text-3xl sm:text-5xl lg:text-[64px] font-extrabold tracking-tight text-white leading-[1.12]">
              Windows That Open Up <br className="hidden sm:inline" />
              <span className="text-gradient-red italic inline-block pr-3">New Perspectives</span>
            </h1>

            {/* Official Brochure Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl leading-relaxed font-light">
              {BRAND_IDENTITY.heroIntro}
            </p>

            {/* Verified Technical Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-slate-300 bg-white/[0.02] p-2.5 rounded-lg border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-[#E31B23] shrink-0" />
                <span className="font-medium">100% Lead-Free Core</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300 bg-white/[0.02] p-2.5 rounded-lg border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-[#E31B23] shrink-0" />
                <span className="font-medium">16 International Certs</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300 bg-white/[0.02] p-2.5 rounded-lg border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-[#E31B23] shrink-0" />
                <span className="font-medium">25-Year Warranty Profile</span>
              </div>
            </div>

            {/* Editorial CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-3">
              <a
                href="#quote-section"
                className="px-6 py-3.5 rounded-xl bg-[#E31B23] hover:bg-[#C4141B] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2.5 shadow-xl shadow-red-950/50 border border-red-500/40 group text-center"
              >
                <span>Request Project Proposal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#upvc-systems"
                className="px-6 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-white font-semibold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border-white/15 text-center"
              >
                <Sliders className="w-4 h-4 text-slate-400" />
                <span>Explore AMAZE Profiles</span>
              </a>

              <a
                href={BRAND_IDENTITY.contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 text-xs font-semibold flex items-center justify-center gap-2 transition-colors text-center"
                title="Direct WhatsApp Consultation"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Quick WhatsApp</span>
              </a>
            </div>

            {/* Regional Factory & Standards Footnote */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-[11px] text-slate-400 font-mono">
              <div>
                <span className="text-white font-bold block">FACTORY 01 & 02</span>
                <span>Erode & Hosur, Tamil Nadu</span>
              </div>
              <div className="w-px h-7 bg-white/10 hidden sm:block"></div>
              <div>
                <span className="text-white font-bold block">EXTRUSION STANDARD</span>
                <span>DIN 16830 Class A / IS 277</span>
              </div>
              <div className="w-px h-7 bg-white/10 hidden sm:block"></div>
              <div>
                <span className="text-white font-bold block">ASA CO-EXTRUSION</span>
                <span>Weather Resistance 10,000+ Hrs</span>
              </div>
            </div>

          </div>

          {/* Right Column: Architectural Photography & Real Profile Showcase (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden glass-panel border-white/15 p-2 shadow-2xl">
              
              {/* Authentic window photography with restrained cinematic motion (video-ready slot) */}
              <div className="relative h-[440px] sm:h-[480px] rounded-xl overflow-hidden bg-[#0A1322]">
                {shouldRenderVideo ? (
                  <video
                    className="w-full h-full object-cover object-center pointer-events-none"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/assets/hero-architectural-showcase.jpg"
                    onError={() => setVideoFailed(true)}
                  >
                    <source src={activeVideoSrc} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src="/assets/hero-architectural-showcase.jpg"
                    alt="Contemporary luxury villa featuring Radiant Window Systems Golden Oak uPVC casement and modern aluminium sliding windows"
                    className="w-full h-full object-cover object-center animate-hero-showcase"
                  />
                )}
                
                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent opacity-80"></div>

                {/* Floating Architectural Spec Card */}
                <div className="absolute top-4 right-4 bg-[#050B14]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 text-[11px] font-mono text-white">
                  <span className="text-red-400 font-bold">AKSHARA</span> • AMAZE CORE
                </div>

                {/* Bottom Architectural Overlay */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-panel border-white/15 backdrop-blur-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 block mb-0.5">
                        FEATURED SYSTEM SPECIFICATION
                      </span>
                      <h4 className="text-white font-bold text-sm sm:text-base">
                        AMAZE 60mm Casement with ASA Woodgrain
                      </h4>
                      <p className="text-slate-300 text-xs mt-1 leading-snug">
                        Multi-chamber energy core, continuous GI steel reinforcement (IS 277), and co-extruded EPDM gaskets.
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Acoustic: Up to 40 dB</span>
                    <a
                      href="#finishes"
                      className="inline-flex items-center gap-1.5 text-white hover:text-red-400 font-semibold transition-colors"
                    >
                      <Box className="w-3.5 h-3.5 text-[#E31B23]" />
                      <span>Explore in 3D</span>
                    </a>
                  </div>
                </div>

              </div>

            </div>

            {/* Corner Decorative Tech Crosshairs */}
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-[#E31B23] pointer-events-none"></div>
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-white/20 pointer-events-none"></div>
          </div>

        </div>

      </div>
    </section>
  );
};
