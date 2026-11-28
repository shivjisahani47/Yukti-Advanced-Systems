export const systemsData = [
  {
    id: "strike-uav",
    title: "High-Speed Jet-Powered Strike UAV",
    category: "Precision Strike",
    tagline: "High-speed tactical platform engineered for precision strike operations.",
    summary: "Advanced unmanned aerial platform designed for tactical interdiction, autonomous mission execution, and precision target engagement in contested operational environments.",
    specs: [
      { label: "Platform Type", value: "High-Speed Tactical Strike UAV" },
      { label: "Mission Role", value: "Precision Strike & SEAD Operations" },
      { label: "Guidance Architecture", value: "Autonomous GPS-Denied Navigation" },
      { label: "Operational Envelope", value: "High-Subsonic Rapid Tactical Ingress" }
    ],
    highlights: [
      "Autonomous Terminal Engagement",
      "Low Observable Signature Fuselage",
      "Contested Airspace Survivability",
      "Electronic Warfare Resilience"
    ],
    missionRole: "Precision interdiction of high-value tactical positions, defense infrastructure neutralization, and deep tactical strike missions."
  },
  {
    id: "hpm-cuas",
    title: "High-Power Microwave (HPM) Counter-UAS System",
    category: "Directed Energy / C-UAS",
    tagline: "Speed-of-light swarm defeat with non-kinetic neutralization.",
    summary: "Directed-energy air defense solution engineered to neutralize hostile drone swarms and aerial electronic systems through instantaneous, non-kinetic energy emission.",
    specs: [
      { label: "System Class", value: "Counter-UAS Directed Energy System" },
      { label: "Target Engagement", value: "Instantaneous Swarm Neutralization" },
      { label: "Coverage Arc", value: "Wide-Area Airspace Perimeter Defense" },
      { label: "Deployment Options", value: "Mobile & Static Facility Shielding" }
    ],
    highlights: [
      "Zero Ammunition Expenditure Per Interception",
      "Effective Against Coordinated Drone Swarms",
      "Directional Protective Area Denial",
      "Rapid Cyclic Re-Engagement Capability"
    ],
    missionRole: "Perimeter air defense for forward operating bases, critical military infrastructure, naval formations, and border tactical corridors."
  },
  {
    id: "loitering-munition",
    title: "Long-Range Autonomous Loitering Munition",
    category: "Autonomous Strike",
    tagline: "Persistent tactical surveillance and precision engagement platform.",
    summary: "Autonomous loitering system designed for persistent surveillance, real-time target recognition, and precision terminal engagement against moving or fortified tactical assets.",
    specs: [
      { label: "Platform Type", value: "Tactical Autonomous Loitering System" },
      { label: "Operational Role", value: "Persistent ISR & Precision Strike" },
      { label: "Targeting System", value: "Autonomous Optical Target Lock & Track" },
      { label: "Deployment Profile", value: "Rapid-Launch Contested Frontlines" }
    ],
    highlights: [
      "Extended Area Loiter & Reconnaissance",
      "Operator-in-the-Loop Abort & Re-Engagement",
      "Low Acoustic & Thermal Infrared Signature",
      "Precision Terminal Guidance Architecture"
    ],
    missionRole: "Long-duration hunting and precision destruction of mobile artillery, air defense nodes, and logistics corridors in deeply contested operational zones."
  },
  {
    id: "vtol-logistics",
    title: "Heavy-Lift Hybrid VTOL Logistics Drone",
    category: "Tactical Logistics",
    tagline: "High-capacity autonomous resupply for extreme terrain and high-altitude deployments.",
    summary: "Runway-independent hybrid vertical takeoff and landing platform engineered for heavy-payload transport, automated cargo delivery, and strategic resupply in rugged frontiers.",
    specs: [
      { label: "Architecture", value: "Runway-Independent Hybrid VTOL" },
      { label: "Mission Role", value: "Autonomous Heavy-Payload Logistics" },
      { label: "Terrain Rating", value: "High-Altitude & Extreme Cold Certified" },
      { label: "Delivery Profile", value: "Precision Cargo Release & Winch Handling" }
    ],
    highlights: [
      "Zero-Runway Vertical Takeoff & Landing",
      "High-Altitude Operational Frontier Capability",
      "Autonomous Waypoint & Resupply Mission Profile",
      "Redundant Multi-Motor Safety Architecture"
    ],
    missionRole: "Mission-critical resupply of supplies, equipment, and sensors to remote high-altitude military posts without exposing personnel or manned aircraft to hostile fire."
  },
  {
    id: "arit-module",
    title: "Onboard AI Targeting Module (ARIT)",
    category: "Defense AI / Avionics",
    tagline: "Edge-computing autonomous intelligence and targeting for unmanned platforms.",
    summary: "Ruggedized onboard edge-AI computing module enabling automated target detection, classification, and autonomous navigation for aerial systems operating in denied environments.",
    specs: [
      { label: "System Function", value: "Autonomous Target Recognition & Tracking" },
      { label: "Platform Compatibility", value: "Modular UAV & Avionics Integration" },
      { label: "Navigation Support", value: "GPS-Denied Visual Odometry Guidance" },
      { label: "Hardware Profile", value: "Ruggedized Low-SWaP Airborne Unit" }
    ],
    highlights: [
      "Sub-Second Onboard Neural Target Classification",
      "Robust Anti-Spoofing & Denied-Environment Tracking",
      "Standard Military Protocol Interoperability",
      "Environmental & Vibration Ruggedization"
    ],
    missionRole: "Upgrades standard unmanned platforms into autonomous tactical agents capable of detecting camouflage, armored vehicles, and assets in electronic-warfare dense zones."
  },
  {
    id: "agar-recce",
    title: "AI-Enabled Gun Area Recce System (A-GAR-M)",
    category: "ISR & Reconnaissance",
    tagline: "Tactical area reconnaissance and automated target observation for forward units.",
    summary: "Dedicated observation module delivering automated target recognition, impact assessment, and remote situational awareness for artillery and forward combat teams.",
    specs: [
      { label: "Primary Role", value: "Automated Gun Area Recce & Fall-of-Shot Observation" },
      { label: "Optics Suite", value: "Day / Night Dual Electro-Optical Payload" },
      { label: "Processing", value: "Real-Time Tactical Situational Analysis" },
      { label: "Deployment Profile", value: "Mast-Mounted & Forward Scout Integration" }
    ],
    highlights: [
      "Automated Fall-of-Shot Impact Assessment",
      "Direct Tactical Integration with Command Units",
      "Continuous Day / Night Perimeter Reconnaissance",
      "Automated Vehicle & Target Classification"
    ],
    missionRole: "Empowers artillery commanders and forward observers with rapid target acquisition, laser-accurate targeting data, and immediate ballistic feedback without danger to personnel."
  }
];

