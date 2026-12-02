"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/context/LanguageContext";

const translations = {
  en: {
    status: "Error 404",
    title: "This page is off the grid.",
    message: "We couldn't connect you to the requested URL. The link might be broken, or this roadmap has been permanently relocated.",
    returnHome: "Return Home",
    searchResource: "Search Resource",
  },
  hi: {
    status: "त्रुटि 404",
    title: "यह पृष्ठ उपलब्ध नहीं है।",
    message: "हम अनुरोधित URL से कनेक्ट नहीं कर सके। लिंक टूटा हो सकता है, या यह मार्गदर्शिका स्थायी रूप से स्थानांतरित हो चुकी है।",
    returnHome: "होम पर वापस जाएं",
    searchResource: "संसाधन खोजें",
  },
};

export default function NotFound() {
  const { language } = useLanguage();
  const t = translations[language];

  const handleSearchTrigger = () => {
    window.dispatchEvent(new CustomEvent("open-search"));
  };

  return (
    <main className="flex-grow flex flex-col items-center justify-center bg-[#FAF8FF] dark:bg-[#131026] min-h-[85vh] relative overflow-hidden px-6 py-12">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
      <div className="absolute -top-12 -right-12 w-80 h-80 bg-[#DFD5FF]/60 dark:bg-[#6C4CEB]/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-[#FCD34D]/35 dark:bg-[#FCD34D]/10 rounded-full blur-3xl" />
    </div>

      <div className="max-w-md w-full text-center relative z-10 flex flex-col items-center">
        {/* SVG Broken Wires Illustration */}
        <div className="w-full max-w-[280px] sm:max-w-[320px] aspect-[2/1] mb-10 select-none">
          <svg
            viewBox="0 0 400 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            {/* Left wire */}
            <path
              d="M 10 100 C 50 100, 100 120, 150 100"
              stroke="#6C4CEB"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 10 100 C 50 100, 100 120, 150 100"
              stroke="#8F9BFF"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.8"
            />
            {/* Exposed copper on left */}
            <path d="M 150 100 L 158 96" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 150 100 L 160 102" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            <path d="M 150 100 L 156 106" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />

            {/* Right wire */}
            <path
              d="M 390 100 C 350 100, 300 80, 250 100"
              stroke="#ff5a1f"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 390 100 C 350 100, 300 80, 250 100"
              stroke="#ffaa80"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.8"
            />
            {/* Exposed copper on right */}
            <path d="M 250 100 L 242 97" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 250 100 L 240 101" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            <path d="M 250 100 L 244 105" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />

            {/* Sparks (Animated via Framer Motion) */}
            {/* Spark 1 */}
            <motion.path
              d="M 175 90 L 180 98 L 170 100 L 178 110"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{
                opacity: [0, 1, 0, 1, 0],
                scale: [0.8, 1.2, 0.9, 1.1, 0.8],
                x: [0, -5, 2, -2, 0],
                y: [0, 2, -4, 3, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Spark 2 */}
            <motion.path
              d="M 225 110 L 220 102 L 230 100 L 222 90"
              stroke="#ff5a1f"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{
                opacity: [1, 0, 1, 0, 1],
                scale: [1, 0.7, 1.2, 0.8, 1],
                x: [0, 4, -2, 3, 0],
                y: [0, -3, 2, -2, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Neon glowing particles */}
            <motion.circle
              cx="190"
              cy="80"
              r="3"
              fill="#6C4CEB"
              animate={{
                y: [0, -20],
                x: [0, -10],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            <motion.circle
              cx="210"
              cy="120"
              r="4"
              fill="#ff5a1f"
              animate={{
                y: [0, 20],
                x: [0, 10],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0.5,
              }}
            />
            <motion.circle
              cx="200"
              cy="95"
              r="2.5"
              fill="#F59E0B"
              animate={{
                y: [0, -15],
                x: [0, 15],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0.2,
              }}
            />
            <motion.circle
              cx="170"
              cy="115"
              r="2"
              fill="#6C4CEB"
              animate={{
                y: [0, 10],
                x: [0, -15],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0.8,
              }}
            />

            {/* Dotted arch between them to represent disconnected current */}
            <path
              d="M 160 100 Q 200 120 240 100"
              stroke="#D97706"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              opacity="0.3"
            />
          </svg>
        </div>

        {/* Status Code */}
        <span className="text-[11px] font-black uppercase tracking-[0.15em] text-[#18181B] bg-[#FCD34D] border-2 border-[#18181B] px-4 py-1.5 rounded-full mb-6 shadow-[0_2px_0_#18181B]">
          {t.status}
        </span>

        {/* Content */}
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-dark mb-4 tracking-tight leading-tight">
          {t.title}
        </h1>

        <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed font-medium mb-10 max-w-sm">
          {t.message}
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
          <Link
            href="/"
            className="group flex items-center justify-center gap-2 bg-[#6C4CEB] hover:bg-[#5737D6] border-2 border-[#18181B] text-white rounded-full px-6 py-3.5 w-full text-sm font-extrabold tracking-wide transition-all shadow-[0_4px_0_#18181B] hover:-translate-y-0.5 hover:shadow-[0_6px_0_#18181B] cursor-pointer"
          >
            <Icon icon="solar:home-2-linear" className="w-5 h-5" />
            <span>{t.returnHome}</span>
          </Link>

          <button
            onClick={handleSearchTrigger}
            className="group flex items-center justify-center gap-2 bg-white dark:bg-[#17142B] hover:bg-[#DFD5FF] dark:hover:bg-[#6C4CEB]/30 border-2 border-[#18181B] dark:border-slate-400 text-[#18181B] dark:text-white rounded-full px-6 py-3.5 w-full text-sm font-extrabold tracking-wide transition-all shadow-[0_4px_0_#18181B] hover:-translate-y-0.5 hover:shadow-[0_6px_0_#18181B] cursor-pointer"
          >
            <Icon icon="solar:magnifer-linear" className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
            <span>{t.searchResource}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
