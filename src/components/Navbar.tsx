import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sun, Moon, Menu, X, ArrowRight, FileText } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenProfile,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#fafaf8]/90 dark:bg-[#0d1117]/90 backdrop-blur-lg border-b border-[#e8e8e2] dark:border-[#1e2530] shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          : "bg-[#fafaf8] dark:bg-[#0d1117] border-b border-[#e8e8e2] dark:border-[#1e2530]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-[#e0e0da] dark:border-[#2a2f38] transition-transform duration-300 group-hover:scale-105 shrink-0">
            <img
              src="/assets/images/logo.jpg"
              alt={COMPANY_INFO.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="shrink-0">
            <div className="font-bold text-base tracking-tight leading-none whitespace-nowrap text-[#1a1a1a] dark:text-white">
              <span>ELEMECH</span>
            </div>
            <p className="text-[9px] uppercase font-medium tracking-[0.12em] text-[#999] dark:text-[#666] mt-0.5 whitespace-nowrap">
              Solution One Member P.L.C.
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 shrink-0">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.label}
                to={link.href}
                className={`text-[13px] font-medium transition-colors whitespace-nowrap py-1 relative ${
                  isActive
                    ? "text-[#267365] dark:text-[#38b29b] font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#267365] dark:after:bg-[#38b29b]"
                    : "text-[#555] dark:text-[#999] hover:text-[#1a1a1a] dark:hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Profile Document trigger */}
          <button
            onClick={onOpenProfile}
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e0e0da] dark:border-[#2a2f38] text-xs font-medium text-[#555] dark:text-[#999] hover:border-[#267365] dark:hover:border-[#38b29b] transition-colors shrink-0"
            title="Read Official Capabilities Document"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Profile</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-8 h-8 rounded-lg flex items-center justify-center border border-[#e0e0da] dark:border-[#2a2f38] text-[#777] dark:text-[#888] hover:text-[#1a1a1a] dark:hover:text-white hover:border-[#267365] dark:hover:border-[#38b29b] transition-all shrink-0"
            aria-label="Toggle Theme"
          >
            {darkMode ? (
              <Sun className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Moon className="w-3.5 h-3.5 shrink-0" />
            )}
          </button>

          {/* CTA */}
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-[#267365] dark:border-[#38b29b] text-[#267365] dark:text-[#38b29b] hover:bg-[#267365] hover:text-white dark:hover:bg-[#38b29b] dark:hover:text-[#0d1117] transition-all whitespace-nowrap shrink-0"
          >
            <span>Get Quote</span>
            <ArrowRight className="w-3 h-3 shrink-0" />
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg border border-[#e0e0da] dark:border-[#2a2f38] text-[#555] dark:text-[#999] shrink-0"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#e8e8e2] dark:border-[#1e2530] bg-[#fafaf8]/98 dark:bg-[#0d1117]/98 backdrop-blur-lg px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium py-1 ${
                    isActive
                      ? "text-[#267365] dark:text-[#38b29b] font-semibold"
                      : "text-[#333] dark:text-[#ccc] hover:text-[#267365]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-4 border-t border-[#e8e8e2] dark:border-[#1e2530] flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProfile();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[#e0e0da] dark:border-[#2a2f38] text-sm font-medium text-[#555] dark:text-[#999]"
            >
              <FileText className="w-4 h-4" />
              <span>Company Profile</span>
            </button>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#267365] text-white text-sm font-semibold"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
