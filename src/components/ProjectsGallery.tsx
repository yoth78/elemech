import React, { useState, useEffect } from "react";
import { MapPin, Building, ArrowRight } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/companyData";

export const ProjectsGallery: React.FC = () => {
  const [filter, setFilter] = useState<string>("all");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      }
    };
    if (activeProject) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  const filterOptions = [
    { id: "all", label: "All" },
    { id: "water", label: "Water" },
    { id: "solar", label: "Solar" },
    { id: "treatment", label: "Treatment" },
    { id: "fire", label: "Fire" },
    { id: "hvac", label: "HVAC" },
  ];

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="showcase" className="py-28 bg-[#f5f5f0] dark:bg-[#0a0e14] border-t border-[#e8e8e2] dark:border-[#1e2530]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
              Project Portfolio
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
            Verified Track
            <br />Record
          </h2>
          <p className="mt-4 text-[#666] dark:text-[#999] leading-relaxed">
            Electro-mechanical infrastructure engineered and commissioned across Ethiopia.
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-4 mb-12 overflow-x-auto pb-1">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setFilter(opt.id)}
              className={`px-3 py-1.5 text-sm font-medium transition-all whitespace-nowrap ${
                filter === opt.id
                  ? "text-[#1a1a1a] dark:text-white border-b-2 border-[#267365] dark:border-[#38b29b]"
                  : "text-[#999] dark:text-[#666] hover:text-[#555] dark:hover:text-[#999]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setActiveProject(proj)}
              className="group rounded-lg overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] cursor-pointer hover-lift"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-[#999]">
                  <MapPin className="w-3 h-3 text-[#267365] dark:text-[#38b29b]" />
                  <span>{proj.location}</span>
                </div>

                <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white leading-snug">
                  {proj.title}
                </h3>

                <p className="text-xs text-[#777] dark:text-[#888] line-clamp-2">
                  {proj.description}
                </p>

                <div className="pt-2 flex items-center justify-between text-[11px]">
                  <span className="text-[#999] flex items-center gap-1">
                    <Building className="w-3 h-3" />
                    <span className="truncate max-w-[160px]">{proj.clientType}</span>
                  </span>
                  <span className="text-[#267365] dark:text-[#38b29b] font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    <span>View</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white dark:bg-[#111820] rounded-lg max-w-2xl w-full overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530] animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#267365] dark:text-[#38b29b] mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activeProject.location}</span>
                  <span className="text-[#ccc] dark:text-[#444]">·</span>
                  <span className="text-[#999]">{activeProject.clientType}</span>
                </div>
                <h3 className="text-xl font-bold text-[#1a1a1a] dark:text-white">
                  {activeProject.title}
                </h3>
              </div>

              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                {activeProject.description}
              </p>

              <div className="pt-2 flex justify-between items-center border-t border-[#f0f0ea] dark:border-[#1e2530]">
                <span className="text-xs text-[#999]">
                  Commissioned by Elemech Solution One Member P.L.C.
                </span>
                <button
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2 rounded-lg border border-[#e0e0da] dark:border-[#2a2f38] text-xs font-medium text-[#555] dark:text-[#999]"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
