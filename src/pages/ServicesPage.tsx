import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight, Wrench, Shield, Layers } from "lucide-react";
import { DISCIPLINES } from "@/data/companyData";
import { LifecycleSection } from "@/components/LifecycleSection";

export const ServicesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Disciplines" },
    { id: "water", label: "Water Pumps" },
    { id: "solar", label: "Solar Energy" },
    { id: "treatment", label: "Water Treatment" },
    { id: "fire", label: "Firefighting" },
    { id: "hvac", label: "HVAC Climate" },
    { id: "generator", label: "Generators & Power" },
  ];

  const filteredDisciplines =
    activeCategory === "all"
      ? DISCIPLINES
      : DISCIPLINES.filter((d) => d.category === activeCategory);

  return (
    <div className="py-16 sm:py-20">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
            Comprehensive Scope
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
          Electro-Mechanical
          <br />Engineering Disciplines
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#666] dark:text-[#999] max-w-3xl leading-relaxed">
          Full lifecycle capability spanning diagnostic hydrological survey, CAD electrical layout, authorized equipment importation, turnkey installation, and 24/7 preventative maintenance.
        </p>

        {/* Filter Bar */}
        <div className="flex items-center gap-4 mt-10 overflow-x-auto pb-2 border-b border-[#e8e8e2] dark:border-[#1e2530]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-2 text-sm font-medium transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? "text-[#1a1a1a] dark:text-white border-b-2 border-[#267365] dark:border-[#38b29b] font-semibold"
                  : "text-[#999] dark:text-[#666] hover:text-[#555] dark:hover:text-[#999]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Services Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12 mb-24">
        {filteredDisciplines.map((item, idx) => (
          <div
            key={item.id}
            id={item.id}
            className="rounded-xl border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] overflow-hidden grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 hover-lift"
          >
            <div className="lg:col-span-5 relative h-72 sm:h-80 rounded-lg overflow-hidden border border-[#f0f0ea] dark:border-[#1e2530]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 px-3 py-1 rounded text-[11px] font-semibold uppercase tracking-wider bg-white/90 dark:bg-[#111820]/90 text-[#1a1a1a] dark:text-white">
                {item.subtitle}
              </div>
              <div className="absolute bottom-4 left-4 text-xs font-semibold text-white">
                {item.stats}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-[11px] font-semibold text-[#267365] dark:text-[#38b29b] uppercase tracking-wider">
                  Discipline 0{idx + 1}
                </span>
                <h2 className="text-2xl font-bold text-[#1a1a1a] dark:text-white tracking-tight mt-1">
                  {item.title}
                </h2>
              </div>

              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                {item.description}
              </p>

              <div className="space-y-2 pt-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a] dark:text-white">
                  Technical Specifications & Deliverables:
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                  {item.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-[#555] dark:text-[#999]">
                      <Check className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#f0f0ea] dark:border-[#1e2530] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-[#777]">
                  <span className="font-semibold text-[#1a1a1a] dark:text-white">Authorized OEM Sourcing: </span>
                  <span className="text-[#267365] dark:text-[#38b29b] font-medium">{item.brands.join(", ")}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    to="/calculator"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span>Size System</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#d0d0c8] dark:border-[#2a2f38] text-[#555] dark:text-[#999] text-xs font-medium hover:border-[#267365] transition-colors"
                  >
                    <span>Inquire BOQ</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 4-Stage Execution Methodology */}
      <LifecycleSection />
    </div>
  );
};
