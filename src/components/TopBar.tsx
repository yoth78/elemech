import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export const TopBar: React.FC = () => {
  return (
    <div className="hidden lg:block border-b border-[#e8e8e2] dark:border-[#1e2530] bg-[#f5f5f0] dark:bg-[#0a0e14] text-[#666] dark:text-[#888] text-xs py-2.5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-8 whitespace-nowrap">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#267365] dark:text-[#38b29b] shrink-0" />
            <span>{COMPANY_INFO.headquarters}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#999] dark:text-[#666] shrink-0" />
            <span>{COMPANY_INFO.hours}</span>
          </div>
        </div>

        <div className="flex items-center gap-6 whitespace-nowrap">
          <a
            href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}
            className="flex items-center gap-2 hover:text-[#267365] dark:hover:text-[#38b29b] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>{COMPANY_INFO.phones[0]}</span>
          </a>
          <a
            href={`mailto:${COMPANY_INFO.emails[0]}`}
            className="flex items-center gap-2 hover:text-[#267365] dark:hover:text-[#38b29b] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span>{COMPANY_INFO.emails[0]}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
