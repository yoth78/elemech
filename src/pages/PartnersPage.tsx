import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Globe, CheckCircle2, ArrowRight, Shield, Award, PackageCheck } from "lucide-react";
import { BRANDS } from "@/data/companyData";

export const PartnersPage: React.FC = () => {
  return (
    <div className="py-16 sm:py-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
            Supply Chain Integrity
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
          Tier-1 Global OEM
          <br />Manufacturer Partnerships
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#666] dark:text-[#999] max-w-3xl leading-relaxed">
          We eliminate intermediary risk, grey-market imports, and counterfeit components by maintaining direct procurement channels with accredited international factories across Europe, Asia, and North America.
        </p>
      </div>

      {/* Assurance Pillars */}
      <section className="py-12 bg-[#f5f5f0] dark:bg-[#0a0e14] border-y border-[#e8e8e2] dark:border-[#1e2530] mb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white mb-1">
                  Direct Factory Warranties
                </h3>
                <p className="text-xs text-[#666] dark:text-[#999] leading-relaxed">
                  Every pump, PV module, inverter, and generator is backed by official manufacturer warranties valid in Ethiopia.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center shrink-0">
                <PackageCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white mb-1">
                  Authentic Spare Parts Stock
                </h3>
                <p className="text-xs text-[#666] dark:text-[#999] leading-relaxed">
                  We warehouse critical mechanical seals, impellers, filters, and controller boards locally in Addis Ababa.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white mb-1">
                  ISO & NFPA Compliance
                </h3>
                <p className="text-xs text-[#666] dark:text-[#999] leading-relaxed">
                  All equipment meets international standards for hydraulic efficiency, pressure ratings, and life safety.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Catalog Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
            Accredited OEM Portfolio
          </h2>
          <p className="mt-2 text-sm text-[#666] dark:text-[#999]">
            Review our factory-direct partnerships across fluid engineering, renewable energy, fire protection, and backup power.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANDS.map((brand, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] flex flex-col justify-between hover-lift space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-24 h-12 flex items-center">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="max-h-10 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#888] font-medium bg-[#f5f5f0] dark:bg-[#0a0e14] px-2.5 py-1 rounded">
                    <span>{brand.flag}</span>
                    <span>{brand.origin}</span>
                  </div>
                </div>

                <h3 className="font-bold text-base text-[#1a1a1a] dark:text-white">
                  {brand.name}
                </h3>
                <div className="text-xs font-semibold text-[#267365] dark:text-[#38b29b] mt-0.5">
                  {brand.category}
                </div>
                <p className="text-xs text-[#777] dark:text-[#888] mt-2 leading-relaxed">
                  {brand.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#f0f0ea] dark:border-[#1e2530] flex items-center justify-between text-xs">
                <span className="text-[#999]">Warranty: Full OEM Coverage</span>
                <Link
                  to="/contact"
                  className="font-semibold text-[#267365] dark:text-[#38b29b] hover:underline"
                >
                  Inquire Parts
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Procurement CTA */}
      <section className="py-20 bg-[#f5f5f0] dark:bg-[#0a0e14] border-t border-[#e8e8e2] dark:border-[#1e2530]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
            Need Authorized Equipment for an Upcoming Tender?
          </h2>
          <p className="text-sm text-[#666] dark:text-[#999] max-w-xl mx-auto">
            Our procurement team issues official manufacturer Authorization Letters (MAL), datasheets, and factory test certificates for Ethiopian tenders.
          </p>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Submit Sourcing Request</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
