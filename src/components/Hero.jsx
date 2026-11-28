import React from 'react';
import RadarCanvas from './RadarCanvas';
import { IconArrowRight, IconShield, IconCrosshair, IconZap, IconPlane } from './Icons';

const Hero = ({ onExploreSystems, onRequestBriefing }) => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-[#0B1221] via-[#0F172A] to-[#0B1221]"
    >
      {/* Tactical Canvas Radar Overlay */}
      <RadarCanvas />

      {/* Cyber Grid Lines Overlay */}
      <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />

      {/* Vignette Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,77,0,0.06)_0%,rgba(11,18,33,0.85)_65%,#0B1221_100%)] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Tactical Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#162032]/90 border border-[#2A3950] text-xs font-mono text-[#94A3B8] mb-8 backdrop-blur-md shadow-lg shadow-black/40">
          <span className="w-2 h-2 rounded-full bg-[#FF4D00] animate-pulse" />
          <span className="text-[#FF4D00] font-bold">TACTICAL DEFENSE PROTOCOL</span>
          <span className="text-[#2A3950]">|</span>
          <span>MUMBAI R&amp;D COMMAND</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-tech text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-[0.04em] text-[#F8FAFC] leading-[1.05] max-w-5xl mb-4">
          NEXT-GENERATION<br />
          DEFENSE<br />
          TECHNOLOGIES
        </h1>

        {/* Tagline */}
        <div className="font-mono text-xs sm:text-sm md:text-base font-semibold tracking-[0.25em] uppercase text-[#94A3B8] mb-6">
          LIMITLESS REACH. LETHAL PRECISION.
        </div>

        {/* Subheadline */}
        <p className="text-base sm:text-lg md:text-xl font-normal text-[#94A3B8] max-w-3xl leading-relaxed mb-10 font-sans">
          Engineering next-generation unmanned aerial platforms, edge-AI targeting, and directed-energy counter-UAS solutions from Mumbai, India.
        </p>

        {/* Dual CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16">
          <button
            onClick={() => onExploreSystems ? onExploreSystems() : scrollTo('systems')}
            className="w-full sm:w-auto px-8 py-4 rounded bg-[#FF4D00] hover:bg-[#FF5722] text-[#0B1221] hover:text-white font-tech font-bold text-sm uppercase tracking-[0.16em] transition-all duration-300 shadow-[0_0_25px_rgba(255,77,0,0.4)] hover:shadow-[0_0_40px_rgba(255,77,0,0.7)] flex items-center justify-center gap-3 group"
          >
            <span>Explore Our Systems</span>
            <IconArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => onRequestBriefing ? onRequestBriefing() : scrollTo('contact')}
            className="w-full sm:w-auto px-8 py-4 rounded bg-[#162032]/80 hover:bg-[#162032] border border-[#2A3950] hover:border-[#FF4D00]/60 text-[#F8FAFC] font-tech font-bold text-sm uppercase tracking-[0.16em] transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-3 group"
          >
            <IconShield className="w-4 h-4 text-[#FF4D00] transition-transform group-hover:scale-110" />
            <span>Request a Briefing</span>
          </button>
        </div>

        {/* Tactical HUD Telemetry Ticker */}
        <div className="w-full max-w-5xl grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-[#2A3950]/60">
          <div className="bg-[#162032]/60 border border-[#2A3950]/80 rounded p-3 text-left backdrop-blur-sm hover:border-[#FF4D00]/40 transition-colors">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-1">
              <span>PLATFORMS</span>
              <IconPlane className="w-3.5 h-3.5 text-[#FF4D00]" />
            </div>
            <div className="font-tech text-sm sm:text-base font-bold text-[#F8FAFC] tracking-wide">
              AUTONOMOUS STRIKE &amp; ISR
            </div>
            <div className="text-[10px] text-emerald-400 font-mono mt-0.5">HIGH-SUBSONIC CAPABLE</div>
          </div>

          <div className="bg-[#162032]/60 border border-[#2A3950]/80 rounded p-3 text-left backdrop-blur-sm hover:border-[#FF4D00]/40 transition-colors">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-1">
              <span>COUNTER-UAS</span>
              <IconZap className="w-3.5 h-3.5 text-[#FF4D00]" />
            </div>
            <div className="font-tech text-sm sm:text-base font-bold text-[#F8FAFC] tracking-wide">
              DIRECTED-ENERGY DEFENSE
            </div>
            <div className="text-[10px] text-emerald-400 font-mono mt-0.5">SWARM NEUTRALIZATION</div>
          </div>

          <div className="bg-[#162032]/60 border border-[#2A3950]/80 rounded p-3 text-left backdrop-blur-sm hover:border-[#FF4D00]/40 transition-colors">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-1">
              <span>AUTONOMY</span>
              <IconCrosshair className="w-3.5 h-3.5 text-[#FF4D00]" />
            </div>
            <div className="font-tech text-sm sm:text-base font-bold text-[#F8FAFC] tracking-wide">
              GPS-DENIED EDGE AI
            </div>
            <div className="text-[10px] text-emerald-400 font-mono mt-0.5">SECURE AVIONICS SYNC</div>
          </div>

          <div className="bg-[#162032]/60 border border-[#2A3950]/80 rounded p-3 text-left backdrop-blur-sm hover:border-[#FF4D00]/40 transition-colors">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-1">
              <span>LOGISTICS</span>
              <IconShield className="w-3.5 h-3.5 text-[#FF4D00]" />
            </div>
            <div className="font-tech text-sm sm:text-base font-bold text-[#F8FAFC] tracking-wide">
              EXTREME-ALTITUDE VTOL
            </div>
            <div className="text-[10px] text-emerald-400 font-mono mt-0.5">STRATEGIC RESUPPLY</div>
          </div>
        </div>

      </div>

      {/* Decorative Bottom Corner Angle Flairs */}
      <div className="absolute bottom-4 left-6 hidden md:block text-[10px] font-mono text-[#94A3B8]/60">
        SYS_ID: YUKTI-SYS-2026 // READY
      </div>
      <div className="absolute bottom-4 right-6 hidden md:block text-[10px] font-mono text-[#94A3B8]/60">
        DEFENSE TECHNOLOGY // INDIGENOUS
      </div>
    </section>
  );
};

export default Hero;
