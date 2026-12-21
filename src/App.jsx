import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Systems from './components/Systems';
import Capabilities from './components/Capabilities';
import Leadership from './components/Leadership';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SystemModal from './components/SystemModal';

function App() {
  const [modalSystem, setModalSystem] = useState(null);
  const [enquireSystemTitle, setEnquireSystemTitle] = useState('');

  const handleEnquireSystem = (systemTitle) => {
    setEnquireSystemTitle(systemTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenGeneralEnquiry = () => {
    setEnquireSystemTitle('General Enquiry / Partnership');
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1221] text-[#F8FAFC] font-sans antialiased selection:bg-[#FF4D00] selection:text-[#0B1221]">
      {/* Sticky Navigation Bar */}
      <Navbar onOpenEnquiry={handleOpenGeneralEnquiry} />

      <main>
        {/* Hero Section */}
        <Hero
          onExploreSystems={() => {
            const el = document.getElementById('systems');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onRequestBriefing={handleOpenGeneralEnquiry}
        />

        {/* About Section */}
        <About />

        {/* Systems Section */}
        <Systems
          onSelectSystem={(system) => setModalSystem(system)}
          onEnquireSystem={handleEnquireSystem}
        />

        {/* Capabilities Section */}
        <Capabilities onEnquire={handleOpenGeneralEnquiry} />

        {/* Leadership & Corporate Credentials Section */}
        <Leadership />

        {/* Contact & Enquiry Section */}
        <Contact
          selectedSystem={enquireSystemTitle}
          onClearSelectedSystem={() => setEnquireSystemTitle('')}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Technical Spec Inspection Modal */}
      {modalSystem && (
        <SystemModal
          system={modalSystem}
          onClose={() => setModalSystem(null)}
          onEnquireSystem={handleEnquireSystem}
        />
      )}
    </div>
  );
}

export default App;
