"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "./context/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Users, Heart, Camera } from "lucide-react";

export default function Home() {
  const { t, language } = useLanguage();

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-zinc-900 px-6 py-24 sm:px-12 sm:py-32 lg:px-24">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
          <div className="h-full w-full bg-[url('https://images.unsplash.com/photo-1540202404-1b827e69a637?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-60" />
        </div>

        <motion.div 
          className="relative z-10 w-full"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <motion.span 
            variants={fadeIn}
            className="inline-block rounded-full bg-amber-600/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-500"
          >
            {t("subtitle")}
          </motion.span>
          <motion.h1 
            variants={fadeIn}
            className="mt-6 text-5xl font-extrabold tracking-tight text-white sm:text-7xl"
          >
            {t("welcome")}
          </motion.h1>
          <motion.p 
            variants={fadeIn}
            className="mt-6 text-xl leading-relaxed text-zinc-300"
          >
            {t("description")}
          </motion.p>
          <motion.div variants={fadeIn} className="mt-10 flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-full bg-amber-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-amber-600/30 transition-all hover:bg-amber-700 hover:scale-105 active:scale-95">
              {t("explore")} <ArrowRight size={18} />
            </button>
            <button className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20">
              {t("nav_gallery")}
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {[
          { icon: <MapPin className="text-amber-500" />, title: t("nav_history"), desc: t("history_content") },
          { icon: <Users className="text-amber-500" />, title: t("nav_culture"), desc: t("culture_content") },
          { icon: <Heart className="text-amber-500" />, title: "Community", desc: language === "en" ? "A tight-knit community living in harmony with nature." : "प्रकृति के साथ सद्भाव में रहने वाला एक एकजुट समुदाय।" },
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all hover:border-amber-200 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/20">
              {feature.icon}
            </div>
            <h3 className="mt-6 text-xl font-bold text-zinc-900 dark:text-white">{feature.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </section>

      {/* Info Section */}
      <section className="overflow-hidden rounded-3xl bg-amber-600">
        <div className="flex flex-col lg:flex-row">
          <div className="flex-1 p-12 lg:p-24">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              {language === "en" ? "Preserving our Roots" : "हमारी जड़ों को संरक्षित करना"}
            </h2>
            <p className="mt-6 text-lg text-amber-50 opacity-90 leading-relaxed">
              {language === "en" 
                ? "Kurridih is not just a location; it's a legacy. We take pride in our agricultural traditions and our commitment to sustainable living."
                : "कुर्रीडीह केवल एक स्थान नहीं है; यह एक विरासत है। हमें अपनी कृषि परंपराओं और टिकाऊ जीवन के प्रति अपनी प्रतिबद्धता पर गर्व है।"}
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-bold text-white">500+</p>
                <p className="text-sm font-medium text-amber-100 opacity-80 uppercase tracking-wider">
                  {language === "en" ? "Families" : "परिवार"}
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">100%</p>
                <p className="text-sm font-medium text-amber-100 opacity-80 uppercase tracking-wider">
                  {language === "en" ? "Natural" : "प्राकृतिक"}
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-64 lg:h-auto lg:w-[40%]">
             <Image 
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop" 
              alt="Village farm"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
