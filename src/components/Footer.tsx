import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Globe, FileText, ArrowUp } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

interface FooterProps {
  onOpenProfile: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenProfile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1a1a1a] dark:bg-[#0a0e14] text-[#999] border-t border-[#2a2a2a] dark:border-[#1e2530] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2a2a2a] dark:border-[#1e2530]">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#333] dark:border-[#2a2f38]">
                <img
                  src="/assets/images/logo.jpg"
                  alt="Elemech Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-bold text-base tracking-tight leading-none text-white">
                  ELEMECH
                </div>
                <p className="text-[9px] uppercase font-medium tracking-[0.12em] text-[#666] mt-0.5">
                  Solution One Member P.L.C.
                </p>
              </div>
            </Link>

            <p className="text-xs text-[#888] leading-relaxed max-w-xs">
              Licensed electro-mechanical engineering contractor headquartered in Addis Ababa. Water pumping, solar energy, water treatment, firefighting, HVAC, and generators.
            </p>

            <button
              onClick={onOpenProfile}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#333] dark:border-[#2a2f38] text-xs font-medium text-[#999] hover:text-white hover:border-[#38b29b] transition-colors"
            >
              <FileText className="w-3 h-3" />
              <span>Company Profile</span>
            </button>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Disciplines */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Core Capabilities
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/gallery" className="hover:text-white transition-colors">Water Pumps & Boosting</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Solar Water Pumping</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Water Treatment & RO Plants</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Fire Protection Systems</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">HVAC Climate Control</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Diesel Generators & ATS</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Addis Ababa Office
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#38b29b] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.headquarters}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#38b29b] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phones[0]}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#38b29b] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.emails[0]}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.emails[0]}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#38b29b] shrink-0" />
                <a href={COMPANY_INFO.website} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  elemech-solution.com.et
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#666]">
          <div>
            &copy; 2026 {COMPANY_INFO.name.replace(/\.$/, "")} All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Licensed Contractor · Addis Ababa, Ethiopia</span>
            <button
              onClick={scrollToTop}
              className="w-7 h-7 rounded-lg border border-[#333] dark:border-[#2a2f38] flex items-center justify-center hover:border-[#38b29b] text-[#888] hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
