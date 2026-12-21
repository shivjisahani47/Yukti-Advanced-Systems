import React from 'react';
import { companyHighlights } from '../data/systemsData';
import { IconShield, IconCpu, IconActivity, IconLock } from './Icons';

const About = () => {
  return (
    <section
      id="about"
      className="relative py-28 bg-[#0B1221] text-[#F8FAFC] border-t border-b border-[#2A3950]/60 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#FF4D00]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#162032]/80 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#162032] border border-[#2A3950] text-[#FF4D00] text-xs font-mono font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
            MISSION ARCHITECTURE &amp; INDIGENOUS R&amp;D
          </div>
          <h2 className="font-tech text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white mb-6">
            ENGINEERING DECISIVE <span className="text-[#FF4D00]">ASYMMETRY</span>
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Headquartered in Mumbai, Maharashtra, Yukti Advanced Systems is pioneering indigenous defense technologies engineered to protect sovereign borders, counter aerial swarm incursions, and ensure mission superiority across heavily contested electromagnetic operational theaters.
          </p>
        </div>

        {/* 2-Column High-Impact Narrative & Visual Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Column: Visual Tactical Emblem Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-[#162032]/90 border border-[#2A3950] rounded-xl p-8 backdrop-blur-md shadow-2xl overflow-hidden group hover:border-[#FF4D00]/50 transition-all duration-500">
              
              {/* Corner Tactical Brackets */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#FF4D00]" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#FF4D00]" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#FF4D00]" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#FF4D00]" />

              {/* Watermark / Tech Lines */}
              <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

              {/* Brand Logo Display */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-lg bg-[#0B1221] border border-[#2A3950] p-4 flex items-center justify-center mb-6 shadow-inner group-hover:shadow-[0_0_25px_rgba(255,77,0,0.3)] transition-all duration-300">
                  <img
                    src="/Yukti.jpg"
                    alt="Yukti Advanced Systems Brand Emblem"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/70 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="font-tech text-xl font-bold uppercase tracking-[0.18em] text-white">
                  YUKTI ADVANCED SYSTEMS
                </div>
                <div className="text-xs font-mono text-[#FF4D00] tracking-widest mt-1">
                  MUMBAI, MAHARASHTRA // INDIA
                </div>
                <p className="text-xs font-mono text-[#94A3B8] mt-3">
                  DEFENSE AEROSPACE &bull; DIRECTED ENERGY &bull; TACTICAL AI
                </p>
              </div>

              {/* HUD Footer Status */}
              <div className="mt-6 pt-4 border-t border-[#2A3950] flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
                <span>STATUS: INDIGENOUS R&amp;D</span>
                <span className="text-emerald-400">R&amp;D STATUS: ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Right Column: Key Core Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="bg-[#162032]/80 border border-[#2A3950] rounded-lg p-6 hover:border-[#FF4D00]/40 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-[#0B1221] border border-[#FF4D00]/40 text-[#FF4D00] shrink-0">
                  <IconShield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-tech text-lg font-bold uppercase text-white tracking-wide mb-2">
                    Indigenous Aerospace &amp; Autonomous Warfare
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    Designed and manufactured in Mumbai, our unmanned platforms integrate swept-wing high-speed turbojets, delta-wing loitering munitions, and hybrid quadplanes engineered to operate seamlessly without reliance on vulnerable foreign supply chains.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#162032]/80 border border-[#2A3950] rounded-lg p-6 hover:border-[#FF4D00]/40 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-[#0B1221] border border-[#FF4D00]/40 text-[#FF4D00] shrink-0">
                  <IconActivity className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-tech text-lg font-bold uppercase text-white tracking-wide mb-2">
                    Directed-Energy &amp; Non-Kinetic Counter-UAS
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    Our pulsed-power Marx generators and high-power microwave systems provide instantaneous, speed-of-light neutralization against hostile drone swarms and unshielded electronics—delivering absolute area denial at zero kinetic ammunition expenditure.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#162032]/80 border border-[#2A3950] rounded-lg p-6 hover:border-[#FF4D00]/40 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-[#0B1221] border border-[#FF4D00]/40 text-[#FF4D00] shrink-0">
                  <IconCpu className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-tech text-lg font-bold uppercase text-white tracking-wide mb-2">
                    Sub-Second Edge-AI &amp; GPS-Denied Navigation
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    By embedding neural accelerators directly on our avionics stack via ROS and MAVLink protocols, our platforms execute autonomous optical recognition, real-time target identification, and visual odometry in severely satellite-jammed combat environments.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Stat Badges / Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyHighlights.map((item, index) => (
            <div
              key={index}
              className="bg-[#162032] border border-[#2A3950] rounded-lg p-6 relative overflow-hidden group hover:border-[#FF4D00]/60 hover:shadow-[0_0_20px_rgba(255,77,0,0.15)] transition-all duration-300"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF4D00] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="font-tech text-3xl sm:text-4xl font-extrabold text-[#FF4D00] mb-2 tracking-wide">
                {item.stat}
              </div>
              <div className="font-tech text-sm font-bold uppercase text-white tracking-wider mb-2">
                {item.label}
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
