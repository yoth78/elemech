import React from "react";
import { ContactSection } from "@/components/ContactSection";
import { MapPin, Phone, Mail, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export const ContactPage: React.FC = () => {
  return (
    <div className="py-16 sm:py-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
            Direct Engineering Desk
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
          Inquire, Request a Survey
          <br />or Submit a BOQ Tender
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#666] dark:text-[#999] max-w-3xl leading-relaxed">
          Our engineering team coordinates technical site evaluations, international OEM procurement, and field installations from Addis Ababa across all Ethiopian regional states.
        </p>
      </div>

      {/* Main Contact Section */}
      <ContactSection />

      {/* Regional Operational Coverage */}
      <section className="py-20 bg-[#f5f5f0] dark:bg-[#0a0e14] border-t border-[#e8e8e2] dark:border-[#1e2530] mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl font-bold text-[#1a1a1a] dark:text-white tracking-tight">
              Nationwide Service & Technical Dispatch
            </h2>
            <p className="text-sm text-[#666] dark:text-[#999] mt-2">
              We deploy certified technicians, commissioning engineers, and rapid emergency support nationwide.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { region: "Addis Ababa City Admin", desc: "Commercial high-rises, hotels, hospital cleanrooms & MEP sub-contracts." },
              { region: "Oromia & Rift Valley", desc: "Agricultural solar boreholes, agro-processing RO plants & booster skids." },
              { region: "Amhara & Sidama", desc: "Municipal potable water stations, community boreholes & standby generators." },
              { region: "Eastern & Southern Ethiopia", desc: "Humanitarian refugee camp filtration, deep-well solar pumping & off-grid energy." },
            ].map((reg, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-2 hover-lift"
              >
                <div className="flex items-center gap-2 text-[#267365] dark:text-[#38b29b] font-bold text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{reg.region}</span>
                </div>
                <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                  {reg.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
