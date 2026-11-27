import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Building, ArrowRight, Camera, ZoomIn } from "lucide-react";
import { PROJECTS, ProjectItem, METRICS } from "@/data/companyData";

export const ProjectsPage: React.FC = () => {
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
    { id: "all", label: "All Projects" },
    { id: "water", label: "Water Pumping" },
    { id: "solar", label: "Solar Energy" },
    { id: "treatment", label: "Water Treatment" },
    { id: "fire", label: "Fire Protection" },
    { id: "hvac", label: "HVAC & Control" },
  ];

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="py-16 sm:py-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
            Field Proven
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
          Verified Field Installations
          <br />& Case Studies
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#666] dark:text-[#999] max-w-3xl leading-relaxed">
          Explore photographic records of electro-mechanical systems engineered, installed, and commissioned by ELEMECH SOLUTION across Ethiopia.
        </p>

        {/* Filter bar */}
        <div className="flex items-center gap-4 mt-10 overflow-x-auto pb-2 border-b border-[#e8e8e2] dark:border-[#1e2530]">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setFilter(opt.id)}
              className={`px-3 py-2 text-sm font-medium transition-all whitespace-nowrap ${
                filter === opt.id
                  ? "text-[#1a1a1a] dark:text-white border-b-2 border-[#267365] dark:border-[#38b29b] font-semibold"
                  : "text-[#999] dark:text-[#666] hover:text-[#555] dark:hover:text-[#999]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setActiveProject(proj)}
              className="group rounded-xl overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] cursor-pointer hover-lift flex flex-col justify-between"
            >
              <div className="relative h-60 overflow-hidden bg-black/10">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-wider bg-black/60 text-white backdrop-blur-sm">
                  {proj.category}
                </div>
                <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-xs text-white font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#38b29b]" />
                  <span>{proj.location}</span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between space-y-3">
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-[#267365] dark:text-[#38b29b] uppercase tracking-wider flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5" />
                    <span>{proj.clientType}</span>
                  </div>

                  <h3 className="font-bold text-base text-[#1a1a1a] dark:text-white leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed line-clamp-3">
                    {proj.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#f0f0ea] dark:border-[#1e2530] flex items-center justify-between text-xs">
                  <span className="text-[#999]">Commissioned by Elemech</span>
                  <span className="font-semibold text-[#267365] dark:text-[#38b29b] inline-flex items-center gap-1">
                    <span>Inspect</span>
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white dark:bg-[#111820] rounded-xl max-w-2xl w-full overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530] animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72 sm:h-96">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#267365] dark:text-[#38b29b] mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activeProject.location}</span>
                  <span className="text-[#ccc] dark:text-[#444]">·</span>
                  <span className="text-[#999]">{activeProject.clientType}</span>
                </div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] dark:text-white">
                  {activeProject.title}
                </h3>
              </div>

              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                {activeProject.description}
              </p>

              <div className="pt-4 flex justify-between items-center border-t border-[#f0f0ea] dark:border-[#1e2530]">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-xs font-semibold hover:opacity-90"
                >
                  <span>Request Similar System</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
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
    </div>
  );
};