export const companyHighlights = [
  {
    stat: "100%",
    label: "Indigenous Design",
    desc: "Engineered from scratch in Mumbai, India in alignment with the Make-in-India defense initiative."
  },
  {
    stat: "GPS-Denied",
    label: "Autonomous Navigation",
    desc: "Robust computer-vision odometry and sensor-fusion navigation immune to satellite jamming."
  },
  {
    stat: "High-Altitude",
    label: "Frontier Capable",
    desc: "Engineered for extreme cold, rarefied air, and turbulence in rugged high-altitude frontiers."
  },
  {
    stat: "Edge-AI",
    label: "Sub-Second Targeting",
    desc: "Onboard neural processing providing instantaneous classification without remote cloud reliance."
  }
];

export const capabilitiesData = [
  {
    icon: "Cpu",
    code: "CAP-01",
    title: "Edge-AI & Tactical Autonomy",
    desc: "Ultra-low-latency neural inference embedded directly on UAV flight controllers for real-time target recognition, obstacle evasion, and multi-agent swarm collaboration without telemetry tether."
  },
  {
    icon: "Radio",
    code: "CAP-02",
    title: "Directed-Energy & RF Countermeasures",
    desc: "Pulsed-power and solid-state microwave emitters designed to instantly disable hostile drone swarms and unshielded RF avionics across high-threat air corridors."
  },
  {
    icon: "Wind",
    code: "CAP-03",
    title: "Extreme-Altitude Aerodynamics",
    desc: "Specialized hybrid propulsion and heavy-lift quadplane aerodynamics purpose-built for extreme high-altitude passes, ensuring mission-critical payload delivery where conventional platforms fail."
  },
  {
    icon: "ShieldAlert",
    code: "CAP-04",
    title: "Anti-Radiation & EW Resilience",
    desc: "RF tracking and anti-radiation seekers built to locate, track, and suppress enemy radar emitters and jamming nodes under severe electronic warfare environments."
  }
];
