# Yukti Advanced Systems — Defense & Aerospace Web Platform

An authoritative, modern, and fully responsive defense-technology website for **Yukti Advanced Systems**, an Indian defense startup headquartered in Mumbai, Maharashtra. Engineered with tactical aerospace minimalism inspired by Anduril, Shield AI, and Lockheed Martin.

---

## 🎖️ Brand Identity & Design System

- **Official Brand Logo:** Seamlessly integrated (`Yukti.jpg`) in the sticky navigation bar and footer.
- **Color Palette:**
  - **Primary Background:** Deep Stealth Navy (`#0B1221` / `#0F172A`)
  - **Secondary Surface / Cards:** Dark Slate Gunmetal (`#162032`) with metallic borders (`#2A3950`)
  - **Tactical Accent:** Glowing Orange (`#FF4D00` / `#FF5722`) for buttons, active indicators, and hover glows
  - **Headings & Accents:** Crisp White (`#F8FAFC`)
  - **Body Copy:** Metallic Silver (`#94A3B8`)
- **Typography:** Sharp technical sans-serif fonts `Space Grotesk` & `Rajdhani` for uppercase tech headings, and `Inter` for clean body readability.
- **Visual Aesthetic:** Aerospace-grade HUD overlays, real-time Canvas radar sweep with live tactical blips, telemetry status chips, glassmorphic cards, and smooth scroll reveals.

---

## 🚀 Website Structure & Features

### A. Sticky Navigation Bar
- Left: Official Yukti logo with live pulsing status indicator.
- Center/Right: Smooth-scrolling links to `Home`, `About`, `Systems`, `Capabilities`, and `Contact`.
- CTA Button: Tactical orange `Enquire Now` button.
- Mobile: Fully responsive collapsible glassmorphic drawer menu.

### B. Hero Section
- Animated full-viewport HTML5 Canvas radar sweep with concentric range rings (10km, 25km, 50km, 100km), target vectors, and cyber grid overlay.
- Headline: *"INDIGENOUS AUTONOMOUS DEFENSE & AEROSPACE SYSTEMS"*
- Subheadline: *"Engineering next-generation unmanned aerial platforms, edge-AI targeting, and directed-energy counter-UAS solutions from Mumbai, India."*
- Dual Tactical CTAs: `Explore Our Systems` and `Request a Briefing`.
- Live Telemetry Tickers: Turbojet propulsion, HPM counter-UAS, edge-AI targeting, and 18,000 ft altitude ceiling.

### C. About Section
- High-impact indigenous R&D narrative highlighting sovereign manufacturing, non-dependence on foreign supply chains, and asymmetrical warfare dominance.
- 4 Core Stat Badges:
  1. `100% Indigenous Design` (Make-in-India defense initiative)
  2. `GPS-Denied Autonomy` (Visual odometry & sensor fusion)
  3. `High-Altitude Ready: 18,000 ft` (Extreme sub-zero Himalayan operation)
  4. `Edge-AI Powered` (Sub-second onboard neural classification)
- Visual tactical frame showcasing the official robotic eagle emblem.

### D. Core Systems Showcase (Interactive Card Grid)
Interactive 2- or 3-column card grid with category filter pills (`All`, `Precision Strike`, `Directed Energy / C-UAS`, `Autonomous Strike`, `Tactical Logistics`, `Defense AI / Avionics`, `ISR & Reconnaissance`):
1. **High-Speed Jet-Powered Strike UAV** (Precision Strike — 40 kg micro-turbojet, SDR anti-radiation homing, edge-AI top-attack)
2. **High-Power Microwave (HPM) Counter-UAS System** (Directed Energy / C-UAS — Pulsed-power Marx generators, GaN emitters, speed-of-light swarm kill)
3. **Long-Range Autonomous Loitering Munition** (Autonomous Strike — 50 HP IC engine, composite delta-wing, 6+ hour loiter)
4. **Heavy-Lift Hybrid VTOL Logistics Drone** (Tactical Logistics — Quadplane VTOL, 100 kg payload, 18,000 ft Himalayan operations)
5. **Onboard AI Targeting Module (ARIT)** (Defense AI / Avionics — Edge neural accelerator, ROS/MAVLink, GPS-denied targeting)
6. **AI-Enabled Gun Area Recce System (A-GAR-M)** (ISR & Reconnaissance — Automated artillery fall-of-shot observation, thermal tracking)
- **Deep Technical Spec Modal:** Click "View Specs" on any card to open a full technical dossier dialog.
- **Smart Pre-Selection Flow:** Click "Enquire About This System" on any card to smooth-scroll directly to the contact form with that specific system pre-selected and highlighted!

