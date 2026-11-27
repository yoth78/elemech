import React, { useEffect } from "react";
import { X, Printer, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO, METRICS } from "@/data/companyData";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#111820] rounded-lg max-w-4xl w-full max-h-[90vh] border border-[#e8e8e2] dark:border-[#1e2530] flex flex-col overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Action Bar */}
        <div className="p-4 sm:p-6 border-b border-[#e8e8e2] dark:border-[#1e2530] flex items-center justify-between bg-[#f5f5f0] dark:bg-[#0a0e14]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#e0e0da] dark:border-[#2a2f38]">
              <img
                src="/assets/images/logo.jpg"
                alt="Elemech Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#1a1a1a] dark:text-white leading-none">
                Corporate Profile
              </h3>
              <p className="text-[10px] text-[#999] mt-1">
                {COMPANY_INFO.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#267365] dark:bg-[#38b29b] text-white dark:text-[#0d1117] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#999] hover:text-[#333] dark:hover:text-white border border-[#e0e0da] dark:border-[#2a2f38]"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Document Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-[#333] dark:text-[#ccc] text-sm leading-relaxed print:p-0 print:text-black">
          {/* Letterhead */}
          <div className="border-b border-[#267365] dark:border-[#38b29b] pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">
                ELEMECH SOLUTION ONE MEMBER P.L.C.
              </h1>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#267365] dark:text-[#38b29b] mt-1">
                Electro-Mechanical Engineering & Clean Energy Infrastructure
              </p>
            </div>
            <div className="text-left sm:text-right text-xs text-[#999]">
              <p>Incorporated: {COMPANY_INFO.founded}</p>
              <p>Headquarters: Addis Ababa, Ethiopia</p>
              <p>Status: Licensed Entity</p>
            </div>
          </div>

          {/* Section 1 */}
          <div>
            <h2 className="text-base font-bold text-[#1a1a1a] dark:text-white border-l-2 border-[#267365] dark:border-[#38b29b] pl-3 mb-2">
              1. Executive Summary
            </h2>
            <p className="text-xs text-[#666] dark:text-[#999]">
              ELEMECH SOLUTION ONE MEMBER P.L.C. is an Ethiopian registered electro-mechanical solutions provider founded in November 2024. Sourcing directly from tier-1 global manufacturers, the firm executes turnkey water pumping, solar power, water purification, fire protection, HVAC, and power generation systems.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-base font-bold text-[#1a1a1a] dark:text-white border-l-2 border-[#267365] dark:border-[#38b29b] pl-3 mb-3">
              2. Corporate Directory
            </h2>
            <div className="border border-[#e8e8e2] dark:border-[#1e2530] rounded-lg overflow-hidden text-xs">
              <div className="grid grid-cols-2 p-2.5 bg-[#f5f5f0] dark:bg-[#0a0e14] font-semibold border-b border-[#e8e8e2] dark:border-[#1e2530] text-[#555] dark:text-[#999]">
                <span>Attribute</span>
                <span>Record</span>
              </div>
              {[
                ["Legal Entity", COMPANY_INFO.name],
                ["Date Incorporated", COMPANY_INFO.founded],
                ["Jurisdiction", "Addis Ababa, Ethiopia"],
                ["Hotline Phones", COMPANY_INFO.phones.join(" / ")],
                ["Official Emails", COMPANY_INFO.emails.join(" / ")],
                ["Operating Hours", `${COMPANY_INFO.hours} · ${COMPANY_INFO.emergency}`],
              ].map(([label, value], idx) => (
                <div key={idx} className="grid grid-cols-2 p-2.5 border-b border-[#f0f0ea] dark:border-[#1e2530] last:border-b-0">
                  <span className="font-medium text-[#999]">{label}</span>
                  <span className="text-[#333] dark:text-[#ccc]">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-base font-bold text-[#1a1a1a] dark:text-white border-l-2 border-[#267365] dark:border-[#38b29b] pl-3 mb-2">
              3. Vision & Mission
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-lg bg-[#f5f5f0] dark:bg-[#0a0e14] border border-[#e8e8e2] dark:border-[#1e2530]">
                <div className="font-bold text-[#267365] dark:text-[#38b29b] mb-1">Vision</div>
                <p className="text-[#666] dark:text-[#999]">To lead East Africa's water and energy sector as the premier partner for sustainable, custom-engineered electro-mechanical infrastructure.</p>
              </div>
              <div className="p-4 rounded-lg bg-[#f5f5f0] dark:bg-[#0a0e14] border border-[#e8e8e2] dark:border-[#1e2530]">
                <div className="font-bold text-[#267365] dark:text-[#38b29b] mb-1">Mission</div>
                <p className="text-[#666] dark:text-[#999]">To deliver enduring client satisfaction through engineering precision, certified global equipment, and 24/7 after-sales service.</p>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div>
            <h2 className="text-base font-bold text-[#1a1a1a] dark:text-white border-l-2 border-[#267365] dark:border-[#38b29b] pl-3 mb-2">
              4. Core Engineering Disciplines
            </h2>
            <ul className="space-y-2 text-xs text-[#666] dark:text-[#999]">
              {[
                ["Water Pumps & Boosters:", "Surface multi-stage skids, borehole submersibles, dewatering pumps, and VFD controls."],
                ["Solar Energy & Pumping:", "Lorentz-powered borehole systems, Longi PV, MPPT controllers, and LiFePO4 batteries."],
                ["Water Treatment:", "Commercial RO plants, ultrafiltration, water softening, and UV disinfection."],
                ["Fire Protection:", "NFPA fire pump skids, sprinkler distribution, landing valves, and gaseous suppression."],
                ["HVAC Engineering:", "Central AHUs, ducted ventilation, and HEPA cleanroom filtration."],
                ["Power Generation:", "Perkins/Atlas Copco silent diesel generators with ATS."],
              ].map(([title, desc], idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] shrink-0 mt-0.5" />
                  <span><strong className="text-[#333] dark:text-[#ccc]">{title}</strong> {desc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 5 */}
          <div>
            <h2 className="text-base font-bold text-[#1a1a1a] dark:text-white border-l-2 border-[#267365] dark:border-[#38b29b] pl-3 mb-2">
              5. Manufacturer Portfolio
            </h2>
            <p className="text-xs text-[#666] dark:text-[#999]">
              Grundfos (Denmark) · Pedrollo (Italy) · Pentax (Italy) · Lorentz (Germany) · Longi Solar (China) · Perkins (UK) · Atlas Copco (Sweden) · Kohler (USA) · Nafeco (UAE)
            </p>
          </div>

          {/* Sign-off */}
          <div className="pt-6 border-t border-[#e8e8e2] dark:border-[#1e2530] text-xs text-[#999] flex justify-between items-center">
            <div>
              &copy; 2026 {COMPANY_INFO.name.replace(/\.$/, "")} All Rights Reserved.<br />
              Addis Ababa, Ethiopia · {COMPANY_INFO.emails[0]}
            </div>
            <div className="text-right">
              Official Corporate Profile
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
