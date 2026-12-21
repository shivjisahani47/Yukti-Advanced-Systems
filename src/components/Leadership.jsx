import React from 'react';
import { IconShield, IconArrowRight, IconCheckCircle } from './Icons';

const Leadership = () => {
  const credentials = [
    {
      label: 'MCA Incorporated Private Limited',
      sub: 'CIN: U30304MH2026PTC477581'
    },
    {
      label: 'Udyam MSME Registered',
      sub: 'Government of India Enterprise'
    },
    {
      label: 'Indigenous Make-in-India R&D',
      sub: 'Sovereign Defense Innovation'
    }
  ];

  return (
    <section
      id="leadership"
      className="relative py-24 bg-[#0B1221] text-[#F8FAFC] border-t border-[#2A3950]/60 overflow-hidden"
    >
      {/* Background ambient lighting & grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-15 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#FF4D00]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#162032] border border-[#2A3950] text-[#FF4D00] text-xs font-mono font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
            LEADERSHIP &amp; CORPORATE CREDENTIALS
          </div>
          <h2 className="font-tech text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white mb-4">
            FOUNDING <span className="text-[#FF4D00]">LEADERSHIP</span>
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Backed by independent defense R&amp;D and formal corporate incorporation under Indian statutory frameworks.
          </p>
        </div>

        {/* Leadership Card */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-[#162032] border border-[#2A3950] rounded-xl p-8 sm:p-10 relative overflow-hidden group hover:border-[#FF4D00]/60 transition-all duration-300 shadow-2xl">
            {/* Tactical Corner Brackets */}
            <div className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#FF4D00]" />
            <div className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#FF4D00]" />
            <div className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#FF4D00]" />
            <div className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#FF4D00]" />

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
              {/* Monogram Emblem */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#0B1221] border border-[#FF4D00]/50 flex items-center justify-center shrink-0 shadow-[0_0_25px_rgba(255,77,0,0.2)]">
                <span className="font-tech text-2xl sm:text-3xl font-extrabold text-[#FF4D00] tracking-wider">
                  SS
                </span>
              </div>

              {/* Bio Details */}
              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#0B1221] border border-[#2A3950] text-[11px] font-mono uppercase tracking-widest text-[#FF4D00] mb-2">
                  <IconShield className="w-3.5 h-3.5" />
                  <span>Founder &amp; Director</span>
                </div>
                <h3 className="font-tech text-2xl sm:text-3xl font-extrabold uppercase text-white tracking-wide mb-3">
                  Shivji Sahani
                </h3>
                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6 font-sans">
                  B.Sc. in Chemistry &amp; Physics with 2.5+ years of independent R&amp;D in unmanned aerial systems, propulsion, directed-energy countermeasures, and Edge-AI avionics.
                </p>

                <a
                  href="https://www.linkedin.com/in/shivji-sahani-32221b2b8/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded bg-[#FF4D00]/15 hover:bg-[#FF4D00] text-[#FF4D00] hover:text-[#0B1221] border border-[#FF4D00]/50 hover:border-[#FF4D00] font-tech font-bold text-xs uppercase tracking-[0.14em] transition-all duration-300"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn Profile</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Corporate Credentials Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {credentials.map((cred, idx) => (
            <div
              key={idx}
              className="bg-[#162032]/80 border border-[#2A3950] rounded-lg px-5 py-4 flex items-center gap-3.5 hover:border-[#FF4D00]/50 transition-all duration-300"
            >
              <div className="p-2 rounded bg-[#0B1221] border border-[#FF4D00]/40 text-[#FF4D00] shrink-0">
                <IconCheckCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-tech text-sm font-bold uppercase text-white tracking-wide leading-snug">
                  {cred.label}
                </div>
                <div className="text-[11px] font-mono text-[#94A3B8] mt-0.5 truncate">
                  {cred.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Leadership;
