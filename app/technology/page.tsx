"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";
import { ExternalLink, Bot, Brain, Sparkles, Code, Search, MessageSquare } from "lucide-react";

export default function Technology() {
  const { language } = useLanguage();

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const aiTools = [
    {
      name: "ChatGPT",
      url: "https://chat.openai.com",
      desc: language === "en" 
        ? "Advanced AI assistant for conversations and content creation"
        : "Vartalaap aur content creation ke liye advanced AI assistant",
      icon: <MessageSquare className="text-green-500" />,
      category: "Chat Assistant"
    },
    {
      name: "Perplexity",
      url: "https://perplexity.ai",
      desc: language === "en"
        ? "AI-powered search and research assistant"
        : "AI-powered search aur research assistant",
      icon: <Search className="text-blue-500" />,
      category: "Search"
    },
    {
      name: "Gemini",
      url: "https://gemini.google.com",
      desc: language === "en"
        ? "Google's advanced AI for various tasks"
        : "Vibhinn kaamon ke liye Google ka advanced AI",
      icon: <Brain className="text-purple-500" />,
      category: "Multi-Purpose"
    },
    {
      name: "Claude",
      url: "https://claude.ai",
      desc: language === "en"
        ? "Anthropic's AI assistant for analysis and writing"
        : "Analysis aur writing ke liye Anthropic ka AI assistant",
      icon: <Sparkles className="text-amber-500" />,
      category: "Assistant"
    },
    {
      name: "DeepSeek",
      url: "https://chat.deepseek.com",
      desc: language === "en"
        ? "Advanced AI model for coding and technical tasks"
        : "Coding aur technical kaamon ke liye advanced AI model",
      icon: <Code className="text-red-500" />,
      category: "Technical"
    },
    {
      name: "GitHub Copilot",
      url: "https://github.com/features/copilot",
      desc: language === "en"
        ? "AI-powered code completion and assistance"
        : "AI-powered code completion aur assistance",
      icon: <Bot className="text-indigo-500" />,
      category: "Coding"
    }
  ];

  const categories = ["All", "Chat Assistant", "Search", "Multi-Purpose", "Technical", "Coding"];
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredTools = selectedCategory === "All" 
    ? aiTools 
    : aiTools.filter(tool => tool.category === selectedCategory);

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
            {language === "en" ? "AI & Technology Tools" : "AI aur Technology Tools"}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-purple-50">
            {language === "en"
              ? "Access the latest AI tools and technology resources for education and productivity."
              : "Shiksha aur productivity ke liye latest AI tools aur technology resources ki access karein."}
          </p>
        </motion.div>
      </section>

      {/* Category Filter */}
      <section className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                selectedCategory === category
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* AI Tools Grid */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredTools.map((tool, i) => (
          <motion.a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group block rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all hover:border-purple-200 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/20">
                {tool.icon}
              </div>
              <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700 dark:bg-purple-900/20 dark:text-purple-400">
                {tool.category}
              </span>
            </div>
            
            <h3 className="mt-6 text-xl font-bold text-zinc-900 dark:text-white group-hover:text-purple-600 transition-colors">
              {tool.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {tool.desc}
            </p>
            
            <div className="mt-6 flex items-center gap-2 text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-sm font-medium">
                {language === "en" ? "Open Tool" : "Tool Kholiye"}
              </span>
              <ExternalLink size={16} />
            </div>
          </motion.a>
        ))}
      </section>

      {/* Additional Resources */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-zinc-900 to-zinc-800">
        <div className="p-12 lg:p-24">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            {language === "en" ? "Learning Resources" : "Seeksha Resources"}
          </h2>
          <p className="mt-4 text-lg text-zinc-300">
            {language === "en"
              ? "Additional resources to learn about AI and technology"
              : "AI aur technology ke baare mein seekhne ke liye additional resources"}
          </p>
          
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                name: language === "en" ? "AI Basics Course" : "AI Basics Course",
                url: "https://www.coursera.org/learn/introduction-to-artificial-intelligence",
                desc: language === "en" 
                  ? "Free course to understand AI fundamentals"
                  : "AI fundamentals samajhne ke liye free course"
              },
              {
                name: language === "en" ? "Digital India Portal" : "Digital India Portal",
                url: "https://digitalindia.gov.in",
                desc: language === "en"
                  ? "Government digital initiatives and programs"
                  : "Sarkar digital initiatives aur programs"
              }
            ].map((resource, i) => (
              <motion.a
                key={i}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-center justify-between rounded-xl border border-zinc-700 bg-zinc-800/50 p-6 backdrop-blur-sm transition-all hover:border-zinc-600 hover:bg-zinc-800"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-zinc-200 transition-colors">
                    {resource.name}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">
                    {resource.desc}
                  </p>
                </div>
                <ExternalLink className="text-zinc-400 group-hover:text-white transition-colors" size={20} />
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
