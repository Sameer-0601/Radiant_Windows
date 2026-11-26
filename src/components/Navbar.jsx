import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  Menu, 
  X, 
  ChevronRight, 
  MessageSquare
} from 'lucide-react';
import { InstagramIcon } from './Icons';
import { BRAND_IDENTITY } from '../data/radiantData';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'uPVC Systems', href: '#upvc-systems' },
    { label: 'Finishes', href: '#finishes' },
    { label: 'Why Radiant', href: '#why-radiant' },
    { label: 'Projects & Clients', href: '#projects' },
    { label: 'Factories & Contact', href: '#factories' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Corporate Micro-Bar */}
      <div className="bg-[#03070E] border-b border-white/5 py-1.5 px-4 sm:px-8 text-[11px] text-slate-400 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Pioneering Fabricator in Erode & Hosur • Est. 2007
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">
              Extrusion Partner: <strong className="text-white font-medium">AMAZE by Akshara</strong>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a 
              href={`tel:${BRAND_IDENTITY.contacts.phoneCallable}`} 
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-[#E31B23]" />
              <span>{BRAND_IDENTITY.contacts.phoneDisplay}</span>
            </a>
            <span className="text-slate-600">|</span>
            <a 
              href={`mailto:${BRAND_IDENTITY.contacts.email}`} 
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-slate-400" />
              <span>{BRAND_IDENTITY.contacts.email}</span>
            </a>
            <span className="text-slate-600">|</span>
            <a 
              href={BRAND_IDENTITY.contacts.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <InstagramIcon className="w-3 h-3 text-red-400" />
              <span>@{BRAND_IDENTITY.contacts.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Architectural Glass Navbar */}
      <nav className={`transition-all duration-300 px-4 sm:px-8 ${
        isScrolled 
          ? 'py-3 bg-[#050B14]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/60' 
          : 'py-4 bg-[#050B14]/60 backdrop-blur-md border-b border-white/5'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo & Editorial Typography */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 mr-4 xl:mr-6">
            {/* Official Logo Asset */}
            <div className="h-10 sm:h-11 w-auto p-1 bg-white rounded-lg shadow-md flex items-center justify-center shrink-0 group-hover:opacity-95 transition-opacity">
              <img 
                src="/images/radiant-window-systems-logo.jpg" 
                alt="Radiant Window Systems LLP Official Logo" 
                className="h-full w-auto object-contain" 
              />
            </div>

            <div className="whitespace-nowrap hidden sm:block">
              <div className="text-xs xl:text-sm font-extrabold tracking-tight flex items-center gap-1.5">
                <span className="text-white">RADIANT</span>
                <span className="text-[#E31B23]">WINDOW</span>
                <span className="text-white">SYSTEMS</span>
                <span className="text-[#E31B23]">LLP</span>
              </div>
              <div className="text-[8px] xl:text-[9px] tracking-widest uppercase text-slate-400 font-mono">
                System Aluminium, uPVC & Ceilings
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-2.5 2xl:gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white hover:border-b-2 hover:border-[#E31B23] py-1 transition-all duration-200 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions: Direct WhatsApp & Get a Quote */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0 ml-2 xl:ml-6">
            <a
              href={BRAND_IDENTITY.contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Chat directly on WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <a
              href="#quote-section"
              className="px-4 py-2 rounded-lg bg-[#E31B23] hover:bg-[#C4141B] text-white text-xs font-bold tracking-wider uppercase transition-all duration-200 shadow-md shadow-red-950/40 border border-red-500/40 flex items-center gap-1.5 group"
            >
              <span>Get a Quote</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1 pb-3">
            {/* Mobile Menu Official Brand Header */}
            <div className="flex items-center gap-3 px-3 py-2.5 mb-2 rounded-xl bg-white/[0.04] border border-white/10">
              <div className="h-9 w-auto p-1 bg-white rounded-md flex items-center justify-center shrink-0">
                <img 
                  src="/images/radiant-window-systems-logo.jpg" 
                  alt="Radiant Window Systems LLP Logo" 
                  className="h-full w-auto object-contain" 
                />
              </div>
              <div>
                <div className="text-xs font-bold tracking-tight flex items-center gap-1">
                  <span className="text-white">RADIANT</span>
                  <span className="text-[#E31B23]">WINDOW</span>
                  <span className="text-white">SYSTEMS</span>
                  <span className="text-[#E31B23]">LLP</span>
                </div>
                <div className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">
                  uPVC Windows, Doors & False Ceiling
                </div>
              </div>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-slate-200 hover:bg-white/10 text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                {link.label}
              </a>
            ))}
            
            <div className="pt-3 flex flex-col gap-2 border-t border-white/10 mt-2">
              <a
                href={BRAND_IDENTITY.contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp (+91 9944663943)</span>
              </a>

              <a
                href="#quote-section"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center block py-2.5 rounded-lg bg-[#E31B23] text-white font-bold text-xs uppercase tracking-wider shadow-md"
              >
                Request Architectural BOQ Quote
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
