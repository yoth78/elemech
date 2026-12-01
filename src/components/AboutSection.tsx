import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Compass, Target, Shield, Cpu, RefreshCw, Clock, Globe2, Check, PackageCheck, Wrench, ClipboardCheck } from "lucide-react";

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "vision" | "expertise" | "pillars" | "sectors">("overview");

  const expertise = [
    {
      icon: PackageCheck,
      title: "Supply & Delivery",
      description: "Timely procurement and transportation of authentic, certified products from globally recognized manufacturers.",
    },
    {
      icon: Wrench,
      title: "Installation & Maintenance",
      description: "Comprehensive field setup, commissioning, and ongoing system care to ensure optimal performance and longevity.",
    },
    {
      icon: ClipboardCheck,
      title: "Consulting & Training",
      description: "Expert technical advice and hands-on training for client personnel to ensure proper system operation and maintenance.",
    },
  ];

  const missionPoints = [
    "Understanding client goals thoroughly and aligning our services to meet their specific needs.",
    "Continuously improving to become the most trusted provider of electro-mechanical solutions.",
    "Enhancing client satisfaction through excellence in product delivery and after-sales support.",
  ];

  const visionPoints = [
    "Provide tailored solutions that meet the unique needs of every client.",
    "Foster strong relationships by ensuring satisfaction through quality services.",
    "Be recognized as the go-to partner for all water and energy system requirements.",
  ];

  const pillars = [
    {
      icon: Cpu,
      title: "Engineering Rigor",
      description: "ISO and DIN-aligned hydraulic modeling, precise electrical load balancing, and stringent field quality testing.",
    },
    {
      icon: RefreshCw,
      title: "Sustainable Stewardship",
      description: "High-efficiency solar water pumping and energy-conserving motors to minimize emissions and operating expense.",
    },
    {
      icon: Shield,
      title: "Turnkey Accountability",
      description: "Single-source responsibility from diagnostic survey through international procurement to installation and handover.",
    },
    {
      icon: Clock,
      title: "24/7 SLA Response",
      description: "On-call emergency dispatch, scheduled preventative servicing, and genuine OEM spare parts availability.",
    },
  ];

  const sectors = [
    { name: "Humanitarian & Development NGOs", desc: "Remote solar boreholes, refugee water filtration, and emergency generators." },
    { name: "Commercial & Hospitality", desc: "Constant-pressure booster skids, HVAC ventilation, and fire sprinkler systems." },
    { name: "Industrial & Agro-Processing", desc: "Heavy dewatering pumps, process water treatment, and continuous prime power." },
    { name: "Government & Public Works", desc: "Municipal water stations, climate control, and life safety systems." },
    { name: "General Contractors", desc: "Integrated MEP sub-contracting, switchboard assemblies, and wet fire distribution." },
    { name: "Residential Developments", desc: "Domestic booster pumps, rooftop solar PV arrays, and backup generators." },
  ];

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "vision", label: "Vision & Mission" },
    { id: "expertise", label: "Our Expertise" },
    { id: "pillars", label: "Strategic Pillars" },
    { id: "sectors", label: "Client Sectors" },
  ];

  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header — Scandinavian style */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
              About the Company
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
            Built on Rigorous Engineering
            <br />&amp; Enduring Client Partnerships
          </h2>
          <p className="mt-4 text-[#666] dark:text-[#999] leading-relaxed">
            Founded in November 2024, ELEMECH SOLUTION ONE MEMBER P.L.C. is an electro-mechanical solutions provider dedicated to resolving critical water access and clean energy reliability challenges across Ethiopia.
          </p>
        </div>

        {/* Tab Controls — clean underlined style */}
        <div className="flex items-center gap-6 mb-12 border-b border-[#e8e8e2] dark:border-[#1e2530] overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 text-sm font-medium transition-all border-b-2 -mb-px whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-[#267365] dark:border-[#38b29b] text-[#1a1a1a] dark:text-white"
                  : "border-transparent text-[#999] dark:text-[#666] hover:text-[#555] dark:hover:text-[#999]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid lg:grid-cols-2 gap-16 items-center animate-fade-in-up">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#1a1a1a] dark:text-white tracking-tight">
                Who We Are — Electro-Mechanical Solutions Partner
              </h3>
              <p className="text-[#666] dark:text-[#999] text-sm leading-relaxed">
                ELEMECH SOLUTION ONE MEMBER P.L.C. is a premier provider of innovative electro-mechanical solutions tailored to address diverse water and energy requirements. Our services and products are engineered for a wide array of industries and individual needs, ensuring top-tier systems that are customized, cost-effective, and dependable.
              </p>
              <p className="text-[#666] dark:text-[#999] text-sm leading-relaxed">
                Founded in November 2024, we proudly serve a broad client base—including NGOs, hotels, government offices, domestic users, commercial establishments, and general building contractors.
              </p>
              <p className="text-[#666] dark:text-[#999] text-sm leading-relaxed">
                By maintaining direct import channels with globally recognized manufacturers, we supply authentic equipment, full factory warranties, and committed after-sales technical support while building enduring relationships with our clients.
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Read Full Story</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#d0d0c8] dark:border-[#2a2f38] text-sm font-medium text-[#555] dark:text-[#999] hover:border-[#267365] dark:hover:border-[#38b29b] transition-colors"
                >
                  <span>Consult Engineers</span>
                </Link>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530]">
              <img
                src="/assets/images/field/booster-panel-tank.jpg"
                alt="Triplex Vertical Booster Pump Skid and Control Panel"
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="p-4 bg-[#f5f5f0] dark:bg-[#111820] text-xs flex items-center justify-between text-[#777] dark:text-[#888]">
                <span>Triplex Booster Skid, Tank &amp; Control Panel</span>
                <span className="font-semibold text-[#267365] dark:text-[#38b29b]">Field Commissioned</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "vision" && (
          <div className="grid md:grid-cols-2 gap-8 animate-fade-in-up">
            <div className="p-8 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] space-y-4 bg-white dark:bg-[#111820]">
              <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#1a1a1a] dark:text-white">Our Vision</h3>
              <p className="text-[#666] dark:text-[#999] text-sm leading-relaxed">
                Our vision is to be the benchmark leader in the water and energy sectors across Ethiopia and East Africa by offering unparalleled, sustainable electro-mechanical solutions.
              </p>
              <ul className="space-y-2 pt-2">
                {visionPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#666] dark:text-[#999]">
                    <Check className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] space-y-4 bg-white dark:bg-[#111820]">
              <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#1a1a1a] dark:text-white">Our Mission</h3>
              <p className="text-[#666] dark:text-[#999] text-sm leading-relaxed">
                Our mission revolves around establishing strong client partnerships and delivering durable, cost-effective electro-mechanical systems that maximize long-term value.
              </p>
              <ul className="space-y-2 pt-2">
                {missionPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#666] dark:text-[#999]">
                    <Check className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "expertise" && (
          <div className="grid md:grid-cols-3 gap-6 animate-fade-in-up">
            {expertise.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-6 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-3 hover-lift">
                  <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-[#1a1a1a] dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "pillars" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="p-6 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-3 hover-lift">
                  <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-[#1a1a1a] dark:text-white">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "sectors" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
            {sectors.map((sector, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-2 hover-lift"
              >
                <div className="flex items-center gap-2 text-[#267365] dark:text-[#38b29b] font-semibold text-sm">
                  <Globe2 className="w-4 h-4" />
                  <span>{sector.name}</span>
                </div>
                <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                  {sector.desc}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
