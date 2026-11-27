import React from "react";
import { ClipboardCheck, Cog, Award, HeadphonesIcon } from "lucide-react";
import { LIFECYCLE_STEPS } from "@/data/companyData";

export const LifecycleSection: React.FC = () => {
  const stepIcons = [ClipboardCheck, Cog, Award, HeadphonesIcon];

  return (
    <section id="process" className="py-28 relative bg-[#f5f5f0] dark:bg-[#0a0e14] border-y border-[#e8e8e2] dark:border-[#1e2530]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
              Delivery Process
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
            4-Stage Engineering
            <br />Pipeline
          </h2>
          <p className="mt-4 text-[#666] dark:text-[#999] leading-relaxed">
            A disciplined methodology guaranteeing safety, code compliance, and lifetime operating efficiency.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LIFECYCLE_STEPS.map((step, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div
                key={idx}
                className="relative rounded-lg bg-white dark:bg-[#111820] border border-[#e8e8e2] dark:border-[#1e2530] p-6 flex flex-col justify-between hover-lift"
              >
                {/* Step number */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-extrabold text-[#e8e8e2] dark:text-[#1e2530] select-none">
                    {step.step}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-[#267365]/8 dark:bg-[#38b29b]/8 text-[#267365] dark:text-[#38b29b] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connecting line for desktop */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-[#e0e0da] dark:bg-[#1e2530]" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
