"use client";

import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
      alert(language === "en" ? "Message sent successfully!" : "Sandesh safaltapurvak bheja gaya!");
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const contactInfo = [
    {
      icon: <Phone className="text-amber-500" />,
      title: language === "en" ? "Phone" : "Phone",
      content: "+91 9584376261",
      subContent: language === "en" ? "Available 24/7" : "24/7 uplabdh"
    },
    {
      icon: <Mail className="text-amber-500" />,
      title: language === "en" ? "Email" : "Email",
      content: "info@kurridih.com",
      subContent: language === "en" ? "We respond within 24 hours" : "Ham 24 ghante ke andar response dete hain"
    },
    {
      icon: <MapPin className="text-amber-500" />,
      title: language === "en" ? "Address" : "Pata",
      content: language === "en" ? "Kurridih, Post- Badsara, block-bhaiyathan, 497231" : "kurrIdih Gaon",
      subContent: language === "en" ? "Chhattisgarh, India" : "Chhattisgarh, Bharat"
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-24 sm:px-12 sm:py-32 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {language === "en" ? "Contact Us" : "Hamse Judein"}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-blue-50">
            {language === "en"
              ? "Get in touch with us for any inquiries, suggestions, or feedback about Kurridih village."
              : "kurrIdih gaon ke baare mein koi jaanch, sujaav ya feedback ke liye hamse sampark karein."}
          </p>
        </motion.div>
      </section>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Contact Information */}
        <section className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
              {language === "en" ? "Get in Touch" : "Hamse Sampark Karein"}
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              {language === "en"
                ? "We're here to help and answer any questions you might have."
                : "ham madad karne ke liye hain aur aapke paas hone wale koi sawaalon ka jawab denge."}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6">
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/20 flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{info.title}</h3>
                  <p className="mt-1 text-zinc-600 dark:text-zinc-400">{info.content}</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-500">{info.subContent}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white">
                {language === "en" ? "Send us a Message" : "Hamse Sandesh Bhejein"}
              </h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                {language === "en"
                  ? "Fill out the form below and we'll get back to you soon."
                  : "Neeche diye gaye form ko bharein aur ham jald hi aapko vapas karenge."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  {language === "en" ? "Full Name" : "Poora Naam"}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400"
                  placeholder={language === "en" ? "Enter your name" : "Apna naam darj karein"}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  {language === "en" ? "Email Address" : "Email Pata"}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400"
                  placeholder={language === "en" ? "your.email@example.com" : "aapka.email@example.com"}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  {language === "en" ? "Phone Number" : "Phone Number"}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400"
                  placeholder={language === "en" ? "+91 98765 43210" : "+91 98765 43210"}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  {language === "en" ? "Message" : "Sandesh"}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400 resize-none"
                  placeholder={language === "en" ? "Type your message here..." : "Yahan apna sandesh likhein..."}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-4 font-semibold text-white shadow-lg shadow-amber-600/30 transition-all hover:bg-amber-700 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {language === "en" ? "Sending..." : "Bheja ja raha hai..."}
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    {language === "en" ? "Send Message" : "Sandesh Bhejein"}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </section>
      </div>

      {/* Map Section */}
      <section className="overflow-hidden rounded-3xl bg-zinc-900">
        <div className="p-12 lg:p-24">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            {language === "en" ? "Find Us on Map" : "Hamen Map Par Dhundein"}
          </h2>
          <div className="mt-4 space-y-2">
            <p className="text-lg text-zinc-300">
              {language === "en" ? "Kurridih Village, Chhattisgarh 497231" : "kurrIdih Gaon, Chhattisgarh 497231"}
            </p>
            <p className="text-sm text-zinc-400">
              {language === "en" ? "Coordinates: 23.3468152, 82.750966" : "Nirdeshank: 23.3468152, 82.750966"}
            </p>
          </div>
          
          <div className="mt-8">
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.2345678901!2d82.750966!3d23.3468152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3988fbbab632d5b1:0x23c5049d688f7510!2sKurridih,+Chhattisgarh+497231!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[450px] md:h-[500px] lg:h-[600px]"
              />
            </div>
            
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-zinc-400">
                <p className="text-sm">
                  {language === "en" 
                    ? "Click on the map to get directions from your location"
                    : "Apni location se direction pane ke liye map par click karein"}
                </p>
              </div>
              <a
                href="https://www.google.com/maps/place/Kurridih,+Chhattisgarh+497231/@23.3468152,82.750966,6397m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3988fbbab632d5b1:0x23c5049d688f7510!8m2!3d23.3503987!4d82.7913346!16s%2Fg%2F12hq8785l?entry=ttu&g_ep=EgoyMDI2MDQxNS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-600/30 transition-all hover:bg-amber-700 hover:scale-105 active:scale-95"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {language === "en" ? "Get Directions" : "Direction Lein"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