### E. Capabilities Matrix
- 4 defense engineering disciplines (`CAP-01` Edge-AI & Tactical Autonomy, `CAP-02` Directed Energy Countermeasures, `CAP-03` Extreme-Altitude Aerodynamics, `CAP-04` Anti-Radiation & EW Resilience).
- Defense partnership & trials collaboration banner.

### F. Contact & Enquiry Section (2-Column)
- **Left Column:**
  - Headquarters: Mumbai, Maharashtra, India
  - Phone: `+91 9619751705` (clickable `tel:` link)
  - Email: `info@yuktiadvancedsystems.com` (clickable `mailto:` link)
  - Security protocols & defense compliance notice.
- **Right Column (Interactive Form):**
  - Fields: Full Name, Organization / Agency, Official Email Address, Phone Number, System of Interest dropdown, and Operational Requirements.
  - Client-side validation with real-time error messaging.
  - Tactical Confirmation Screen upon submission displaying a military Enquiry Reference ID (e.g. `YAS-2026-XXXX`), timestamp, submission summary, and reset option.

### G. Footer
- Official Yukti logo, mission tagline, quick nav links, Mumbai contact coordinates, Make-in-India badge, and copyright notice (`© 2026 Yukti Advanced Systems. All Rights Reserved.`).

---

## 🛠️ Project Structure

```
Yukti Website/
├── index.html                   # Production-ready entrypoint & standalone preview
├── package.json                 # React 18, Vite, Tailwind CSS configurations
├── vite.config.js               # Vite bundler configuration
├── tailwind.config.js           # Defense color palette & typography tokens
├── postcss.config.js            # PostCSS configuration
├── dev-server.js                # Zero-dependency local Node server
├── node.cmd                     # Node launcher script
├── Yukti.jpg                    # Official Yukti Advanced Systems Brand Logo
├── yukti-advanced-systems-website.zip # 1-click GoDaddy cPanel deployment archive
├── assets/                      # High-resolution defense imagery & diagrams
│   ├── ai-module.png
│   ├── drone.png
│   ├── hpm-diagram.png
│   ├── hpm-system.png
│   ├── jet-strike-uav.png
│   ├── loitering-munition.png
│   ├── recce-system.png
│   └── Yukti.jpg
├── dist/                        # Pre-compiled static distribution
└── src/
    ├── main.jsx                 # React root mount
    ├── App.jsx                  # Main application orchestrator
    ├── index.css                # Tailwind directives & tactical HUD styling
    ├── components/
    │   ├── Navbar.jsx           # Sticky navigation & mobile drawer
    │   ├── Hero.jsx             # Dark tactical hero with dual CTAs
    │   ├── RadarCanvas.jsx      # HTML5 Canvas real-time radar sweep
    │   ├── About.jsx            # Indigenous defense R&D overview & stats
    │   ├── Systems.jsx          # Core systems showcase & category filters
    │   ├── SystemCard.jsx       # Tactical system card with spec bullets
    │   ├── SystemModal.jsx      # Detailed technical architecture dossier
    │   ├── Capabilities.jsx     # Defense engineering capabilities matrix
    │   ├── Contact.jsx          # 2-column contact & validated enquiry form
    │   ├── Footer.jsx           # Mumbai HQ details & copyright
    │   └── Icons.jsx            # Aerospace-grade SVG vector icons
    └── data/
        └── systemsData.js       # Structured specifications for all 6 systems
```

---

## 💻 How to Run Locally

### Option 1: Built-in Dev Server (Immediate, No Setup Required)
Run:
```cmd
.\node.cmd dev-server.js
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Option 2: Vite Dev Server
When Node and npm are available in your path:
```bash
npm install
npm run dev
```

### Option 3: Direct Browser Launch
Simply double-click `index.html` or `dist/index.html` in Windows Explorer to open directly in Google Chrome or Microsoft Edge.

---

## 🌐 GoDaddy cPanel Deployment

1. Sign in to your GoDaddy cPanel dashboard.
2. Open **File Manager** and navigate to `public_html` (or your domain's document root).
3. Upload `yukti-advanced-systems-website.zip`.
4. Right-click and choose **Extract**.
5. Verify that `index.html`, `Yukti.jpg`, and the `assets/` directory are situated directly in `public_html`.
6. Visit your domain (e.g., `yuktiadvancedsystems.com`)!
