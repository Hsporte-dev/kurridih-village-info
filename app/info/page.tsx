"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Award, TreePine, Wheat } from "lucide-react";

export default function Info() {
  const { t, language } = useLanguage();

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const infoSections = [
    {
      icon: <MapPin className="text-amber-500" />,
      title: language === "en" ? "Location" : " location",
      content: language === "en" 
        ? "Kurridih is located in Surajpur district, Chhattisgarh. Situated under Post Badsara (497231), our village reflects the vibrant culture of the Sarguja region."
        : "kurrIdih surajpur jile, chhattisgarh mein sthit hai. Post Badsara (497231) ke antargat aane wala hamara gaon sarguja kshetra ki jivant sanskriti ko pradarshit karta hai."
    },
    {
      icon: <Users className="text-amber-500" />,
      title: language === "en" ? "Population" : "jaankanki",
      content: language === "en"
        ? "With over 500 families and approximately 2,500 residents, Kurridih is a vibrant community where agriculture forms the backbone of our economy."
        : "500 se zyada parivaaron aur lagbhag 2,500 nivaasion ke saath, kurrIdih ek jeevanta samuday hai jahaan kheti hamari economy ki backbone hai."
    },
    {
      icon: <Wheat className="text-amber-500" />,
      title: language === "en" ? "Agriculture" : "kheti",
      content: language === "en"
        ? "Our village is known for producing high-quality rice, pulses, and vegetables. The fertile soil and favorable climate make it ideal for traditional farming practices."
        : "hamara gaon uchch gunavatta ke chawal, daal aur sabziyon ke utpaadan ke liye jaana jaata hai. urvara soil aur anukool climate ise paramparik kheti practices ke liye ideal banate hain."
    },
    {
      icon: <TreePine className="text-amber-500" />,
      title: language === "en" ? "Environment" : "parivesh",
      content: language === "en"
        ? "Kurridih takes pride in its clean environment and green initiatives. We have several tree plantation drives and maintain a balance between development and nature."
        : "kurrIdih ko apni saaf environment aur green initiatives par garv hai. hamare paas kayi tree plantation drives hain aur development aur nature ke beech santulan banate hain."
    },
    {
      icon: <Award className="text-amber-500" />,
      title: language === "en" ? "Achievements" : "uplabdhi",
      content: language === "en"
        ? "Our village has been recognized for excellent sanitation facilities and has won several awards for cleanliness and community development initiatives."
        : "hamara gaanv shreshth sanitation ke liye pehchaana gaya hai aur safai aur community development initiatives ke liye kayi awards jeeta hai."
    },
    {
      icon: <Calendar className="text-amber-500" />,
      title: language === "en" ? "Festivals" : "tyohaar",
      content: language === "en"
        ? "We celebrate major festivals like Diwali, Holi, and local festivals such as Hareli and Pola with great enthusiasm, showcasing our rich cultural heritage."
        : "ham diwali, holi jaise bade tyohaaron aur hareli aur pola jaise sthaniya tyohaaron ko bahut utsaah se manate hain, jo hamari samriddh sanskritik virasat ko pradarshit karte hain."
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-24 sm:px-12 sm:py-32 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {language === "en" ? "About Kurridih Village" : "kurrIdih Gaon ke Baare Mein"}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-amber-50">
            {language === "en"
              ? "Discover the rich history, culture, and development of our beloved village."
              : "hamare priya gaon ki samriddh itihaas, sanskriti aur vikas ke baare mein jaanein."}
          </p>
        </motion.div>
      </section>

      {/* Info Grid */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {infoSections.map((section, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all hover:border-amber-200 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/20">
              {section.icon}
            </div>
            <h3 className="mt-6 text-xl font-bold text-zinc-900 dark:text-white">{section.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {section.content}
            </p>
          </motion.div>
        ))}
      </section>

      {/* Government Websites Section */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="p-12 lg:p-24">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            {language === "en" ? "Government Services" : "Sarkari Sevaen"}
          </h2>
          <p className="mt-4 text-lg text-blue-50">
            {language === "en"
              ? "Quick access to important government websites and services"
              : "Mahatvapurn sarkari websites aur sevaon ki jald access"}
          </p>
          
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: language === "en" ? "Pharmacy Portal" : "Pharmacy Portal", url: "https://pharmacy.cg.nic.in", desc: language === "en" ? "Medicine and pharmacy services" : "Dawa aur pharmacy sevaen" },
              { name: language === "en" ? "MGNREGA" : "MGNREGA", url: "https://nrega.nic.in", desc: language === "en" ? "Employment guarantee scheme" : "Rozgar guarantee yojna" },
              { name: language === "en" ? "CG Vyapam" : "CG Vyapam", url: "https://vyapamcg.cgstate.gov.in/Posts?tag=ONLINE%20APPLICATION", desc: language === "en" ? "Professional examination board" : "Professional pariksha board" },
              { name: language === "en" ? "SSC" : "SSC", url: "https://ssc.nic.in", desc: language === "en" ? "Staff Selection Commission" : "Staff Selection Commission" },
              { name: language === "en" ? "CGPSC" : "CGPSC", url: "https://psc.cg.gov.in", desc: language === "en" ? "Public Service Commission" : "Public Service Commission" },
              { name: language === "en" ? "CG Khadya" : "CG Khadya", url: "https://khadya.cg.nic.in", desc: language === "en" ? "Food and civil supplies" : "Khadhya aur civil supplies" },
              { name: language === "en" ? "Surajpur District" : "Surajpur Jila", url: "https://surajpur.nic.in/", desc: language === "en" ? "Surajpur district official website" : "Surajpur jila official website" },
              { name: language === "en" ? "CG Bhunaksha" : "CG Bhunaksha", url: "https://bhunaksha.cg.nic.in/", desc: language === "en" ? "Chhattisgarh land records and revenue portal" : "Chhattisgarh jamabandi aur revenue portal" },
              { name: language === "en" ? "Digital Locker" : "Digital Locker", url: "https://digilocker.gov.in", desc: language === "en" ? "Digital document storage" : "Digital document storage" }
            ].map((site, i) => (
              <motion.a
                key={i}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group block rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/20"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-100 transition-colors">
                      {site.name}
                    </h3>
                    <p className="mt-2 text-sm text-blue-100 opacity-80">
                      {site.desc}
                    </p>
                  </div>
                  <div className="text-blue-200 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="overflow-hidden rounded-3xl bg-zinc-900">
        <div className="p-12 lg:p-24">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            {language === "en" ? "Village at a Glance" : "Ek Nazar Mein Gaanv"}
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { number: "500+", label: language === "en" ? "Families" : "Parivaar" },
              { number: "2,500", label: language === "en" ? "Population" : "Aabaadi" },
              { number: "1,200", label: language === "en" ? "Hectares" : "Hectar" },
              { number: "100%", label: language === "en" ? "Literacy Rate" : "Shiksha Dar" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold text-amber-500">{stat.number}</p>
                <p className="mt-2 text-sm font-medium text-zinc-400 uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
