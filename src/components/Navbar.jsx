import React, { useState, useEffect } from 'react';
import { IconMenu, IconX, IconShield, IconChevronRight } from './Icons';

const Navbar = ({ onOpenEnquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section spy
      const sections = ['home', 'about', 'systems', 'capabilities', 'contact'];
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Systems', href: '#systems', id: 'systems' },
    { label: 'Capabilities', href: '#capabilities', id: 'capabilities' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onOpenEnquiry) {
      onOpenEnquiry();
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B1221]/95 backdrop-blur-md border-b border-[#2A3950]/80 shadow-2xl shadow-black/60 py-3'
          : 'bg-[#0B1221]/75 backdrop-blur-sm border-b border-[#2A3950]/40 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3.5 group text-left"
          >
            <div className="relative">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded bg-[#162032] border border-[#FF4D00]/60 p-1 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-[#FF4D00] group-hover:shadow-[0_0_15px_rgba(255,77,0,0.5)]">
                <img
                  src="/Yukti.jpg"
                  alt="Yukti Advanced Systems Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#FF4D00] rounded-full border-2 border-[#0B1221] animate-pulse" />
            </div>

            <div className="flex flex-col">
              <span className="font-tech text-base sm:text-lg font-bold tracking-[0.14em] uppercase text-[#F8FAFC] group-hover:text-white transition-colors">
                YUKTI ADVANCED SYSTEMS
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.18em] uppercase text-[#FF4D00] font-semibold">
                INDIAN DEFENSE &amp; AEROSPACE INNOVATION
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-xs font-tech uppercase tracking-[0.14em] font-semibold transition-all duration-200 relative py-1.5 ${
                    isActive
                      ? 'text-[#FF4D00]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF4D00] via-[#FF7549] to-transparent shadow-[0_0_8px_#FF4D00]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Header Action CTA Button */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded bg-[#162032]/80 border border-[#2A3950] text-[11px] font-mono text-[#94A3B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>HQ: MUMBAI [IND]</span>
            </div>

            <button
              onClick={handleEnquireClick}
              className="tactical-button-primary text-xs font-tech font-bold uppercase tracking-[0.16em] px-5 py-2.5 rounded bg-[#FF4D00] hover:bg-[#FF5722] text-[#0B1221] hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,77,0,0.35)] hover:shadow-[0_0_30px_rgba(255,77,0,0.6)] flex items-center gap-2"
            >
              <span>Enquire Now</span>
              <IconChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={handleEnquireClick}
              className="sm:hidden text-[11px] font-tech font-bold uppercase tracking-wider px-3 py-1.5 rounded bg-[#FF4D00] text-[#0B1221]"
            >
              Enquire
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded bg-[#162032] border border-[#2A3950] text-[#F8FAFC] hover:text-[#FF4D00] hover:border-[#FF4D00]/50 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <IconX className="w-6 h-6" /> : <IconMenu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1221]/98 border-b border-[#2A3950] backdrop-blur-xl px-5 pt-4 pb-6 transition-all duration-300">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center justify-between text-sm font-tech font-semibold uppercase tracking-[0.14em] py-2.5 px-3 rounded transition-colors ${
                    isActive
                      ? 'bg-[#162032] text-[#FF4D00] border-l-2 border-[#FF4D00]'
                      : 'text-[#94A3B8] hover:bg-[#162032]/60 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <IconChevronRight className="w-4 h-4 opacity-50" />
                </a>
              );
            })}
            <div className="pt-3 border-t border-[#2A3950] flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] px-3">
                <span>HEADQUARTERS</span>
                <span className="text-[#F8FAFC]">MUMBAI, MAHARASHTRA</span>
              </div>
              <button
                onClick={handleEnquireClick}
                className="w-full text-center py-3 rounded bg-[#FF4D00] text-[#0B1221] font-tech font-bold uppercase tracking-[0.16em] shadow-[0_0_15px_rgba(255,77,0,0.4)]"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
