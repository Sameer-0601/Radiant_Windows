import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Phone, 
  Mail, 
  MessageSquare, 
  ArrowRight, 
  ShieldCheck 
} from 'lucide-react';
import { BRAND_IDENTITY } from '../data/radiantData';

export const QuoteForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    projectType: 'Luxury Villa / Private Residence',
    systemPreference: 'uPVC Systems (AMAZE by Akshara)',
    estimatedArea: '1,000 - 3,000 sq.ft',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

  // Listen for 3D Studio Spec Configuration
  React.useEffect(() => {
    const handleSpecConfig = (e) => {
      if (e.detail) {
        setFormData((prev) => ({
          ...prev,
          systemPreference: e.detail.systemPreference || prev.systemPreference,
          message: e.detail.message || prev.message
        }));
      }
    };
    window.addEventListener('radiant:configureSpec', handleSpecConfig);
    return () => window.removeEventListener('radiant:configureSpec', handleSpecConfig);
  }, []);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name';
    
    // Validate Indian phone number (10 digits, optional +91)
    const phoneClean = formData.phone.replace(/[^0-9]/g, '');
    if (phoneClean.length < 10) {
      errs.phone = 'Please enter a valid 10-digit phone number';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }

    if (!formData.city.trim()) errs.city = 'Please enter your project city / district';

    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const generatedRef = `RW-${Math.floor(100000 + Math.random() * 900000)}`;
    setRefId(generatedRef);
    setSubmitted(true);
  };

  // Build real confirmed WhatsApp transmission URL
  const buildWhatsAppUrl = () => {
    const text = `*New Architectural Enquiry (${refId || 'Radiant Window Systems LLP Website'})*%0A` +
      `*Name:* ${encodeURIComponent(formData.name)}%0A` +
      `*Phone:* ${encodeURIComponent(formData.phone)}%0A` +
      `*Email:* ${encodeURIComponent(formData.email || 'Not provided')}%0A` +
      `*City:* ${encodeURIComponent(formData.city)}%0A` +
      `*Project Type:* ${encodeURIComponent(formData.projectType)}%0A` +
      `*System:* ${encodeURIComponent(formData.systemPreference)}%0A` +
      `*Estimated Area:* ${encodeURIComponent(formData.estimatedArea)}%0A` +
      `*Requirement Notes:* ${encodeURIComponent(formData.message || 'Standard BOQ & specifications request')}`;
    
    return `https://wa.me/919944663943?text=${text}`;
  };

  // Build real confirmed Mailto URL
  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`Architectural Enquiry [${refId || 'Web'}] - ${formData.name} (${formData.city})`);
    const body = encodeURIComponent(
      `Dear Radiant Window Systems LLP Team,\n\n` +
      `I would like to request an architectural consultation and quotation for our project.\n\n` +
      `Enquiry Reference: ${refId}\n` +
      `Client / Architect Name: ${formData.name}\n` +
      `Phone Number: ${formData.phone}\n` +
      `Email Address: ${formData.email || 'N/A'}\n` +
      `Project Location: ${formData.city}\n` +
      `Project Category: ${formData.projectType}\n` +
      `System Preference: ${formData.systemPreference}\n` +
      `Estimated Glazing Footprint: ${formData.estimatedArea}\n\n` +
      `Project Scope / BOQ Notes:\n${formData.message || 'Please send standard catalogue and quotation framework.'}\n\n` +
      `Sent via Radiant Window Systems LLP Official Portal`
    );
    return `mailto:${BRAND_IDENTITY.contacts.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="quote-section" className="py-24 sm:py-32 relative bg-[#070D18] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Factory Line & Guidance (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E31B23]/10 border border-[#E31B23]/20 text-xs font-semibold text-red-400 uppercase tracking-wider">
              PROJECT CONSULTATION & BOQ PROPOSAL
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Request Your <span className="text-gradient-red">Technical Specification</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
              Submit your architectural floor elevations or bill of quantities (BOQ). Our senior fenestration engineers will analyze wind deflection tolerances, acoustic sealing, and return an itemized quote.
            </p>

            {/* Direct Contact Cards with Confirmed Destinations */}
            <div className="space-y-4 pt-2">
              <a
                href={`tel:${BRAND_IDENTITY.contacts.phoneCallable}`}
                className="glass-panel p-4 rounded-xl flex items-center gap-4 border-white/10 hover:border-[#E31B23]/40 transition-colors block group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#E31B23]/20 border border-[#E31B23]/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#E31B23]" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-mono">Confirmed Hotline (Brochure Page 11)</div>
                  <div className="text-white font-bold text-sm group-hover:text-red-400 transition-colors font-mono">
                    {BRAND_IDENTITY.contacts.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={BRAND_IDENTITY.contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-4 rounded-xl flex items-center gap-4 border-white/10 hover:border-emerald-500/40 transition-colors block group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-mono">Instant WhatsApp Dispatch</div>
                  <div className="text-white font-bold text-sm group-hover:text-emerald-400 transition-colors font-mono">
                    +91 9944663943 (Verified)
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${BRAND_IDENTITY.contacts.email}`}
                className="glass-panel p-4 rounded-xl flex items-center gap-4 border-white/10 hover:border-blue-500/40 transition-colors block group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-900/30 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-mono">Direct Technical Email</div>
                  <div className="text-white font-bold text-sm group-hover:text-blue-400 transition-colors font-mono">
                    {BRAND_IDENTITY.contacts.email}
                  </div>
                </div>
              </a>
            </div>

            {/* Factual Integrity Notice */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-slate-400 space-y-1">
              <div className="flex items-center gap-2 text-slate-300 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified Direct Destinations Only</span>
              </div>
              <p className="text-[11px] text-slate-400">
                All form submissions are linked directly to Radiant Window Systems LLP official email and WhatsApp channels with zero unmonitored intermediary routing.
              </p>
            </div>

          </div>

          {/* Right Column: Validated Enquiry Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-2xl border-white/15 shadow-2xl relative">
              
              {submitted ? (
                <div className="text-center py-10 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 bg-emerald-950/40 px-3 py-1 rounded border border-emerald-800/40">
                      ENQUIRY PREPARED • REF #{refId}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-3">
                      Ready to Transmit
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto mt-2">
                      Thank you, <strong className="text-white">{formData.name}</strong>. Your requirement for <strong className="text-white">{formData.projectType}</strong> in <strong className="text-white">{formData.city}</strong> has been prepared.
                    </p>
                  </div>

                  {/* Immediate Two Real Direct Action Channels */}
                  <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-3 max-w-lg mx-auto text-left">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                      Choose Transmission Destination:
                    </span>

                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-950/40"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Transmit Details to WhatsApp (+91 9944663943)</span>
                    </a>

                    <a
                      href={buildMailtoUrl()}
                      className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send to Radiantwindowsystemsupvc@gmail.com</span>
                    </a>
                  </div>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        city: '',
                        projectType: 'Luxury Villa / Private Residence',
                        systemPreference: 'uPVC Systems (AMAZE by Akshara)',
                        estimatedArea: '1,000 - 3,000 sq.ft',
                        message: ''
                      });
                    }}
                    className="text-xs font-mono text-slate-400 hover:text-white transition-colors underline pt-2"
                  >
                    ← Fill another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Full Name / Architect Firm *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ar. Sundaram / Prestige Heights"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-colors ${
                          errors.name ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-[#E31B23]'
                        }`}
                      />
                      {errors.name && <p className="text-red-400 text-[11px] mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Phone Number (WhatsApp) *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 99446 XXXXX"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-colors ${
                          errors.phone ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-[#E31B23]'
                        }`}
                      />
                      {errors.phone && <p className="text-red-400 text-[11px] mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Email & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="project@domain.com"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-colors ${
                          errors.email ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-[#E31B23]'
                        }`}
                      />
                      {errors.email && <p className="text-red-400 text-[11px] mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Project City / District *
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Erode, Coimbatore, Chennai, Bangalore..."
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none transition-colors ${
                          errors.city ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-[#E31B23]'
                        }`}
                      />
                      {errors.city && <p className="text-red-400 text-[11px] mt-1">{errors.city}</p>}
                    </div>
                  </div>

                  {/* Selectors: Project Type, System, Area */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Project Category
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-3 py-3 rounded-xl bg-[#0B1528] border border-white/10 text-white text-xs focus:outline-none focus:border-[#E31B23]"
                      >
                        <option>Luxury Villa / Private Residence</option>
                        <option>High-Rise Apartment Complex</option>
                        <option>Commercial / Corporate Tower</option>
                        <option>Hospital / Medical Facility</option>
                        <option>Educational / Institutional Campus</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                        System Preference
                      </label>
                      <select
                        value={formData.systemPreference}
                        onChange={(e) => setFormData({ ...formData, systemPreference: e.target.value })}
                        className="w-full px-3 py-3 rounded-xl bg-[#0B1528] border border-white/10 text-white text-xs focus:outline-none focus:border-[#E31B23]"
                      >
                        <option>uPVC Systems (AMAZE by Akshara)</option>
                        <option>Aluminium Slimline (Totalis by Hindalco)</option>
                        <option>False Ceiling Systems</option>
                        <option>Glass Façade & Structural Glazing</option>
                        <option>Complete Turnkey Fenestration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Estimated Area
                      </label>
                      <select
                        value={formData.estimatedArea}
                        onChange={(e) => setFormData({ ...formData, estimatedArea: e.target.value })}
                        className="w-full px-3 py-3 rounded-xl bg-[#0B1528] border border-white/10 text-white text-xs focus:outline-none focus:border-[#E31B23]"
                      >
                        <option>Under 1,000 sq.ft</option>
                        <option>1,000 - 3,000 sq.ft</option>
                        <option>3,000 - 10,000 sq.ft</option>
                        <option>10,000 - 50,000 sq.ft</option>
                        <option>50,000+ sq.ft (Bulk Commercial)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message / BOQ Notes */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Specific Profile Codes or BOQ Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. Looking for AZ12-WH 3-track sliding in Golden Oak finish with 24mm DGU acoustic glass..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#E31B23] transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#E31B23] hover:bg-[#C4141B] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-red-950/40 border border-red-500/40"
                  >
                    <span>Generate Project Proposal Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-1">
                    <span>Direct Hotline: +91 9944663943</span>
                    <span>Factory 01 Erode • Factory 02 Hosur</span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
