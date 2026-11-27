export interface DisciplineItem {
  id: string;
  title: string;
  category: 'water' | 'solar' | 'treatment' | 'fire' | 'hvac' | 'generator';
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  brands: string[];
  stats: string;
}

export interface BrandItem {
  name: string;
  origin: string;
  flag: string;
  category: string;
  logo: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'water' | 'solar' | 'treatment' | 'fire' | 'hvac';
  location: string;
  image: string;
  clientType: string;
  description: string;
}

export const COMPANY_INFO = {
  name: "Elemech Solution One Member P.L.C.",
  shortName: "ELEMECH Solution",
  founded: "November 2024",
  status: "Licensed Electro-Mechanical Engineering Contractor",
  headquarters: "Addis Ababa, Ethiopia",
  phones: [
    "+251 911 17 35 04",
    "+251 910 87 60 20"
  ],
  emails: [
    "info@elemech-solution.com.et",
    "Elemechsol123@gmail.com"
  ],
  website: "https://elemech-solution.com.et/",
  hours: "Monday – Friday: 8:30 AM – 5:30 PM | Saturday: 9:00 AM – 1:00 PM (EAT)",
  emergency: "24/7 Rapid On-Call Dispatch Available"
};

export const METRICS = [
  { value: "150+", label: "Turnkey Projects Delivered", description: "Successfully commissioned across Ethiopia" },
  { value: "50+", label: "Enterprise & NGO Clients", description: "Trusted partner for international missions" },
  { value: "12+", label: "Global OEM Partnerships", description: "Direct sourcing from Europe, Asia & the Americas" },
  { value: "24/7", label: "Emergency SLA Support", description: "Continuous system monitoring and field dispatch" },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: "water-pumps",
    title: "Water Pumps & Pressure Boosting",
    category: "water",
    subtitle: "Hydraulic Engineering & Fluid Transfer",
    description: "High-performance booster skids, deep-well borehole submersibles, and automated pressure management systems for domestic, commercial, and industrial facilities.",
    image: "/assets/images/water-pump.jpg",
    features: [
      "VFD constant-pressure booster pumps for multi-story buildings",
      "Multi-stage deep-well borehole submersible pumps",
      "High-head construction & mining slurry dewatering pumps",
      "In-line hydronic & chilled water circulation units",
      "Intelligent control boards with phase loss & dry-run safety"
    ],
    brands: ["Grundfos (Denmark)", "Pedrollo (Italy)", "Pentax (Italy)"],
    stats: "Up to 500 m³ / hr Flow Capacity"
  },
  {
    id: "solar-pumping",
    title: "Solar Water Pumping & Clean Energy",
    category: "solar",
    subtitle: "Renewable Off-Grid & Hybrid Power",
    description: "Complete PV-driven water pumping stations eliminating ongoing diesel expenses for agricultural irrigation, livestock feeding, and off-grid community water access.",
    image: "/assets/images/solar.jpg",
    features: [
      "Solar borehole & surface pumping systems with zero fuel cost",
      "Tier-1 high-conversion monocrystalline PV modules",
      "Precision MPPT charge controllers & pure sine-wave inverters",
      "Lithium-iron-phosphate (LiFePO4) & Gel energy storage",
      "Automated hybrid generator-to-solar synchronization switchgear"
    ],
    brands: ["Lorentz (Germany)", "Longi (China)", "Copex", "Steca"],
    stats: "100% Zero Recurring Diesel Overhead"
  },
  {
    id: "water-treatment",
    title: "Water Treatment & Membrane Filtration",
    category: "treatment",
    subtitle: "Purification & Water Security",
    description: "Multi-barrier physical, chemical, and membrane desalination plants engineered to eliminate heavy metals, fluorides, and microbes to meet WHO drinking water standards.",
    image: "/assets/images/treatment.jpg",
    features: [
      "Commercial & industrial Reverse Osmosis (RO) plants",
      "Ultrafiltration (UF) multi-barrier sediment & biological barriers",
      "Ion-exchange water softening for boiler feed & scale prevention",
      "Automated chemical dosing & Ultraviolet (UV) disinfection",
      "On-site laboratory water quality analysis & custom formulation"
    ],
    brands: ["Elemech RO Systems", "Dow Filmtec Membranes"],
    stats: "TDS Reduction > 99.2%"
  },
  {
    id: "firefighting",
    title: "Fire Protection & Suppression Systems",
    category: "fire",
    subtitle: "NFPA Life Safety & Wet Protection",
    description: "Certified fire pump packages, automatic sprinkler networks, and clean agent gas suppression guarding personnel, infrastructure, and high-value equipment.",
    image: "/assets/images/firefighting.jpg",
    features: [
      "NFPA-compliant diesel, electric, and jockey fire pump skids",
      "Wet-pipe, dry-pipe, and pre-action sprinkler distribution",
      "Internal fire hose cabinets, landing valves, and external hydrants",
      "Clean agent gaseous flooding for server rooms & substations",
      "Multi-class certified portable fire extinguishers (ABC, CO2, Foam)"
    ],
    brands: ["Grundfos Fire (Denmark)", "Nafeco (UAE)"],
    stats: "Certified NFPA Compliant"
  },
  {
    id: "hvac",
    title: "HVAC & Climate Control Engineering",
    category: "hvac",
    subtitle: "Air Quality, Ventilation & Cooling",
    description: "Precision temperature, humidity, and airflow regulation systems engineered for commercial high-rises, hospitals, and industrial cleanrooms.",
    image: "/assets/images/hvac.jpg",
    features: [
      "Central Air Handling Units (AHUs) & chilled water fan coils",
      "Galvanized sheet metal duct networks & linear diffusers",
      "High-static industrial exhaust blowers & smoke spill fans",
      "Sterile HEPA air filtration for surgical theaters & cleanrooms",
      "Microprocessor-driven VRF/VRV climate automation"
    ],
    brands: ["Elemech Air Solutions", "Carrier / Daikin Compatible"],
    stats: "Sterile Cleanroom ISO Class 5–8"
  },
  {
    id: "generators",
    title: "Diesel Generators & Standby Power",
    category: "generator",
    subtitle: "Zero-Downtime Auxiliary Infrastructure",
    description: "Heavy-duty soundproofed diesel power plants equipped with instantaneous Automatic Transfer Switches (ATS) ensuring continuous mission-critical operation.",
    image: "/assets/images/generator.jpg",
    features: [
      "Silent & super-silent canopy diesel generators (15 kVA – 1,000+ kVA)",
      "Automatic Transfer Switches (ATS) with mains-failure autostart",
      "Multi-generator synchronization & intelligent load shedding",
      "Bulk fuel storage systems, day tanks & transfer pumps",
      "Comprehensive preventative maintenance & genuine parts overhaul"
    ],
    brands: ["Perkins (UK)", "Atlas Copco (Sweden)", "Kohler (USA)"],
    stats: "15 kVA to 1,000+ kVA Capacity"
  }
];

