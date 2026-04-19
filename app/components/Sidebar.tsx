"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Home, BookOpen, Users, ImageIcon, Phone, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { t } = useLanguage();

  const menuItems = [
    { icon: <Home size={18} />, label: t("nav_home"), href: "/" },
    { icon: <BookOpen size={18} />, label: t("nav_info"), href: "/info" },
    { icon: <ImageIcon size={18} />, label: t("nav_gallery"), href: "/gallery" },
    { icon: <Phone size={18} />, label: t("nav_contact"), href: "/contact" },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          ></motion.div>
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-zinc-200 bg-white shadow-2xl transition-transform duration-300 ease-in-out dark:border-zinc-800 dark:bg-zinc-950 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 lg:hidden">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">{t("sidebar_title")}</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-6">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-zinc-600 transition-all hover:bg-amber-50 hover:text-amber-700 dark:text-zinc-400 dark:hover:bg-amber-900/10 dark:hover:text-amber-500"
              >
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                    {item.icon}
                  </span>
                  {item.label}
                </div>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </nav>

          <div className="mt-auto p-4">
            <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white shadow-lg shadow-amber-500/20">
              <h3 className="text-sm font-bold uppercase tracking-wider opacity-90">Kurridih Village</h3>
              <p className="mt-2 text-xs font-medium leading-relaxed opacity-80">
                Explore the hidden gems of our community.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
