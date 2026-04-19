"use client";

import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Globe, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-xl dark:bg-black/70">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left Section - Logo */}
        <div className="flex items-center gap-3">
          <img 
            src="/assets/logo_k.png" 
            alt="Kurridih Village Logo"
            width={60}
            height={60}
            className="rounded-lg h-10 w-auto"
          />
        </div>

        {/* Desktop Nav & Language Switch */}
        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-10 lg:flex">
            <a href="/" className="nav-link text-sm font-medium hover:text-amber-600 transition-colors">{t("nav_home")}</a>
            <a href="/info" className="nav-link text-sm font-medium hover:text-amber-600 transition-colors">{t("nav_info")}</a>
            <a href="/technology" className="nav-link text-sm font-medium hover:text-amber-600 transition-colors">{t("nav_technology")}</a>
            <a href="/gallery" className="nav-link text-sm font-medium hover:text-amber-600 transition-colors">{t("nav_gallery")}</a>
            <a href="/contact" className="nav-link text-sm font-medium hover:text-amber-600 transition-colors">{t("nav_contact")}</a>
          </nav>

          <div className="flex items-center gap-4">
            {/* Language Switch - Hidden on Mobile, Visible on Desktop */}
            <div className="hidden lg:flex items-center gap-1 rounded-full border border-zinc-200 bg-white/50 p-1 dark:border-zinc-800 dark:bg-zinc-900/50">
              <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                  language === "en" ? "bg-amber-600 text-white" : "text-zinc-600"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("hi")}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                  language === "hi" ? "bg-amber-600 text-white" : "text-zinc-600"
                }`}
              >
                हि
              </button>
            </div>

            {/* Mobile Menu Button - Moved to Right */}
            <button
              onClick={toggleMenu}
              className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900 lg:hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 200 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white lg:hidden h-screen w-full flex flex-col"
          >
            {/* Mobile Menu Header */}
            <div className="flex h-16 items-center justify-between px-6 border-b border-zinc-100">
               <img 
                src="/assets/logo_k.png" 
                alt="Logo"
                width={40}
                height={40}
              />
              <button
                onClick={toggleMenu}
                className="p-2 text-zinc-600 hover:bg-zinc-100 rounded-full"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col p-8 gap-8">
              <a href="/" onClick={toggleMenu} className="text-2xl font-semibold text-zinc-900 hover:text-amber-600 transition-colors border-b border-zinc-50 pb-2">{t("nav_home")}</a>
              <a href="/info" onClick={toggleMenu} className="text-2xl font-semibold text-zinc-900 hover:text-amber-600 transition-colors border-b border-zinc-50 pb-2">{t("nav_info")}</a>
              <a href="/technology" onClick={toggleMenu} className="text-2xl font-semibold text-zinc-900 hover:text-amber-600 transition-colors border-b border-zinc-50 pb-2">{t("nav_technology")}</a>
              <a href="/gallery" onClick={toggleMenu} className="text-2xl font-semibold text-zinc-900 hover:text-amber-600 transition-colors border-b border-zinc-50 pb-2">{t("nav_gallery")}</a>
              <a href="/contact" onClick={toggleMenu} className="text-2xl font-semibold text-zinc-900 hover:text-amber-600 transition-colors border-b border-zinc-50 pb-2">{t("nav_contact")}</a>
            </nav>

            <div className="mt-auto p-8 bg-zinc-50">
               <p className="text-sm text-zinc-500 mb-4">Select Language</p>
               <div className="flex gap-4">
                  <button
                    onClick={() => { setLanguage("en"); toggleMenu(); }}
                    className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                      language === "en" ? "bg-amber-600 text-white shadow-lg" : "bg-white text-zinc-600 border border-zinc-200"
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => { setLanguage("hi"); toggleMenu(); }}
                    className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                      language === "hi" ? "bg-amber-600 text-white shadow-lg" : "bg-white text-zinc-600 border border-zinc-200"
                    }`}
                  >
                    हिन्दी
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};