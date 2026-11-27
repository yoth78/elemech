import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight, ExternalLink } from "lucide-react";
import { DISCIPLINES, DisciplineItem } from "@/data/companyData";

export const DisciplinesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedDiscipline, setSelectedDiscipline] = useState<DisciplineItem | null>(null);

  const categories = [
    { id: "all", label: "All" },
    { id: "water", label: "Water" },
    { id: "solar", label: "Solar" },
    { id: "treatment", label: "Treatment" },
    { id: "fire", label: "Fire" },
    { id: "hvac", label: "HVAC" },
    { id: "generator", label: "Power" },
  ];

  const filteredDisciplines =
    activeCategory === "all"
      ? DISCIPLINES
      : DISCIPLINES.filter((d) => d.category === activeCategory);

  return (
    <section id="disciplines" className="py-28 relative bg-[#f5f5f0] dark:bg-[#0a0e14] border-y border-[#e8e8e2] dark:border-[#1e2530]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
              Engineering Disciplines
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
            Comprehensive Turnkey
            <br />Electro-Mechanical Scope
          </h2>
          <p className="mt-4 text-[#666] dark:text-[#999] leading-relaxed">
            Systems designed to perform reliably under Ethiopia's demanding climate, water tables, and commercial requirements.
          </p>
        </div>

        {/* Filter — minimal underline chips */}
        <div className="flex items-center gap-4 mb-12 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 text-sm font-medium transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? "text-[#1a1a1a] dark:text-white border-b-2 border-[#267365] dark:border-[#38b29b]"
                  : "text-[#999] dark:text-[#666] hover:text-[#555] dark:hover:text-[#999]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDisciplines.map((item) => (
            <div
              key={item.id}
              className="group rounded-lg overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] flex flex-col hover-lift"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-wider bg-white/90 dark:bg-[#111820]/90 text-[#1a1a1a] dark:text-white">
                  {item.subtitle.split(" ")[0]}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow space-y-3">
                <h3 className="text-base font-bold text-[#1a1a1a] dark:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                  {item.description}
                </p>

                {/* Features — clean list */}
                <div className="space-y-1.5 pt-2 flex-grow">
                  {item.features.slice(0, 3).map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-[#555] dark:text-[#999]">
                      <Check className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Brand + CTA */}
                <div className="pt-3 border-t border-[#f0f0ea] dark:border-[#1e2530] flex items-center justify-between">
                  <span className="text-[10px] text-[#999] truncate max-w-[55%]">
                    {item.brands.join(" · ")}
                  </span>
                  <button
                    onClick={() => setSelectedDiscipline(item)}
                    className="text-[11px] font-semibold text-[#267365] dark:text-[#38b29b] inline-flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Specifications Modal */}
      {selectedDiscipline && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedDiscipline(null)}
        >
          <div
            className="bg-white dark:bg-[#111820] rounded-lg max-w-lg w-full p-6 border border-[#e8e8e2] dark:border-[#1e2530] space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#f0f0ea] dark:border-[#1e2530]">
              <div>
                <span className="text-[10px] font-semibold text-[#267365] dark:text-[#38b29b] uppercase tracking-wider">
                  {selectedDiscipline.subtitle}
                </span>
                <h3 className="text-lg font-bold text-[#1a1a1a] dark:text-white">
                  {selectedDiscipline.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDiscipline(null)}
                className="text-[#999] hover:text-[#333] dark:hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-[#666] dark:text-[#999]">
              {selectedDiscipline.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a] dark:text-white">
                Technical Capabilities
              </h4>
              <ul className="space-y-2">
                {selectedDiscipline.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#555] dark:text-[#999]">
                    <Check className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-[#f5f5f0] dark:bg-[#0a0e14] text-xs space-y-1">
              <div className="font-semibold text-[#555] dark:text-[#999]">OEM Partners</div>
              <div className="text-[#267365] dark:text-[#38b29b] font-medium">
                {selectedDiscipline.brands.join(" · ")}
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <Link
                to="/calculator"
                onClick={() => setSelectedDiscipline(null)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-xs font-semibold hover:opacity-90"
              >
                <span>Size This System</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={() => setSelectedDiscipline(null)}
                className="px-4 py-2.5 rounded-lg border border-[#e0e0da] dark:border-[#2a2f38] text-xs font-medium text-[#555] dark:text-[#999]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
