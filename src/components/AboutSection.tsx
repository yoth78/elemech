import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Compass, Target, Shield, Cpu, RefreshCw, Clock, Globe2, FileText, Check } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

interface AboutSectionProps {
  onOpenProfile: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenProfile }) => {
  const [activeTab, setActiveTab] = useState<"overview" | "vision" | "pillars" | "sectors">("overview");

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
    { id: "pillars", label: "Strategic Pillars" },
    { id: "sectors", label: "Client Sectors" },
  ];

  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header — Scandinavian style */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
              About the Company
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
            Built on Rigorous Engineering
            <br />& Client Trust
          </h2>
          <p className="mt-4 text-[#666] dark:text-[#999] leading-relaxed">
            Founded in November 2024, ELEMECH SOLUTION resolves critical water access and energy reliability challenges across Ethiopia.
          </p>
        </div>

        {/* Tab Controls — clean underlined style */}
        <div className="flex items-center gap-6 mb-12 border-b border-[#e8e8e2] dark:border-[#1e2530]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 text-sm font-medium transition-all border-b-2 -mb-px ${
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
            <div className="space-y-5">
              <h3 className="text-2xl font-bold text-[#1a1a1a] dark:text-white tracking-tight">
                A Premier Licensed Electro-Mechanical Partner
              </h3>
              <p className="text-[#666] dark:text-[#999] text-sm leading-relaxed">
                ELEMECH SOLUTION ONE MEMBER P.L.C. is an Ethiopian registered commercial entity delivering end-to-end electro-mechanical engineering solutions for water supply security and power infrastructure.
              </p>
              <p className="text-[#666] dark:text-[#999] text-sm leading-relaxed">
                By maintaining direct import channels with globally verified manufacturers, we supply authentic equipment with full warranties and localized after-sales support.
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                <button
                  onClick={onOpenProfile}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <FileText className="w-4 h-4" />
                  <span>Full Company Profile</span>
                </button>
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
                src="/assets/images/control-board.jpg"
                alt="Intelligent Control Assembly"
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="p-4 bg-[#f5f5f0] dark:bg-[#111820] text-xs flex items-center justify-between text-[#777] dark:text-[#888]">
                <span>Custom Intelligent Control Board Integration</span>
                <span className="font-semibold text-[#267365] dark:text-[#38b29b]">100% In-House Testing</span>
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
              <h3 className="text-lg font-bold text-[#1a1a1a] dark:text-white">Vision</h3>
              <p className="text-[#666] dark:text-[#999] text-sm leading-relaxed">
                To be the benchmark electro-mechanical contractor across Ethiopia and East Africa, spearheading sustainable water security and clean energy access through engineering precision.
              </p>
            </div>

            <div className="p-8 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] space-y-4 bg-white dark:bg-[#111820]">
              <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#1a1a1a] dark:text-white">Mission</h3>
              <p className="text-[#666] dark:text-[#999] text-sm leading-relaxed">
                To empower communities, developers, and humanitarian institutions by engineering durable, cost-effective electro-mechanical systems backed by direct global OEM relationships and responsive service.
              </p>
            </div>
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
