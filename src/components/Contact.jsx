import React, { useState, useEffect, useRef } from 'react';
import {
  IconPhone,
  IconMail,
  IconMapPin,
  IconShield,
  IconCheckCircle,
  IconArrowRight,
  IconLock
} from './Icons';

const Contact = ({ selectedSystem = '', onClearSelectedSystem }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    systemInterest: 'General Enquiry / Partnership',
    message: '',
    consent: false
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [highlightField, setHighlightField] = useState(false);

  const formRef = useRef(null);
  const systemSelectRef = useRef(null);

  const systemOptions = [
    'General Enquiry / Partnership',
    'High-Speed Jet-Powered Strike UAV',
    'High-Power Microwave (HPM) Counter-UAS System',
    'Long-Range Autonomous Loitering Munition',
    'Heavy-Lift Hybrid VTOL Logistics Drone',
    'Onboard AI Targeting Module (ARIT)',
    'AI-Enabled Gun Area Recce System (A-GAR-M)',
    'Co-Development / Subsystem Partnership',
    'Government / iDEX / Field Trials',
    'Investor Relations'
  ];

  // Update selected system from parent prop
  useEffect(() => {
    if (selectedSystem) {
      setFormData((prev) => ({
        ...prev,
        systemInterest: selectedSystem
      }));
      setHighlightField(true);

      // Smooth scroll into form view
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: 'smooth' });
      }

      const timer = setTimeout(() => {
        setHighlightField(false);
        if (onClearSelectedSystem) onClearSelectedSystem();
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [selectedSystem, onClearSelectedSystem]);

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Official Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please specify your requirements or enquiry brief';
    }
    if (!formData.consent) {
      errs.consent = 'Please confirm your DPDP consent before submitting this enquiry';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    // Generate military reference ID
    const generatedId = `YAS-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    try {
      const SUPABASE_URL = 'https://heklvieggdhiyjngtrio.supabase.co';
      const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhla2x2aWVnZ2RoaXlqbmd0cmlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2ODkxMjcsImV4cCI6MjExMTI2NTEyN30.5MmX0Bh_7GINnilFnDsDI71WYagtB2qFtQvzOJE1GVA';

      const response = await fetch(`${SUPABASE_URL}/rest/v1/enquiries`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          ref_id: generatedId,
          full_name: formData.fullName.trim(),
          organization: formData.organization.trim() || null,
          email: formData.email.trim(),
          phone: formData.phone.trim() || null,
          system_interest: formData.systemInterest,
          message: formData.message.trim()
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Supabase submission error:', errorText);
        throw new Error('Defense server communication error. Please try again or contact us directly.');
      }

      setRefId(generatedId);
      setSubmitted(true);
    } catch (err) {
      console.error('Enquiry dispatch error:', err);
      setSubmitError(err.message || 'Secure transmission failed. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      systemInterest: 'General Enquiry / Partnership',
      message: '',
      consent: false
    });
    setErrors({});
    setSubmitError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      ref={formRef}
      className="relative py-28 bg-[#0F172A] text-[#F8FAFC] overflow-hidden"
    >
      {/* Background cyber grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#FF4D00]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#162032] border border-[#2A3950] text-[#FF4D00] text-xs font-mono font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
            PROCUREMENT &bull; R&amp;D &bull; TECHNICAL BRIEFINGS
          </div>
          <h2 className="font-tech text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white mb-6">
            INITIATE <span className="text-[#FF4D00]">TACTICAL ENQUIRY</span>
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Connect with the Yukti Advanced Systems engineering team in Mumbai for confidential product specifications, platform integration, field trials, or defense agency procurement discussions.
          </p>
        </div>

        {/* 2-Column Clean Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Company Details & Security Protocols */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#162032] border border-[#2A3950] rounded-xl p-8 backdrop-blur-md">
              <h3 className="font-tech text-xl font-bold uppercase text-white tracking-wide mb-6 flex items-center gap-2">
                <IconShield className="w-5 h-5 text-[#FF4D00]" />
                HEADQUARTERS &amp; CONTACT
              </h3>

              <div className="space-y-6">
                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded bg-[#0B1221] border border-[#2A3950] text-[#FF4D00] shrink-0 mt-1">
                    <IconMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase text-[#94A3B8] block">
                      Operations &amp; R&amp;D Center
                    </span>
                    <strong className="text-sm font-tech text-white block mt-0.5">
                      Mumbai, Maharashtra, India
                    </strong>
                    <span className="text-xs text-[#94A3B8] font-mono mt-0.5 block">
                      Autonomous Systems &amp; Avionics Lab
                    </span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded bg-[#0B1221] border border-[#2A3950] text-[#FF4D00] shrink-0 mt-1">
                    <IconPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase text-[#94A3B8] block">
                      Direct Tactical Line
                    </span>
                    <a
                      href="tel:+919619751705"
                      className="text-base font-tech font-bold text-[#F8FAFC] hover:text-[#FF4D00] transition-colors mt-0.5 block"
                    >
                      +91 9619751705
                    </a>
                    <span className="text-xs font-mono text-emerald-400 mt-0.5 block">
                      Mon – Sat: 09:00 – 18:00 IST (9:00 AM – 6:00 PM)
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded bg-[#0B1221] border border-[#2A3950] text-[#FF4D00] shrink-0 mt-1">
                    <IconMail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase text-[#94A3B8] block">
                      Official Defense Communications
                    </span>
                    <a
                      href="mailto:info@yuktiadvancedsystems.com"
                      className="text-sm font-mono text-[#FF4D00] hover:underline mt-0.5 block break-all"
                    >
                      info@yuktiadvancedsystems.com
                    </a>
                    <span className="text-xs font-mono text-[#94A3B8] mt-0.5 block">
                      Encrypted Inquiries Handled Discreetly
                    </span>
                  </div>
                </div>
              </div>

              {/* Defense Protocol Badge */}
              <div className="mt-8 pt-6 border-t border-[#2A3950] flex items-center gap-3 text-xs font-mono text-[#94A3B8]">
                <IconLock className="w-4 h-4 text-[#FF4D00] shrink-0" />
                <span>NDA &amp; DEFENSE COMPLIANCE PROTOCOLS OBSERVED</span>
              </div>
            </div>

            {/* Response Time Guarantee Card */}
            <div className="bg-[#162032]/60 border border-[#2A3950] rounded-xl p-6">
              <h4 className="font-tech text-sm font-bold uppercase text-white tracking-wider mb-2">
                Defense Contractor Engagement
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Yukti Advanced Systems maintains active engagement channels for DRDO, Indian Armed Forces, Ministry of Defence (MoD) iDEX/Make-II initiatives, and accredited defense procurement consortia.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#162032] border border-[#2A3950] rounded-xl p-8 backdrop-blur-md relative">
              
              {submitted ? (
                /* Confirmation Screen */
                <div className="text-center py-8 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-[#FF4D00]/20 border border-[#FF4D00] text-[#FF4D00] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(255,77,0,0.5)]">
                    <IconCheckCircle className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>TRANSMISSION RECORDED IN SUPABASE DATABASE</span>
                    </div>
                    <h3 className="font-tech text-2xl sm:text-3xl font-bold uppercase text-white">
                      Enquiry Logged Under Ref: {refId}
                    </h3>
                  </div>

                  <p className="text-sm text-[#94A3B8] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. Your enquiry regarding <span className="text-[#FF4D00]">{formData.systemInterest}</span> has been securely stored in our cloud defense repository and dispatched to engineering command in Mumbai. A technical representative will review your brief within 24 operational hours.
                  </p>

                  <div className="p-4 rounded-lg bg-[#0B1221] border border-[#2A3950] max-w-md mx-auto text-left text-xs font-mono space-y-1.5 text-[#94A3B8]">
                    <div><strong>AGENCY:</strong> {formData.organization || 'Direct Contact'}</div>
                    <div><strong>EMAIL:</strong> {formData.email}</div>
                    <div><strong>SYSTEM:</strong> {formData.systemInterest}</div>
                    <div><strong>DATABASE SYNC:</strong> <span className="text-emerald-400 font-semibold">SYNCHRONIZED (SUPABASE CLOUD)</span></div>
                    <div><strong>TIMESTAMP:</strong> {new Date().toLocaleString()}</div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="px-6 py-3 rounded bg-[#FF4D00] hover:bg-[#FF5722] text-[#0B1221] hover:text-white font-tech font-bold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-orange-500/20"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                /* Form Screen */
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-[#2A3950]">
                    <span className="font-tech text-base font-bold uppercase tracking-wider text-white">
                      DEFENSE ENQUIRY FORM
                    </span>
                    <span className="text-[11px] font-mono text-[#94A3B8]">
                      * Required Fields
                    </span>
                  </div>

                  {submitError && (
                    <div className="p-3.5 rounded bg-red-950/40 border border-red-500/50 text-red-300 text-xs font-mono flex items-start gap-2.5">
                      <span className="text-red-400 font-bold shrink-0">[ALERT]</span>
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Name & Organization */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Maj. General / Dr. / R. Sharma"
                        className={`w-full bg-[#0B1221] border rounded px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#FF4D00] transition-colors ${
                          errors.fullName ? 'border-red-500' : 'border-[#2A3950]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-[11px] font-mono text-red-400 mt-1">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Organization / Agency
                      </label>
                      <input
                        type="text"
                        id="organization"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder="e.g. Armed Forces / DRDO / Consortia"
                        className="w-full bg-[#0B1221] border border-[#2A3950] rounded px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#FF4D00] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Official Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@agency.gov.in / name@company.com"
                        className={`w-full bg-[#0B1221] border rounded px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#FF4D00] transition-colors ${
                          errors.email ? 'border-red-500' : 'border-[#2A3950]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] font-mono text-red-400 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-[#0B1221] border border-[#2A3950] rounded px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#FF4D00] transition-colors"
                      />
                    </div>
                  </div>

                  {/* System of Interest Dropdown */}
                  <div>
                    <label
                      htmlFor="systemInterest"
                      className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5 flex items-center justify-between"
                    >
                      <span>System / Technology of Interest</span>
                      {highlightField && (
                        <span className="text-xs text-[#FF4D00] font-mono animate-bounce">
                          [PRE-SELECTED]
                        </span>
                      )}
                    </label>
                    <div className="relative">
                      <select
                        id="systemInterest"
                        name="systemInterest"
                        ref={systemSelectRef}
                        value={formData.systemInterest}
                        onChange={handleChange}
                        className={`w-full bg-[#0B1221] border rounded px-4 py-3 text-sm text-white appearance-none focus:outline-none focus:border-[#FF4D00] transition-all ${
                          highlightField
                            ? 'border-[#FF4D00] shadow-[0_0_15px_rgba(255,77,0,0.5)]'
                            : 'border-[#2A3950]'
                        }`}
                      >
                        {systemOptions.map((opt, idx) => (
                          <option key={idx} value={opt} className="bg-[#0B1221] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#94A3B8]">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Message / Requirements */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
                    >
                      Message / Operational Requirements *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please specify operational parameters, trial requirements, payload needs, or partnership interest..."
                      className={`w-full bg-[#0B1221] border rounded px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#FF4D00] transition-colors resize-none ${
                        errors.message ? 'border-red-500' : 'border-[#2A3950]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] font-mono text-red-400 mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* DPDP Act 2023 Consent Notice & Checkbox */}
                  <div className={`p-4 rounded-lg bg-[#0B1221] border transition-colors ${
                    errors.consent ? 'border-red-500' : 'border-[#2A3950]'
                  }`}>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#FF4D00] font-bold mb-2">
                      DPDP ACT, 2023 CONSENT NOTICE
                    </div>
                    <label htmlFor="dpdpConsent" className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        id="dpdpConsent"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleChange}
                        required
                        className="mt-1 h-4 w-4 shrink-0 rounded border-[#2A3950] bg-[#162032] accent-[#FF4D00] focus:ring-[#FF4D00] cursor-pointer"
                      />
                      <span className="text-xs text-[#94A3B8] leading-relaxed">
                        I consent to <strong className="text-white">Yukti Advanced Systems Private Limited</strong> collecting and processing the details submitted in this form solely to respond to my inquiry, in accordance with the{' '}
                        <a
                          href="/privacy-policy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#FF4D00] underline hover:text-[#FF5722] transition-colors"
                        >
                          Privacy Policy
                        </a>.
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="text-[11px] font-mono text-red-400 mt-2">
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 rounded bg-[#FF4D00] hover:bg-[#FF5722] text-[#0B1221] hover:text-white font-tech font-bold text-sm uppercase tracking-[0.16em] transition-all duration-300 shadow-[0_0_20px_rgba(255,77,0,0.35)] hover:shadow-[0_0_35px_rgba(255,77,0,0.6)] flex items-center justify-center gap-3 group ${
                      isSubmitting ? 'opacity-75 cursor-wait' : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-[#0B1221] group-hover:border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>TRANSMITTING TO SECURE CLOUD...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Defense Enquiry</span>
                        <IconArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  <div className="text-center pt-2">
                    <span className="text-[11px] font-mono text-[#94A3B8]/80 leading-relaxed inline-block">
                      Note: Do not submit classified or export-controlled information through this web form. Mutual NDAs are executed prior to confidential technical briefings.
                    </span>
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

export default Contact;
