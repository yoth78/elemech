import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO, METRICS } from "@/data/companyData";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/field/solar-field-highlands.jpg"
          alt="Elemech solar water pumping field installation"
          className="w-full h-full object-cover"
        />
        {/* Scandinavian clean overlay — light/dark adaptive */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#fafaf8]/95 via-[#fafaf8]/80 to-[#fafaf8]/30 dark:from-[#0d1117]/95 dark:via-[#0d1117]/80 dark:to-[#0d1117]/30" />
      </div>

      {/* Subtle geometric line accent */}
      <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-[#267365]/20 to-transparent ml-[8%] hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full py-16 lg:py-20">
        <div className="max-w-3xl">
          {/* Bold headline — large, clean, dark */}
          <h1 className="text-[clamp(2rem,4.2vw,3.75rem)] font-extrabold tracking-[-0.03em] text-[#1a1a1a] dark:text-white leading-[1.08] mb-6">
            Electro-Mechanical System,
            <br />
            Solar Water Pumping &amp;
            <br />
            <span className="text-[#267365] dark:text-[#38b29b]">Clean Energy Solution Provider</span>
          </h1>

          {/* Clean subtitle */}
          <p className="text-base sm:text-lg text-[#555] dark:text-[#999] leading-relaxed max-w-xl mb-10 font-light">
            {COMPANY_INFO.shortName} delivers certified electro-mechanical systems — water pumping, solar energy, water treatment, fire protection, HVAC, and generators — across Ethiopia.
          </p>

          {/* Minimal CTAs — two clean buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#d0d0c8] dark:border-[#2a2f38] text-[#333] dark:text-[#ccc] text-sm font-medium rounded-lg hover:border-[#267365] dark:hover:border-[#38b29b] hover:text-[#267365] dark:hover:text-[#38b29b] transition-all"
            >
              <span>Get a Quote</span>
            </Link>
          </div>

          {/* Stats row — clean 4-column engineering metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 pt-8 border-t border-[#e8e8e2] dark:border-[#1e2530]">
            {METRICS.map((metric, idx) => (
              <div key={idx} className="relative">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
                  {metric.value}
                </div>
                <div className="text-[11px] font-medium text-[#999] dark:text-[#666] mt-1 uppercase tracking-wider">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
