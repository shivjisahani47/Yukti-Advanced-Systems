import React, { useEffect } from 'react';
import { IconX, IconShield, IconChevronRight, IconCheckCircle, IconCrosshair } from './Icons';

const SystemModal = ({ system, onClose, onEnquireSystem }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!system) return null;

  const handleEnquire = () => {
    onEnquireSystem(system.title);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B1221]/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative z-10 w-full max-w-4xl bg-[#162032] border border-[#2A3950] rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Top Header Bar */}
        <div className="px-6 py-4 bg-[#0B1221] border-b border-[#2A3950] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#FF4D00] animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF4D00]">
              TECHNICAL DOSSIER // {system.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded bg-[#162032] border border-[#2A3950] text-[#94A3B8] hover:text-white hover:border-[#FF4D00] transition-colors"
            aria-label="Close modal"
          >
            <IconX className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
          
          {/* Main Title & Tagline */}
          <div>
            <div className="inline-block px-2.5 py-0.5 rounded bg-[#FF4D00]/15 text-[#FF4D00] border border-[#FF4D00]/30 text-xs font-mono uppercase tracking-wider mb-2">
              {system.category}
            </div>
            <h2 className="font-tech text-2xl sm:text-3xl font-extrabold uppercase text-white tracking-wide">
              {system.title}
            </h2>
            <p className="text-sm font-sans text-[#94A3B8] mt-1">
              {system.tagline}
            </p>
          </div>

          {/* Technical Summary */}
          <div className="bg-[#0B1221]/80 border border-[#2A3950] rounded-lg p-5">
            <h3 className="font-tech text-sm font-bold uppercase tracking-wider text-[#FF4D00] mb-2 flex items-center gap-2">
              <IconShield className="w-4 h-4" />
              SYSTEM ARCHITECTURE OVERVIEW
            </h3>
            <p className="text-sm text-[#F8FAFC] leading-relaxed">
              {system.summary}
            </p>
          </div>

          {/* Key Specifications Grid */}
          <div>
            <h3 className="font-tech text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <IconCrosshair className="w-4 h-4 text-[#FF4D00]" />
              OPERATIONAL PROFILE
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {system.specs.map((spec, idx) => (
                <div
                  key={idx}
                  className="bg-[#0B1221] border border-[#2A3950] rounded p-3 flex flex-col justify-between"
                >
                  <span className="text-[11px] font-mono uppercase text-[#94A3B8]">
                    {spec.label}:
                  </span>
                  <span className="font-tech text-sm font-bold text-[#F8FAFC] mt-1">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="p-3 rounded bg-[#0B1221] border border-[#2A3950] text-[11px] font-mono text-[#94A3B8] text-center">
              DETAILED TECHNICAL SPECIFICATIONS AND TRIAL PARAMETERS ARE PROVIDED EXCLUSIVELY TO AUTHORIZED DEFENSE AGENCIES UNDER NDA.
            </div>
          </div>

          {/* Tactical Highlights */}
          <div>
            <h3 className="font-tech text-sm font-bold uppercase tracking-wider text-white mb-3">
              TACTICAL ADVANTAGES
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {system.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#94A3B8]">
                  <IconCheckCircle className="w-4 h-4 text-[#FF4D00] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Role */}
          <div className="p-4 rounded bg-[#0B1221] border-l-4 border-[#FF4D00] text-xs text-[#94A3B8] leading-relaxed">
            <strong className="text-white uppercase font-mono block mb-1">
              OPERATIONAL MISSION PROFILE:
            </strong>
            {system.missionRole}
          </div>

        </div>

        {/* Modal Footer with Direct Enquiry Action */}
        <div className="px-6 py-4 bg-[#0B1221] border-t border-[#2A3950] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs font-mono text-[#94A3B8]">
            DIRECT DEFENSE ENQUIRY // CONFIDENTIAL HANDLING
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2.5 rounded bg-[#162032] border border-[#2A3950] text-xs font-tech font-bold uppercase text-[#94A3B8] hover:text-white hover:border-slate-500 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleEnquire}
              className="w-full sm:w-auto px-6 py-2.5 rounded bg-[#FF4D00] hover:bg-[#FF5722] text-[#0B1221] hover:text-white text-xs font-tech font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(255,77,0,0.4)] flex items-center justify-center gap-2"
            >
              <span>Enquire About This System</span>
              <IconChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SystemModal;
