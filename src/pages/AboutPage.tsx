import React from "react";
import { Link } from "react-router-dom";
import { Compass, Target, Shield, Cpu, RefreshCw, Clock, Globe2, CheckCircle2, ArrowRight, Building2, Calendar, Award, PackageCheck, Wrench, ClipboardCheck } from "lucide-react";
import { COMPANY_INFO, METRICS } from "@/data/companyData";

export const AboutPage: React.FC = () => {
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
    { name: "Government & Public Works", desc: "Municipal water stations, administrative building climate control, and life safety." },
    { name: "General Contractors", desc: "Integrated MEP sub-contracting, switchboard assemblies, and wet fire distribution." },
    { name: "Residential Developments", desc: "Domestic booster pumps, rooftop solar PV arrays, and backup generators." },
  ];

  return (
    <div className="py-16 sm:py-20">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
            About the Company
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
          About Elemech Solution
          <br />One Member P.L.C.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#666] dark:text-[#999] max-w-3xl leading-relaxed">
          Founded in November 2024 in Addis Ababa, ELEMECH SOLUTION is an electro-mechanical system, solar water pumping, and clean energy solution provider delivering sustainable water, energy, and mechanical infrastructure across Ethiopia.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            <span>Consult Our Engineers</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Corporate Snapshot */}
      <section className="py-16 bg-[#f5f5f0] dark:bg-[#0a0e14] border-y border-[#e8e8e2] dark:border-[#1e2530]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#999]">
                <Calendar className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b]" />
                <span>Incorporation</span>
              </div>
              <div className="text-xl font-bold text-[#1a1a1a] dark:text-white">
                {COMPANY_INFO.founded}
              </div>
              <div className="text-xs text-[#777]">Addis Ababa, Ethiopia</div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#999]">
                <Award className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b]" />
                <span>Entity Structure</span>
              </div>
              <div className="text-xl font-bold text-[#1a1a1a] dark:text-white">
                One Member P.L.C.
              </div>
              <div className="text-xs text-[#777]">Water &amp; Energy Systems</div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#999]">
                <Building2 className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b]" />
                <span>Projects Handled</span>
              </div>
              <div className="text-xl font-bold text-[#1a1a1a] dark:text-white">
                150+ Turnkey
              </div>
              <div className="text-xs text-[#777]">Nationwide footprint</div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#999]">
                <Clock className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b]" />
                <span>Technical SLA</span>
              </div>
              <div className="text-xl font-bold text-[#1a1a1a] dark:text-white">
                24/7 Response
              </div>
              <div className="text-xs text-[#777]">Emergency dispatch desk</div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative & Visual */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
                  Who We Are
                </span>
              </div>
              <h2 className="text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
                Innovative Electro-Mechanical Solutions for Water &amp; Energy
              </h2>
              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                ELEMECH SOLUTION ONE MEMBER P.L.C. is a premier provider of innovative electro-mechanical solutions tailored to address diverse water and energy requirements. Our services and products are designed to cater to a wide array of industries and individual needs, ensuring top-tier solutions that are both customized and effective.
              </p>
              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                Founded in November 2024, ELEMECH SOLUTION ONE MEMBER P.L.C. is dedicated to delivering high-quality, cost-effective systems across the water and energy sectors, proudly serving a broad client base including NGOs, hotels, government offices, domestic users, commercial establishments, and general building contractors.
              </p>
              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                Traditional engineering supply chains in East Africa often suffer from fragmented vendor accountability, counterfeit equipment, and inadequate after-sales technical maintenance. We bridge direct manufacturer relationships from Europe, the Americas, and Asia with local execution rigor—maintaining excellence in product quality, reliability, and customer satisfaction by building enduring relationships with our clients.
              </p>
              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                From borehole depth analysis and solar irradiance modeling to complex multi-story pressure boosting, water treatment plants, fire protection, HVAC, and emergency power synchronization, our engineering team adheres to ISO, DIN, and NFPA standards.
              </p>
            </div>

            <div className="rounded-lg overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530]">
              <img
                src="/assets/images/field/solar-commissioning-team.jpg"
                alt="Elemech Engineers Commissioning Solar Pumping Control System"
                className="w-full h-96 object-cover"
              />
              <div className="p-4 bg-[#f5f5f0] dark:bg-[#111820] text-xs text-[#777] dark:text-[#888] flex items-center justify-between">
                <span>Field Commissioning &amp; Operator Training</span>
                <span className="font-semibold text-[#267365] dark:text-[#38b29b]">Addis Ababa &amp; Regional States</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-[#f5f5f0] dark:bg-[#0a0e14] border-y border-[#e8e8e2] dark:border-[#1e2530]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 sm:p-10 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-4">
              <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a] dark:text-white">Our Vision</h3>
              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                Our vision is to be a leader in the water and energy sectors across Ethiopia and East Africa by offering unparalleled electro-mechanical solutions through engineering precision, custom-fit system architectures, and dependable partnerships.
              </p>
              <ul className="space-y-2 pt-2">
                {[
                  "Provide tailored solutions that meet the unique needs of every client.",
                  "Foster strong relationships by ensuring satisfaction through quality services.",
                  "Be recognized as the go-to partner for all water and energy system requirements.",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#666] dark:text-[#999]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 sm:p-10 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-4">
              <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a] dark:text-white">Our Mission</h3>
              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                Our mission revolves around establishing strong client partnerships and delivering durable, cost-effective electro-mechanical solutions that maximize value for communities, commercial developers, and humanitarian institutions.
              </p>
              <ul className="space-y-2 pt-2">
                {[
                  "Understanding client goals thoroughly and aligning our services to meet their specific needs.",
                  "Continuously improving to become the most trusted provider of electro-mechanical solutions.",
                  "Enhancing client satisfaction through excellence in product delivery and responsive after-sales support.",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#666] dark:text-[#999]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Expertise (from former website) */}
      <section className="py-24 border-b border-[#e8e8e2] dark:border-[#1e2530]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
                Our Expertise
              </span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
              Comprehensive Solutions Across Multiple Domains
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: PackageCheck,
                title: "Supply & Delivery",
                desc: "Timely procurement and transportation of quality products from globally recognized brands with full manufacturer warranties.",
              },
              {
                icon: Wrench,
                title: "Installation & Maintenance",
                desc: "Comprehensive turnkey setup, testing, and ongoing preventative system care to ensure optimal performance and longevity.",
              },
              {
                icon: ClipboardCheck,
                title: "Consulting & Training",
                desc: "Expert technical advice and hands-on training for client personnel to ensure optimal system operation and maintenance.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-8 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-3 hover-lift">
                  <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#1a1a1a] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Pillars */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
                Core Principles
              </span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
              4 Strategic Engineering Pillars
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
        </div>
      </section>

      {/* Client Sectors */}
      <section className="py-20 bg-[#f5f5f0] dark:bg-[#0a0e14] border-t border-[#e8e8e2] dark:border-[#1e2530]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
                Target Sectors
              </span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
              Who We Engineer For
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
        </div>
      </section>
    </div>
  );
};
