import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Wrench, Shield, Check, Calculator, Building2 } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { DISCIPLINES, BRANDS, PROJECTS } from "@/data/companyData";
import { Marquee } from "@/components/ui/Marquee";

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* Immersive Scandinavian Hero */}
      <HeroSection />

      {/* Engineering Disciplines Teaser */}
      <section className="py-24 border-t border-[#e8e8e2] dark:border-[#1e2530]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
                  Turnkey Engineering
                </span>
              </div>
              <h2 className="text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
                Core Electro-Mechanical Disciplines
              </h2>
              <p className="mt-3 text-sm text-[#666] dark:text-[#999] leading-relaxed">
                Engineered for continuous reliability under Ethiopian hydraulic, electrical, and commercial operating environments.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#267365] dark:text-[#38b29b] hover:gap-3 transition-all shrink-0"
            >
              <span>View Equipment Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISCIPLINES.map((item) => (
              <div
                key={item.id}
                className="group rounded-lg overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] flex flex-col hover-lift"
              >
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
                <div className="p-6 flex flex-col flex-grow space-y-3">
                  <h3 className="text-base font-bold text-[#1a1a1a] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#777] dark:text-[#888] leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="space-y-1.5 pt-1 flex-grow">
                    {item.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs text-[#555] dark:text-[#999]">
                        <Check className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-[#f0f0ea] dark:border-[#1e2530] flex items-center justify-between">
                    <span className="text-[10px] text-[#999] truncate max-w-[65%]">
                      {item.stats}
                    </span>
                    <Link
                      to="/gallery"
                      className="text-[11px] font-semibold text-[#267365] dark:text-[#38b29b] inline-flex items-center gap-1"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <AboutSection />

      {/* Global Brands Marquee */}
      <section className="py-20 bg-[#f5f5f0] dark:bg-[#0a0e14] border-y border-[#e8e8e2] dark:border-[#1e2530]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#888] dark:text-[#777]">
              Direct Sourcing from Tier-1 International Manufacturers
            </span>
            <Link
              to="/about"
              className="text-xs font-semibold text-[#267365] dark:text-[#38b29b] inline-flex items-center gap-1 hover:underline mt-2 sm:mt-0"
            >
              <span>About Our Global Sourcing</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] py-4 overflow-hidden">
            <Marquee pauseOnHover className="[--duration:28s]">
              {BRANDS.map((brand, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 px-6 text-xs font-medium text-[#666] dark:text-[#999]"
                >
                  <span className="text-base">{brand.flag}</span>
                  <span className="text-[#1a1a1a] dark:text-white font-bold">{brand.name}</span>
                  <span className="text-[10px] text-[#aaa] dark:text-[#555]">[{brand.origin}]</span>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* Field Projects Highlights */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
                  Field Experience
                </span>
              </div>
              <h2 className="text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
                Featured Commissioned Installations
              </h2>
              <p className="mt-3 text-sm text-[#666] dark:text-[#999] leading-relaxed">
                Water security, clean energy access, and mission-critical auxiliary power delivered across Ethiopia.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#267365] dark:text-[#38b29b] hover:gap-3 transition-all shrink-0"
            >
              <span>View Project Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PROJECTS.slice(0, 3).map((proj) => (
              <div
                key={proj.id}
                className="group rounded-lg overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] hover-lift"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#267365] dark:text-[#38b29b]">
                    {proj.clientType}
                  </span>
                  <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-[#777] dark:text-[#888] line-clamp-2">
                    {proj.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sizing Tool Callout Banner */}
      <section className="py-20 bg-[#f5f5f0] dark:bg-[#0a0e14] border-t border-[#e8e8e2] dark:border-[#1e2530]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="rounded-xl border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl space-y-3 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#267365]/10 dark:bg-[#38b29b]/10 text-[#267365] dark:text-[#38b29b] text-xs font-semibold">
                <Calculator className="w-3.5 h-3.5" />
                <span>Interactive Engineering Tool</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
                Instant System Sizing & BOQ Generator
              </h2>
              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                Determine recommended system capacity, power sizing, and OEM equipment based on your site parameters.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-sm font-semibold rounded-lg hover:opacity-90 transition-all shrink-0"
            >
              <span>Request System Sizing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
