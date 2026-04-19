"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "hi";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

// Keep English translations as base
const baseTranslations = {
  title: "Kurridih Village",
  subtitle: "Heart of Chhattisgarh",
  nav_home: "Home",
  nav_info: "Info",
  nav_technology: "Technology",
  nav_history: "History",
  nav_culture: "Culture",
  nav_gallery: "Gallery",
  nav_contact: "Contact",
  nav_menu: "Menu",
  nav_services: "Services",
  nav_about: "About",
  welcome: "Welcome to Kurridih",
  description: "Kurridih village reflects a beautiful blend of rich cultural heritage and natural serenity. Located in the heart of Chhattisgarh, it showcases the vibrant traditions of the Sarguja region. The people here are simple, hardworking, and deeply connected to nature. Agriculture is the primary livelihood, with farmers cultivating crops like paddy, maize, and other seasonal produce. Alongside traditional farming methods, modern techniques are gradually being adopted. Festivals and local fairs hold great importance in village life. Every celebration is filled with enthusiasm, featuring folk songs, traditional dances, and colorful attire. Cultural expressions such as Karma dance and Dadariya songs represent the true spirit of Sarguja’s heritage. Surrounded by lush greenery, open fields, and a peaceful environment, Kurridih offers a sense of calm and harmony. It is truly a place where tradition meets tranquility, creating a unique and enriching rural experience.",
  explore: "Explore Village",
  sidebar_title: "Quick Links",
  footer_text: "© 2026 Kurridih Village (Badsara), Surajpur, Chhattisgarh 497231. All rights reserved.",
  history_content: "Kurridih has a long history dating back to ancient times, known for its agricultural roots and vibrant community spirit.",
  culture_content: "Our culture is defined by local festivals like Hareli, Pola, and Teej, celebrated with traditional dance and music.",
  info_content: "Get to know more about Kurridih village, its people, and its traditions.",
  gallery_content: "Explore the vibrant culture and natural beauty of Kurridih through our photo gallery.",
  contact_content: "Get in touch with us to know more about Kurridih village or to plan your visit.",
  lang_en: "English",
  lang_hi: "Hindi",
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    // Check if there's an existing translation cookie
    const cookies = document.cookie.split(';');
    const transCookie = cookies.find(c => c.trim().startsWith('googtrans='));
    if (transCookie && transCookie.includes('/hi')) {
      setLanguageState("hi");
    }

    // Initialize Google Translate Widget
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,hi',
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    
    // Set Google Translate Cookie
    const domain = window.location.hostname;
    const cookieValue = lang === "hi" ? "/en/hi" : "/en/en";
    
    document.cookie = `googtrans=${cookieValue}; path=/; domain=${domain}`;
    document.cookie = `googtrans=${cookieValue}; path=/;`;
    
    // Reload to apply translation
    window.location.reload();
  };

  const t = (key: string) => {
    // Always return English as the base text, Google Translate will handle the rest in the browser
    return baseTranslations[key as keyof typeof baseTranslations] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div id="google_translate_element" style={{ display: 'none' }}></div>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
