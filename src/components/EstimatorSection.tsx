import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const EstimatorSection: React.FC = () => {
  const [systemType, setSystemType] = useState("solar-pumping");
  const [scale, setScale] = useState("commercial");
  const [location, setLocation] = useState("Addis Ababa");
  const [result, setResult] = useState<any | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    let recommendation = "";
    let brands = "";
    let specs = "";
    let leadTime = "";

    switch (systemType) {
      case "solar-pumping":
        recommendation = "Solar-Powered Deep Borehole / Surface Pumping Station";
        brands = "Lorentz (Germany), Longi Monocrystalline PV Modules, Copex Inverters";
        specs =
          scale === "commercial" || scale === "industrial"
            ? "15–35 kWp Solar PV Array, Lorentz Helical/Centrifugal Submersible, MPPT Auto-Tracker, AC/DC Dual Source Switch"
            : "3.5–7.5 kWp Array, Lorentz DC Submersible Pump, Automated Float Sensors & Galvanized Mounting Structure";
        leadTime = "2–4 Weeks Turnkey Delivery";
        break;
      case "water-booster":
        recommendation = "Multi-Stage Variable Speed (VFD) Pressure Boosting Skid";
        brands = "Grundfos (Denmark), Pedrollo (Italy), Pentax (Italy)";
        specs =
          scale === "commercial" || scale === "industrial"
            ? "Triplex (3-Pump) Duty/Assist/Standby System with Stainless 304 Manifolds, Expansion Tanks & VFD Automation"
            : "Duplex (2-Pump) Booster Skid with Hydro-Pneumatic Membrane Tank & Automatic Pressure Sensors";
        leadTime = "1–2 Weeks Assembly & Testing";
        break;
      case "water-treatment":
        recommendation = "Industrial Reverse Osmosis (RO) & Deep Ultrafiltration Plant";
        brands = "Elemech High-Yield Filtration with Dow Filmtec / Hydranautics Membranes";
        specs =
          scale === "commercial" || scale === "industrial"
            ? "10,000–50,000 L/Day Industrial RO with Sand Media Pre-filter, Activated Carbon, Anti-scalant & UV Sterilizer"
            : "2,000–6,000 L/Day Skid-mounted Commercial RO with Cartridge Polishing & On-site Water Mineral Assay";
        leadTime = "3–5 Weeks Turnkey Delivery";
        break;
      case "firefighting":
        recommendation = "NFPA Certified Fire Pump Skid & Wet Sprinkler Distribution";
        brands = "Grundfos Fire (Denmark), Nafeco (UAE)";
        specs =
          scale === "commercial" || scale === "industrial"
            ? "Listed Diesel Engine Fire Pump + Electric Motor Auxiliary + Jockey Pressure Sustaining Pump with Central Panel"
            : "Packaged Electric Fire Pump Set with Landing Valves, Pillar Hydrants & Hose Cabinets";
        leadTime = "4–6 Weeks Custom Skid Delivery";
        break;
      case "hvac":
        recommendation = "Air Handling Unit (AHU) & Mechanical Climate Ventilation";
        brands = "Elemech Engineered Ventilation & Cleanroom Filtration";
        specs =
          "Central Chilled-Water Air Handling Units (AHUs), Galvanized Steel Duct Networks, Linear Diffusers & Microprocessor Panel";
        leadTime = "3–5 Weeks Fabrication & Setup";
        break;
      case "generator":
        recommendation = "Sound-Attenuated Silent Diesel Generator with Auto-Transfer Switch (ATS)";
        brands = "Perkins Engines (United Kingdom), Atlas Copco (Sweden), Kohler (USA)";
        specs =
          scale === "commercial" || scale === "industrial"
            ? "150–500 kVA Super-Silent Canopy, 4-Pole Industrial Alternator, Deep Sea Controller ATS & 24-Hour Fuel Base"
            : "30–80 kVA Silent Standby Diesel Generator with Automatic Mains Failure (AMF) Panel";
        leadTime = "Immediate Stock / 2 Weeks Commissioning";
        break;
      default:
        recommendation = "Custom Integrated Electro-Mechanical Solution";
        brands = "Grundfos, Lorentz, Longi, Perkins";
        specs = "Turnkey bespoke engineering adapted to site conditions.";
        leadTime = "2–3 Weeks";
    }

    setResult({
      recommendation,
      brands,
      specs,
      leadTime,
      location: location || "Addis Ababa / Regional Ethiopia",
    });
  };

  const inputClasses = "w-full px-4 py-3 rounded-lg border border-[#e0e0da] dark:border-[#2a2f38] bg-white dark:bg-[#0d1117] text-[#1a1a1a] dark:text-white text-sm focus:border-[#267365] dark:focus:border-[#38b29b] focus:ring-1 focus:ring-[#267365]/20 dark:focus:ring-[#38b29b]/20 outline-none transition-colors";

  return (
    <section id="estimator" className="py-28 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#267365] dark:bg-[#38b29b]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#267365] dark:text-[#38b29b]">
              System Sizing Tool
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight leading-tight">
            Instant BOQ
            <br />Estimator
          </h2>
          <p className="mt-4 text-[#666] dark:text-[#999] leading-relaxed">
            Select your facility parameters to determine recommended system capacity and OEM equipment.
          </p>
        </div>

        <div className="rounded-lg border border-[#e8e8e2] dark:border-[#1e2530] bg-white dark:bg-[#111820] p-8 sm:p-10">
          <form onSubmit={handleCalculate} className="space-y-6">
            <div className="grid sm:grid-cols-3 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#555] dark:text-[#999]">
                  Discipline
                </label>
                <select
                  value={systemType}
                  onChange={(e) => setSystemType(e.target.value)}
                  className={inputClasses}
                >
                  <option value="solar-pumping">Solar Water Pumping</option>
                  <option value="water-booster">Water Booster Pumps</option>
                  <option value="water-treatment">Reverse Osmosis</option>
                  <option value="firefighting">Fire Protection</option>
                  <option value="hvac">HVAC Ventilation</option>
                  <option value="generator">Diesel Generators</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#555] dark:text-[#999]">
                  Facility Scale
                </label>
                <select
                  value={scale}
                  onChange={(e) => setScale(e.target.value)}
                  className={inputClasses}
                >
                  <option value="commercial">Commercial / Hotel</option>
                  <option value="industrial">Industrial Plant</option>
                  <option value="ngo">Humanitarian NGO</option>
                  <option value="government">Government Complex</option>
                  <option value="residential">Residential</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#555] dark:text-[#999]">
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Addis Ababa, Hawassa..."
                  className={inputClasses}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Calculate System</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Results */}
          {result && (
            <div className="mt-8 p-6 rounded-lg bg-[#f5f5f0] dark:bg-[#0a0e14] border border-[#e8e8e2] dark:border-[#1e2530] animate-fade-in-up space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#e0e0da] dark:border-[#1e2530]">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#267365] dark:text-[#38b29b]">
                    Recommended Specification
                  </span>
                  <h3 className="text-lg font-bold text-[#1a1a1a] dark:text-white">
                    {result.recommendation}
                  </h3>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-xs font-semibold hover:opacity-90"
                >
                  <span>Request BOQ</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-lg bg-white dark:bg-[#111820] border border-[#e8e8e2] dark:border-[#1e2530]">
                  <div className="text-[#999] font-medium mb-1">Architecture</div>
                  <div className="font-semibold text-[#1a1a1a] dark:text-white">{result.specs}</div>
                </div>
                <div className="p-4 rounded-lg bg-white dark:bg-[#111820] border border-[#e8e8e2] dark:border-[#1e2530]">
                  <div className="text-[#999] font-medium mb-1">OEM Partners</div>
                  <div className="font-semibold text-[#267365] dark:text-[#38b29b]">{result.brands}</div>
                </div>
                <div className="p-4 rounded-lg bg-white dark:bg-[#111820] border border-[#e8e8e2] dark:border-[#1e2530]">
                  <div className="text-[#999] font-medium mb-1">Delivery</div>
                  <div className="font-semibold text-[#1a1a1a] dark:text-white">{result.location} · {result.leadTime}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
