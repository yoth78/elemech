import React from "react";
import { Link } from "react-router-dom";
import { EstimatorSection } from "@/components/EstimatorSection";
import { Calculator, ArrowRight, ShieldCheck, Zap, Droplets, Flame } from "lucide-react";

export const SizingToolPage: React.FC = () => {
  return (
    <div className="py-16 sm:py-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
            Design Automation
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
          System Sizing & BOQ
          <br />Engineering Calculator
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#666] dark:text-[#999] max-w-3xl leading-relaxed">
          Select your facility parameters below to immediately generate recommended equipment architectures, power sizing, and tier-1 OEM manufacturers tailored for Ethiopian project conditions.
        </p>
      </div>

      {/* Sizing Tool Component */}
      <EstimatorSection />

      {/* Engineering Guidelines Grid */}
      <section className="py-20 bg-[#f5f5f0] dark:bg-[#0a0e14] border-t border-[#e8e8e2] dark:border-[#1e2530] mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl font-bold text-[#1a1a1a] dark:text-white tracking-tight">
              Sizing Principles & Calculation Methodology
            </h2>
            <p className="text-xs sm:text-sm text-[#666] dark:text-[#999] mt-2">
              How our engineering desk evaluates hydraulic head, PV irradiance, and motor starting currents.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                <Droplets className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white">
                Total Dynamic Head (TDH)
              </h3>
              <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                We calculate static vertical lift, pipe friction losses, dynamic drawdown, and required residual delivery pressure at fixture points.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white">
                Solar Irradiance Sizing
              </h3>
              <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                Array capacity is modeled using Ethiopian regional peak sun hours (5.5–6.5 kWh/m²/day) to guarantee rated daily m³ volume output.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] space-y-3">
              <div className="w-9 h-9 rounded-lg bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white">
                NFPA 20 Safety Margins
              </h3>
              <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                Fire pump skids are sized to deliver 150% of rated flow at no less than 65% of total rated head with dedicated fuel reserves.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
