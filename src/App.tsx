import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ProfileModal } from "./components/ProfileModal";
import { ScrollToTop } from "./components/ScrollToTop";

import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { GalleryPage } from "./pages/GalleryPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ContactPage } from "./pages/ContactPage";

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return (
      localStorage.getItem("elemech_theme") === "dark" ||
      (!("elemech_theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  });

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("elemech_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("elemech_theme", "light");
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#fafaf8] dark:bg-[#0d1117] text-[#1a1a1a] dark:text-[#ededed] transition-colors duration-400">
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onOpenProfile={() => setIsProfileOpen(true)}
        />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage onOpenProfile={() => setIsProfileOpen(true)} />} />
            <Route path="/about" element={<AboutPage onOpenProfile={() => setIsProfileOpen(true)} />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Fallback routes */}
            <Route path="/services" element={<Navigate to="/projects" replace />} />
            <Route path="/partners" element={<Navigate to="/about" replace />} />
            <Route path="/calculator" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer onOpenProfile={() => setIsProfileOpen(true)} />

        <ProfileModal
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
