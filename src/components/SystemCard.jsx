import React from 'react';
import { IconArrowRight, IconShield, IconEye, IconCheckCircle } from './Icons';

const SystemCard = ({ system, index = 0, onSelectSystem, onEnquireSystem }) => {
  const sysCode = `SYS-0${index + 1}`;

  return (
    <div className="group relative bg-[#162032] border border-[#2A3950] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#FF4D00]/70 hover:shadow-[0_10px_35px_rgba(255,77,0,0.18)] hover:-translate-y-1 p-6 sm:p-7">
      
      {/* Top glowing edge line on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF4D00] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

      {/* Cyber Corner Accents */}
      <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#2A3950] group-hover:border-[#FF4D00]/70 transition-colors" />
      <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#2A3950] group-hover:border-[#FF4D00]/70 transition-colors" />

      {/* Card Content (Pure Tactical Text Dossier) */}
      <div>
        {/* Top Header Bar: Category Tag & System Code */}
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#2A3950]/80">
          <span className="px-3 py-1 rounded bg-[#0B1221] border border-[#FF4D00]/40 text-[#FF4D00] text-[11px] font-mono uppercase font-bold tracking-wider shadow-sm">
            {system.category}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-[#94A3B8]/80 tracking-widest">
              {sysCode}
            </span>
            <button
              onClick={() => onSelectSystem(system)}
              className="p-1 rounded bg-[#0B1221] border border-[#2A3950] text-[#94A3B8] hover:text-white hover:border-[#FF4D00] transition-colors"
              title="Inspect Technical Dossier"
            >
              <IconEye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* System Title */}
        <h3 className="font-tech text-xl sm:text-2xl font-bold uppercase text-[#F8FAFC] group-hover:text-white transition-colors tracking-wide leading-snug mb-2">
          {system.title}
        </h3>

        {/* System Tagline */}
        {system.tagline && (
          <p className="text-xs font-mono text-[#FF4D00] mb-4 tracking-normal">
            {system.tagline}
          </p>
        )}

        {/* Technical Summary */}
        <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-6 font-sans">
          {system.summary}
        </p>

        {/* Key Spec Bullets (Clean Military Grid) */}
        <div className="bg-[#0B1221]/70 border border-[#2A3950] rounded-lg p-3.5 space-y-2 mb-5">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#FF4D00] mb-1 font-bold">
            OPERATIONAL PROFILE
          </div>
          {system.specs.slice(0, 4).map((spec, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#94A3B8] uppercase text-[11px]">{spec.label}:</span>
              <span className="text-[#F8FAFC] font-semibold text-right truncate max-w-[60%]">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        {/* Tactical Highlights */}
        {system.highlights && system.highlights.length > 0 && (
          <div className="space-y-1.5 mb-6">
            {system.highlights.slice(0, 2).map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                <IconCheckCircle className="w-3.5 h-3.5 text-[#FF4D00] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Card Footer Actions */}
      <div className="pt-4 flex items-center justify-between gap-3 border-t border-[#2A3950]/60">
        <button
          onClick={() => onSelectSystem(system)}
          className="text-xs font-tech font-bold uppercase tracking-wider text-[#94A3B8] hover:text-white flex items-center gap-1.5 transition-colors"
        >
          <span>View Specs</span>
        </button>

        <button
          onClick={() => onEnquireSystem(system.title)}
          className="text-xs font-tech font-bold uppercase tracking-[0.12em] px-4 py-2 rounded bg-[#FF4D00]/15 hover:bg-[#FF4D00] text-[#FF4D00] hover:text-[#0B1221] border border-[#FF4D00]/50 hover:border-[#FF4D00] transition-all duration-300 flex items-center gap-1.5 group/btn font-semibold shadow-sm"
        >
          <span>Enquire</span>
          <IconArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>

    </div>
  );
};

export default SystemCard;
