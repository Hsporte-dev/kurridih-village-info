"use client";

import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, Filter, Camera, Calendar, MapPin } from "lucide-react";

export default function Gallery() {
  const { t, language } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: language === "en" ? "All Photos" : "Saree Photo" },
    { id: "festival", name: language === "en" ? "Festivals" : "Tyohaar" },
    { id: "village", name: language === "en" ? "Village Life" : "Gaon Ki Zindagi" },
    { id: "agriculture", name: language === "en" ? "Agriculture" : "Kheti" },
    { id: "nature", name: language === "en" ? "Nature" : "Prakriti" }
  ];

  const galleryImages = [
    {
      id: 1,
      src: "/assets/IMG-20200911-WA0006.jpg",
      category: "village",
      title: language === "en" ? "Village Life" : "Gaon Ka Jeevan",
      description: language === "en" ? "Capturing the daily essence of Kurridih" : "Kurridih ke dainik jeevan ki jhalak",
      date: "2020-09-11"
    },
    {
      id: 2,
      src: "/assets/IMG-20210105-WA0106.jpg",
      category: "agriculture",
      title: language === "en" ? "Paddy Fields" : "Dhan Ke Khet",
      description: language === "en" ? "Traditional farming in Surajpur" : "Surajpur mein paramparik kheti",
      date: "2021-01-05"
    },
    {
      id: 3,
      src: "/assets/IMG-20200911-WA0020.jpg",
      category: "festival",
      title: language === "en" ? "Local Gathering" : "Sthaniya Sammelan",
      description: language === "en" ? "Community bonding during festivals" : "Tyoharon ke dauran samudayik meljol",
      date: "2020-09-11"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1540202404-1b827e69a637?q=80&w=800&auto=format&fit=crop",
      category: "nature",
      title: language === "en" ? "Sunset Landscape" : "Surajast Ka Drishya",
      description: language === "en" ? "Golden hour over the village fields" : "Gaon ke khetu par sunehri sham",
      date: "2024-04-05"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=800&auto=format&fit=crop",
      category: "agriculture",
      title: language === "en" ? "Vegetable Harvesting" : "Sabziyon Ki Kheti",
      description: language === "en" ? "Fresh produce from our village farms" : "Hamare gaon ke kheton se tazaa sabziyan",
      date: "2024-05-10"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
      category: "nature",
      title: language === "en" ? "Green Valley" : "Hari Ghati",
      description: language === "en" ? " Lush greenery surrounding the village" : "Gaon ke charon aur hariyali",
      date: "2024-06-15"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1595004022264-8d9a4c567aee?q=80&w=800&auto=format&fit=crop",
      category: "agriculture",
      title: language === "en" ? "Modern Farming" : "Adhunik Kheti",
      description: language === "en" ? "Adopting new techniques for better yield" : "Behtar upaj ke liye nayi takneek",
      date: "2024-07-20"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
      category: "village",
      title: language === "en" ? "Village Path" : "Gaon Ki Gali",
      description: language === "en" ? "Peaceful paths connecting our community" : "Samuday ko jodne wale shant raste",
      date: "2024-08-12"
    }
  ];

  const filteredImages = galleryImages.filter(image => {
    const matchesCategory = selectedCategory === "all" || image.category === selectedCategory;
    const matchesSearch = image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         image.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-24 sm:px-12 sm:py-32 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {language === "en" ? "Photo Gallery" : "Photo Gallery"}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-purple-50">
            {language === "en"
              ? "Explore the visual journey of Kurridih village through our curated collection of memories."
              : "hamare dharitit smritiyon ke sangham ke maadhyam se kurrIdih gaon ka drishya gaman karein."}
          </p>
        </motion.div>
      </section>

      {/* Search and Filter */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={language === "en" ? "Search photos..." : "Photo khojein..."}
              className="w-full rounded-xl border border-zinc-300 bg-white pl-10 pr-4 py-3 text-zinc-900 placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-amber-600 text-white shadow-lg shadow-amber-600/30"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <p className="text-zinc-600 dark:text-zinc-400">
          {language === "en" 
            ? `Showing ${filteredImages.length} of ${galleryImages.length} photos`
            : `${galleryImages.length} mein se ${filteredImages.length} photo dikhaye ja rahe hain`
          }
        </p>
      </section>

      {/* Gallery Grid */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredImages.map((image, i) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedImage(image.id)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:border-amber-200 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={image.src}
                alt={image.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-sm font-semibold">{image.title}</h3>
                <p className="text-xs opacity-90">{image.description}</p>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {image.date}
                </span>
                <span className="rounded-full bg-amber-100 px-2 py-1 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">
                  {categories.find(cat => cat.id === image.category)?.name}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 z-10"
              >
                <X size={24} />
              </button>
              
              {(() => {
                const image = galleryImages.find(img => img.id === selectedImage);
                return image ? (
                  <>
                    <img
                      src={image.src}
                      alt={image.title}
                      className="h-full w-full object-contain"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                      <h3 className="text-xl font-semibold text-white">{image.title}</h3>
                      <p className="text-zinc-300">{image.description}</p>
                      <div className="mt-2 flex items-center gap-4 text-sm text-zinc-400">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {image.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {categories.find(cat => cat.id === image.category)?.name}
                        </span>
                      </div>
                    </div>
                  </>
                ) : null;
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