export const BRANDS: BrandItem[] = [
  { name: "Grundfos", origin: "Denmark", flag: "🇩🇰", category: "Water Pumps & Firefighting", logo: "/assets/images/brands/grundfos.png", description: "Global pioneer in intelligent pumping solutions" },
  { name: "Pedrollo", origin: "Italy", flag: "🇮🇹", category: "Surface & Booster Pumps", logo: "/assets/images/brands/pedrollo.jpeg", description: "Precision Italian electro-pump manufacturing" },
  { name: "Pentax", origin: "Italy", flag: "🇮🇹", category: "Industrial Pumps & Drainage", logo: "/assets/images/brands/pentax.png", description: "Heavy-duty hydraulic engineering" },
  { name: "Lorentz", origin: "Germany", flag: "🇩🇪", category: "Solar Water Pumping", logo: "/assets/images/brands/lorentz.jpg", description: "Market-leading solar water pump systems" },
  { name: "Longi Solar", origin: "China", flag: "🇨🇳", category: "Monocrystalline PV Panels", logo: "/assets/images/brands/longi.jpeg", description: "World's premier Tier-1 solar cell manufacturer" },
  { name: "Perkins", origin: "United Kingdom", flag: "🇬🇧", category: "Diesel Generator Engines", logo: "/assets/images/brands/perkins.jpg", description: "World-renowned industrial diesel power engines" },
  { name: "Atlas Copco", origin: "Sweden", flag: "🇸🇪", category: "Silent Diesel Generators", logo: "/assets/images/brands/atlas-copco.jpeg", description: "Sustainable industrial power and compressors" },
  { name: "Kohler", origin: "United States", flag: "🇺🇸", category: "Enterprise Power Systems", logo: "/assets/images/brands/kohler.png", description: "Resilient emergency power generation & switchgear" },
  { name: "Nafeco", origin: "United Arab Emirates", flag: "🇦🇪", category: "Firefighting Equipment", logo: "/assets/images/brands/nafeco.png", description: "Certified life-safety and suppression technologies" },
  { name: "Copex", origin: "China", flag: "🇨🇳", category: "Solar Electronics & Inverters", logo: "/assets/images/brands/copex.jpeg", description: "High-efficiency PV balance of plant electronics" }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Multi-Stage Booster Pumping Skid",
    category: "water",
    location: "Addis Ababa, Ethiopia",
    clientType: "Commercial Hospitality (Hotel Complex)",
    image: "/assets/images/water-pump.jpg",
    description: "Triplex variable speed pressure boosting system ensuring constant potable water distribution across a multi-story hotel facility."
  },
  {
    id: "proj-2",
    title: "Deep-Well Solar Borehole Installation",
    category: "solar",
    location: "Oromia Region, Ethiopia",
    clientType: "Humanitarian NGO & Community Access",
    image: "/assets/images/solar.jpg",
    description: "Lorentz-powered 15 kWp solar pumping station providing clean drinking water for over 4,500 residents without recurring fuel overhead."
  },
  {
    id: "proj-3",
    title: "Industrial Reverse Osmosis (RO) Plant",
    category: "treatment",
    location: "Bishoftu Industrial Corridor",
    clientType: "Agro-Processing & Bottling Facility",
    image: "/assets/images/treatment.jpg",
    description: "25,000 Liters/Day dual-stage membrane filtration unit delivering ultra-pure process water compliant with international food standards."
  },
  {
    id: "proj-4",
    title: "Certified Wet Fire Suppression Skid",
    category: "fire",
    location: "Bole District, Addis Ababa",
    clientType: "High-Rise Commercial Office Tower",
    image: "/assets/images/firefighting.jpg",
    description: "NFPA-standard diesel main pump, electric auxiliary, and pressure-sustaining jockey pump assembly linked to building fire sprinkler network."
  },
  {
    id: "proj-5",
    title: "Mechanical Air Handling & Ventilation",
    category: "hvac",
    location: "Addis Ababa, Ethiopia",
    clientType: "Government Ministry Complex",
    image: "/assets/images/hvac.jpg",
    description: "Centralized Air Handling Units (AHUs), galvanized ventilation ductwork, and HEPA filter banks engineered for maximum energy efficiency."
  },
  {
    id: "proj-6",
    title: "Intelligent VFD Motor Control Center",
    category: "water",
    location: "Addis Ababa, Ethiopia",
    clientType: "Industrial Manufacturing Plant",
    image: "/assets/images/control-board.jpg",
    description: "Custom-built electrical panel featuring automated dry-run prevention, voltage spike protection, and SCADA monitoring integration."
  }
];

export const LIFECYCLE_STEPS = [
  {
    step: "01",
    title: "Diagnostic Site Survey",
    description: "On-site hydraulic head measurement, borehole yield evaluation, electrical load audit, water chemical analysis, and solar irradiance mapping."
  },
  {
    step: "02",
    title: "Custom Engineering & Sourcing",
    description: "Preparation of detailed CAD schematics, Bill of Quantities (BOQ), and direct procurement from accredited European, American, and Asian OEM factories."
  },
  {
    step: "03",
    title: "Certified Turnkey Installation",
    description: "Mechanical assembly, electrical cabling, pressure testing, electrical load balancing, and automated transfer switch testing under full load."
  },
  {
    step: "04",
    title: "Commissioning & 24/7 SLA",
    description: "Operator capacity building, formal warranty handover, scheduled preventative maintenance contracts, and 24/7 on-call emergency field dispatch."
  }
];
