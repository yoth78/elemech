import React from "react";
import { Marquee } from "./ui/Marquee";
import { BRANDS } from "@/data/companyData";

export const BrandsSection: React.FC = () => {
  return (
    <section id="brands" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
              Global Partnerships
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
            Direct Tier-1
            <br />Manufacturer Sourcing
          </h2>
          <p className="mt-4 text-[#666] dark:text-[#999] leading-relaxed">
            We import directly from accredited international factories with full manufacturer warranties — no intermediaries.
          </p>
        </div>

        {/* Brand Grid — clean white cards with subtle borders */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {BRANDS.map((brand, idx) => (
            <div
              key={idx}
              className="group p-5 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] flex flex-col items-center text-center hover-lift"
            >
              <div className="w-20 h-12 flex items-center justify-center mb-3">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-10 max-w-full object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                />
              </div>
              <h3 className="font-semibold text-sm text-[#1a1a1a] dark:text-white">{brand.name}</h3>
              <div className="text-[11px] text-[#999] dark:text-[#666] flex items-center gap-1 mt-0.5">
                <span>{brand.flag}</span>
                <span>{brand.origin}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Marquee — subtle, clean */}
        <div className="rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-[#f5f5f0] dark:bg-[#0a0e14] py-4 overflow-hidden">
          <Marquee pauseOnHover className="[--duration:30s]">
            {BRANDS.map((brand, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 px-5 text-xs font-medium text-[#777] dark:text-[#888]"
              >
                <span>{brand.flag}</span>
                <span className="text-[#333] dark:text-[#ccc] font-semibold">{brand.name}</span>
                <span className="text-[10px] text-[#aaa] dark:text-[#666]">{brand.category}</span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};
