import React from 'react';
import { capabilitiesData } from '../data/systemsData';
import { IconCpu, IconRadio, IconWind, IconShieldAlert, IconArrowRight } from './Icons';

const Capabilities = ({ onEnquire }) => {
  const iconMap = {
    Cpu: IconCpu,
    Radio: IconRadio,
    Wind: IconWind,
    ShieldAlert: IconShieldAlert
  };

  return (
    <section
      id="capabilities"
      className="relative py-28 bg-[#0B1221] text-[#F8FAFC] border-t border-b border-[#2A3950]/60 overflow-hidden"
    >
      {/* Background cyber grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#FF4D00]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#162032] border border-[#2A3950] text-[#FF4D00] text-xs font-mono font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
            DEFENSE R&amp;D ARCHITECTURE &amp; DISCIPLINES
          </div>
          <h2 className="font-tech text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white mb-6">
            CORE DEFENSE <span className="text-[#FF4D00]">CAPABILITIES</span>
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            From embedded hardware and edge neural inference to high-voltage pulsed power and high-altitude composite aerodynamics, our engineering stack is built for sovereign defense autonomy.
          </p>
        </div>

        {/* 4 Capability Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {capabilitiesData.map((cap, idx) => {
            const IconComponent = iconMap[cap.icon] || IconCpu;
            return (
              <div
                key={idx}
                className="bg-[#162032] border border-[#2A3950] rounded-xl p-8 relative overflow-hidden group hover:border-[#FF4D00]/60 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(255,77,0,0.12)]"
              >
                {/* Top Corner Code Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-lg bg-[#0B1221] border border-[#2A3950] text-[#FF4D00] group-hover:border-[#FF4D00]/50 group-hover:shadow-[0_0_15px_rgba(255,77,0,0.3)] transition-all">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono tracking-widest px-2.5 py-1 rounded bg-[#0B1221] border border-[#2A3950] text-[#94A3B8]">
                    {cap.code}
                  </span>
                </div>

                <h3 className="font-tech text-xl font-bold uppercase text-white tracking-wide mb-3 group-hover:text-[#FF4D00] transition-colors">
                  {cap.title}
                </h3>

                <p className="text-sm text-[#94A3B8] leading-relaxed font-sans mb-6">
                  {cap.desc}
                </p>

                {/* Sub-features bar */}
                <div className="pt-4 border-t border-[#2A3950] flex items-center text-xs font-mono text-[#94A3B8]">
                  <span>DEVELOPMENT STAGE: ACTIVE R&amp;D &amp; SUBSYSTEM DESIGN</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technical Collaboration Banner */}
        <div className="bg-gradient-to-r from-[#162032] via-[#1A263C] to-[#162032] border border-[#2A3950] rounded-xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="max-w-2xl text-center md:text-left">
            <div className="text-xs font-mono text-[#FF4D00] uppercase tracking-wider mb-2">
              JOINT DEVELOPMENT &bull; TRIALS &bull; DEFENSE PARTNERSHIPS
            </div>
            <h3 className="font-tech text-2xl font-bold uppercase text-white tracking-wide">
              Accelerating Indian Defense Modernization
            </h3>
            <p className="text-sm text-[#94A3B8] mt-2">
              We collaborate with defense research laboratories, procurement agencies, armed forces trial units, and aerospace tier-1 integrators.
            </p>
          </div>

          <button
            onClick={() => onEnquire && onEnquire()}
            className="px-6 py-3.5 rounded bg-[#FF4D00] hover:bg-[#FF5722] text-[#0B1221] hover:text-white font-tech font-bold text-xs uppercase tracking-[0.16em] transition-all duration-300 shadow-[0_0_20px_rgba(255,77,0,0.35)] flex items-center gap-2 shrink-0"
          >
            <span>Partner With Yukti</span>
            <IconArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Capabilities;
