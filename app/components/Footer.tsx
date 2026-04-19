"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { MessageCircle, Send, Camera, Mail, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-black">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{t("title")}</h2>
            <p className="max-w-xs text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t("description")}
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-zinc-400 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="text-zinc-400 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
                <Send size={20} />
              </a>
              <a href="#" className="text-zinc-400 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
                <Camera size={20} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-1">
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                {t("nav_home")}
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li><a href="#" className="hover:text-amber-600 transition-colors">{t("nav_history")}</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">{t("nav_culture")}</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">{t("nav_gallery")}</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                Kurridih Village, Surajpur
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li className="flex items-center gap-2"><Mail size={14} /> info@kurridih.com</li>
                <li className="flex items-center gap-2 space-x-1">
                  <MapPin size={14} className="flex-shrink-0" /> 
                  <span>Kurridih, Post Badsara, Surajpur, Chhattisgarh 497231</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
              Newsletter
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Stay updated with the latest village news.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm focus:border-amber-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900"
              />
              <button className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-200 pt-8 text-center dark:border-zinc-800">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {t("footer_text")}
          </p>
        </div>
      </div>
    </footer>
  );
};
