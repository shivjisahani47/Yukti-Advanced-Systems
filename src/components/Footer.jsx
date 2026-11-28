import React from 'react';
import { IconMapPin, IconPhone, IconMail, IconShield } from './Icons';

const Footer = () => {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#080E1A] text-[#94A3B8] border-t border-[#2A3950] relative overflow-hidden">
      {/* Subtle top glowing line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF4D00]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Brand & Mission Tagline */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded bg-[#162032] border border-[#FF4D00]/60 p-1 flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(255,77,0,0.3)]">
                <img
                  src="/Yukti.jpg"
                  alt="Yukti Advanced Systems Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-tech text-lg font-bold tracking-[0.16em] uppercase text-white">
                  YUKTI ADVANCED SYSTEMS
                </span>
                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#FF4D00]">
                  INDIAN DEFENSE &amp; AEROSPACE INNOVATION
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#94A3B8] max-w-md font-sans">
              Engineering sovereign autonomous warfare platforms, directed-energy microwave counter-UAS systems, and edge-AI avionics from Mumbai, India.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#162032] border border-[#2A3950] text-xs font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>PROUDLY INDIGENOUS // MAKE IN INDIA</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-tech text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-tech uppercase tracking-wider">
              {['Home', 'About', 'Systems', 'Capabilities', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(`#${item.toLowerCase()}`);
                    }}
                    className="hover:text-[#FF4D00] transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-[#FF4D00]">&rsaquo;</span>
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mumbai HQ Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-tech text-sm font-bold uppercase tracking-wider text-white">
              Mumbai Headquarters
            </h4>
            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex items-start gap-2.5">
                <IconMapPin className="w-4 h-4 text-[#FF4D00] shrink-0 mt-0.5" />
                <span>Mumbai, Maharashtra, India</span>
              </div>

              <div className="flex items-center gap-2.5">
                <IconPhone className="w-4 h-4 text-[#FF4D00] shrink-0" />
                <a
                  href="tel:+919619751705"
                  className="hover:text-white transition-colors"
                >
                  +91 9619751705
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <IconMail className="w-4 h-4 text-[#FF4D00] shrink-0" />
                <a
                  href="mailto:info@yuktiadvancedsystems.com"
                  className="hover:text-white transition-colors break-all"
                >
                  info@yuktiadvancedsystems.com
                </a>
              </div>

              <div className="pt-2 text-[11px] text-[#94A3B8]/80 font-mono">
                OPERATIONAL STATUS: ACTIVE // MUMBAI HQ
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 border-t border-[#2A3950]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div>
            &copy; 2026 Yukti Advanced Systems. All Rights Reserved.
          </div>
          <div className="text-[11px] text-[#94A3B8]/70 text-center sm:text-right">
            Sovereign Defense Technology &bull; Strategic Security Solutions
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
