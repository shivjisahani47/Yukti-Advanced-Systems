import React, { useState } from 'react';
import { systemsData } from '../data/systemsData';
import SystemCard from './SystemCard';

const Systems = ({ onSelectSystem, onEnquireSystem }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Precision Strike',
    'Directed Energy / C-UAS',
    'Autonomous Strike',
    'Tactical Logistics',
    'Defense AI / Avionics',
    'ISR & Reconnaissance'
  ];

  const filteredSystems =
    activeCategory === 'All'
      ? systemsData
      : systemsData.filter((s) => s.category === activeCategory);

  return (
    <section
      id="systems"
      className="relative py-28 bg-[#0F172A] text-[#F8FAFC] overflow-hidden"
    >
      {/* Background ambient grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF4D00]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#162032] border border-[#2A3950] text-[#FF4D00] text-xs font-mono font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
            MISSION HARDWARE &amp; TACTICAL PLATFORMS
          </div>
          <h2 className="font-tech text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white mb-6">
            CORE DEFENSE <span className="text-[#FF4D00]">SYSTEMS</span>
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            High-subsonic strike drones, pulsed-power microwave counter-swarm weapons, and edge-AI avionics built for non-linear, multi-domain defense superiority.
          </p>
        </div>

        {/* Tactical Category Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            const count =
              cat === 'All'
                ? systemsData.length
                : systemsData.filter((s) => s.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-tech font-bold uppercase tracking-wider px-4 py-2 rounded-lg border whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#FF4D00] text-[#0B1221] border-[#FF4D00] shadow-[0_0_15px_rgba(255,77,0,0.35)]'
                    : 'bg-[#162032]/80 text-[#94A3B8] border-[#2A3950] hover:text-white hover:border-slate-500'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                    isSelected ? 'bg-[#0B1221]/20 text-[#0B1221]' : 'bg-[#0B1221] text-[#94A3B8]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive 3-Column Systems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSystems.map((system, idx) => (
            <SystemCard
              key={system.id}
              system={system}
              index={idx}
              onSelectSystem={onSelectSystem}
              onEnquireSystem={onEnquireSystem}
            />
          ))}
        </div>

        {/* Grid Bottom Tech Notice */}
        <div className="mt-14 p-4 rounded-lg bg-[#162032]/60 border border-[#2A3950] text-center max-w-2xl mx-auto backdrop-blur-sm">
          <p className="text-xs font-mono text-[#94A3B8]">
            <span className="text-[#FF4D00] font-bold">NOTE //</span> Custom defense configurations, payload integration, and classified technical demonstrations are available upon formal verification of defense agency credentials.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Systems;
