"use client";

import React from "react";
import { LanguageProvider } from "../context/LanguageContext";
import { Header } from "./Header";
import { Footer } from "./Footer";

export const LayoutWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-white dark:bg-black">
        <Header />
        <main className="flex-1 overflow-y-auto bg-zinc-50 dark:bg-zinc-950">
          <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </div>
          <Footer />
        </main>
      </div>
    </LanguageProvider>
  );
};
