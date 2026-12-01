import React, { useState, useEffect } from "react";
import { ZoomIn, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface GalleryItem {
  id: string;
  title: string;
  category: "water" | "solar" | "treatment" | "fire" | "hvac" | "power" | "control";
  categoryLabel: string;
  image: string;
  caption: string;
  tag: string;
}

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPhoto(null);
      }
    };
    if (selectedPhoto) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto]);

  const galleryItems: GalleryItem[] = [
    {
      id: "gal-1",
      title: "Triplex Vertical Multi-Stage Booster Skid",
      category: "water",
      categoryLabel: "Water Pumping",
      image: "/assets/images/field/booster-pump-skid.jpg",
      caption: "Three-pump vertical multi-stage stainless steel booster skid with galvanized manifold, isolation gate valves, and pressure gauge.",
      tag: "Hydraulic Assembly",
    },
    {
      id: "gal-2",
      title: "Booster Control Panel & Stainless Tank Assembly",
      category: "control",
      categoryLabel: "Control Systems",
      image: "/assets/images/field/booster-panel-tank.jpg",
      caption: "Custom wired motor control panel integrated with a triplex booster skid and modular stainless steel water storage tank.",
      tag: "Pump & Control",
    },
    {
      id: "gal-3",
      title: "Institutional Ground-Mounted Solar PV Array",
      category: "solar",
      categoryLabel: "Solar Pumping",
      image: "/assets/images/field/solar-array-institutional.jpg",
      caption: "Ground-mounted monocrystalline photovoltaic array engineered for reliable clean energy and solar water pumping.",
      tag: "Solar Array",
    },
    {
      id: "gal-4",
      title: "Fenced Solar Water Pumping Station",
      category: "solar",
      categoryLabel: "Solar Pumping",
      image: "/assets/images/field/solar-field-highlands.jpg",
      caption: "Complete fenced solar PV array alongside concrete reservoir tank and pump house delivering zero-fuel community water access.",
      tag: "Turnkey Solar",
    },
    {
      id: "gal-5",
      title: "Solar Inverter Commissioning & Operator Training",
      category: "solar",
      categoryLabel: "Field Commissioning",
      image: "/assets/images/field/solar-commissioning-team.jpg",
      caption: "Elemech field engineers inspecting the solar pumping inverter and combiner enclosure with local site operators.",
      tag: "Commissioning",
    },
    {
      id: "gal-6",
      title: "Large-Scale Solar Pumping Array",
      category: "solar",
      categoryLabel: "Solar Energy",
      image: "/assets/images/field/solar-array-rural.jpg",
      caption: "Galvanized steel solar mounting structure on concrete footings supplying off-grid borehole pumping power.",
      tag: "Off-Grid Solar",
    },
    {
      id: "gal-7",
      title: "Community Solar PV Installation",
      category: "solar",
      categoryLabel: "Solar Energy",
      image: "/assets/images/field/solar-hillside-array.jpg",
      caption: "Multi-row fenced solar photovoltaic array providing clean water pumping energy.",
      tag: "Renewable Power",
    },
    {
      id: "gal-8",
      title: "Industrial Reverse Osmosis (RO) Membrane Plant",
      category: "treatment",
      categoryLabel: "Water Treatment",
      image: "/assets/images/treatment.jpg",
      caption: "Multi-stage desalination and mineral assay plant delivering 25,000 L/Day of purified process water.",
      tag: "Filtration & RO",
    },
    {
      id: "gal-9",
      title: "NFPA-Compliant Wet Fire Protection Skid",
      category: "fire",
      categoryLabel: "Fire Safety",
      image: "/assets/images/firefighting.jpg",
      caption: "Listed diesel engine main fire pump, electric motor standby, and jockey pump assembly with automated control panel.",
      tag: "Life Safety",
    },
    {
      id: "gal-10",
      title: "Central Air Handling Unit (AHU) & Ventilation Network",
      category: "hvac",
      categoryLabel: "HVAC Climate",
      image: "/assets/images/hvac.jpg",
      caption: "Galvanized air duct distribution network with sterile filtration for commercial climate control.",
      tag: "Climate & Air",
    },
    {
      id: "gal-11",
      title: "Soundproofed Silent Diesel Generator & ATS",
      category: "power",
      categoryLabel: "Power Generation",
      image: "/assets/images/generator.jpg",
      caption: "Prime standby diesel generator plant equipped with automated mains failure (AMF) transfer switch.",
      tag: "Auxiliary Power",
    },
    {
      id: "gal-12",
      title: "Turnkey Electro-Mechanical Field Installation",
      category: "water",
      categoryLabel: "Field Installation",
      image: "/assets/images/about.jpg",
      caption: "Elemech field technicians executing on-site pressure tests and hydraulic balancing.",
      tag: "Field Deployment",
    },
  ];

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "water", label: "Water Pumps" },
    { id: "solar", label: "Solar Pumping" },
    { id: "treatment", label: "Water Treatment" },
    { id: "fire", label: "Fire Protection" },
    { id: "hvac", label: "HVAC" },
    { id: "power", label: "Generators" },
    { id: "control", label: "Control Boards" },
  ];

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="py-16 sm:py-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
            Visual Showcase
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
          Field Installation &
          <br />Equipment Gallery
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#666] dark:text-[#999] max-w-3xl leading-relaxed">
          A high-resolution photographic archive of electro-mechanical assemblies, solar arrays, water purification skids, fire pump stations, and custom intelligent control boards.
        </p>

        {/* Filter Bar */}
        <div className="flex items-center gap-3 mt-10 overflow-x-auto pb-2 border-b border-[#e8e8e2] dark:border-[#1e2530]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 text-sm font-medium transition-all whitespace-nowrap rounded-lg ${
                activeCategory === cat.id
                  ? "bg-[#267365] text-white dark:bg-[#38b29b] dark:text-[#0d1117] font-semibold"
                  : "text-[#777] dark:text-[#888] hover:text-[#1a1a1a] dark:hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="group rounded-xl overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] cursor-pointer hover-lift flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden bg-black/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-wider bg-black/60 text-white backdrop-blur-sm">
                  {item.tag}
                </div>

                <div className="absolute bottom-3.5 right-3.5 flex items-center justify-end text-white text-xs">
                  <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0 group-hover:bg-[#267365] group-hover:text-white transition-colors">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="text-[10px] font-semibold text-[#267365] dark:text-[#38b29b] uppercase tracking-wider">
                  {item.categoryLabel}
                </div>
                <h3 className="font-bold text-sm text-[#1a1a1a] dark:text-white leading-snug group-hover:text-[#267365] dark:group-hover:text-[#38b29b] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#777] dark:text-[#888] line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-white dark:bg-[#111820] rounded-xl max-w-3xl w-full overflow-hidden border border-[#e8e8e2] dark:border-[#1e2530] animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-80 sm:h-[420px] bg-black">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 text-sm font-bold"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#267365] dark:text-[#38b29b] uppercase tracking-wider mb-1">
                  {selectedPhoto.categoryLabel}
                </div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] dark:text-white">
                  {selectedPhoto.title}
                </h3>
              </div>

              <p className="text-sm text-[#666] dark:text-[#999] leading-relaxed">
                {selectedPhoto.caption}
              </p>

              <div className="pt-4 flex justify-between items-center border-t border-[#f0f0ea] dark:border-[#1e2530]">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-xs font-semibold hover:opacity-90"
                >
                  <span>Inquire About This Equipment</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <button
                  onClick={() => setSelectedPhoto(null)}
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
