"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import {
  ScallopedBadge,
  ConcentricRings,
  WaveBlobPattern,
  DotGridPattern,
} from "../ui/PlayfulDecor";

const translations = {
  en: {
    headlinePre: "Built like a ",
    headlineScript: "senior,",
    headlinePost: "not like a brand.",
    tags: [
      { label: "#actually-free", bg: "bg-[#DFD5FF] text-[#18181B]", rot: "-rotate-6" },
      { label: "#no-agenda", bg: "bg-[#FCD34D] text-[#18181B]", rot: "rotate-3" },
      { label: "#honest-guides", bg: "bg-[#6C4CEB] text-white", rot: "-rotate-2" },
    ],
    card1TitlePre: "Actually",
    card1TitleScript: "free",
    card1Desc:
      "No paywall, no email gate, no upsell. Every guide stays free because the next student behind you deserves the same head start.",
    card2TitlePre: "No coaching",
    card2TitleScript: "agenda",
    card2Desc:
      "We don't sell courses or get kickbacks. We're not pushing IIT or IIM. Just honest reads on what each path actually demands.",
    card3TitlePre: "Careers nobody",
    card3TitleScript: "covers",
    card3Desc:
      "Urban planner, animator, agronomist, naval architect. The careers your career counselor forgot, written by people doing them.",
  },
  hi: {
    headlinePre: "एक ",
    headlineScript: "सीनियर",
    headlinePost: "की तरह, ब्रांड की तरह नहीं।",
    tags: [
      { label: "#पूरी-तरह-मुफ़्त", bg: "bg-[#DFD5FF] text-[#18181B]", rot: "-rotate-3" },
      { label: "#कोई-एजेंडा-नहीं", bg: "bg-[#FCD34D] text-[#18181B]", rot: "rotate-2" },
      { label: "#ईमानदार-गाइड", bg: "bg-[#6C4CEB] text-white", rot: "-rotate-2" },
    ],
    card1TitlePre: "वास्तव में",
    card1TitleScript: "मुफ़्त",
    card1Desc:
      "कोई पेवॉल नहीं, कोई ईमेल गेट नहीं, कोई अपसेल नहीं। हर गाइड मुफ़्त रहती है क्योंकि आपके बाद आने वाले छात्र भी एक समान शुरुआत के हकदार हैं।",
    card2TitlePre: "कोई कोचिंग",
    card2TitleScript: "एजेंडा नहीं",
    card2Desc:
      "हम कोई कोर्स नहीं बेचते या कमीशन नहीं लेते। हम IIT या IIM में जाने का कोई दबाव नहीं डाल रहे। बस प्रत्येक मार्ग का ईमानदार विश्लेषण देते हैं।",
    card3TitlePre: "अनछुए",
    card3TitleScript: "करियर विकल्प",
    card3Desc:
      "अर्बन प्लानर, एनिमेटर, एग्रोनोमिस्ट, नेवल आर्किटेक्ट। वे करियर जिन्हें आपके काउंसलर भूल गए, उन्हें उन लोगों द्वारा लिखा गया है जो इन्हें जी रहे हैं।",
  },
};

export default function WhyWhatnow() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0E0C1D] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top Row: Editorial Heading + Floating Hashtag Pills (matching WonderKids "Our interactive features") */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#18181B] dark:text-white tracking-tight leading-[1.15] max-w-xl">
            {t.headlinePre}
            <span className="font-script text-[#6C4CEB] dark:text-[#DFD5FF] text-[1.15em] font-bold">
              {t.headlineScript}
            </span>
            <br />
            {t.headlinePost}
          </h2>

          {/* Floating Hashtag Pill Cluster */}
          <div className="relative flex flex-wrap items-center gap-3 p-5 rounded-[2.5rem] border border-slate-200/80 dark:border-slate-800 bg-[#FAF8FF] dark:bg-[#17142B]/60">
            {t.tags.map((tag) => (
              <span
                key={tag.label}
                className={`px-4 py-1.5 rounded-full text-xs font-extrabold shadow-xs transition-transform hover:scale-105 ${tag.bg} ${tag.rot}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>

        {/* 3 Color-Blocked Rounded Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {/* Card 1: Soft Lavender */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="relative rounded-[2.25rem] bg-[#DFD5FF] dark:bg-[#2B2250] text-[#18181B] dark:text-white p-8 sm:p-10 flex flex-col justify-between min-h-[20rem] overflow-hidden"
          >
            <div className="absolute -right-6 -top-6 opacity-35 dark:opacity-25 pointer-events-none">
              <ConcentricRings className="w-40 h-40 text-[#6C4CEB] dark:text-[#DFD5FF]" />
            </div>

            <div className="mb-10 relative z-10">
              <ScallopedBadge className="w-16 h-16" fill="#FFF8EB">
                <Icon icon="solar:lock-unlocked-bold-duotone" className="w-7 h-7 text-[#6C4CEB]" />
              </ScallopedBadge>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-3">
                {t.card1TitlePre}
                <br />
                <span className="font-script text-[1.18em] font-bold text-[#6C4CEB] dark:text-[#FCD34D]">
                  {t.card1TitleScript}
                </span>
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#18181B]/80 dark:text-slate-200 font-medium">
                {t.card1Desc}
              </p>
            </div>
          </motion.div>

          {/* Card 2: Vibrant Violet Purple */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="relative rounded-[2.25rem] bg-[#6C4CEB] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[20rem] overflow-hidden shadow-lg shadow-[#6C4CEB]/20"
          >
            <div className="absolute -right-4 top-3 opacity-35 pointer-events-none">
              <WaveBlobPattern color="#DFD5FF" className="w-44 h-28" />
            </div>

            <div className="mb-10 relative z-10">
              <ScallopedBadge className="w-16 h-16" fill="rgba(255,255,255,0.22)">
                <Icon icon="solar:shield-check-bold-duotone" className="w-7 h-7 text-white" />
              </ScallopedBadge>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-3">
                {t.card2TitlePre}
                <br />
                <span className="font-script text-[1.18em] font-bold text-[#FCD34D]">
                  {t.card2TitleScript}
                </span>
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-white/85 font-medium">
                {t.card2Desc}
              </p>
            </div>
          </motion.div>

          {/* Card 3: Warm Sunshine Yellow */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="relative rounded-[2.25rem] bg-[#FCD34D] text-[#18181B] p-8 sm:p-10 flex flex-col justify-between min-h-[20rem] overflow-hidden"
          >
            <div className="absolute right-4 top-4 opacity-60 pointer-events-none">
              <DotGridPattern className="w-28 h-28 text-white" />
            </div>

            <div className="mb-10 relative z-10">
              <ScallopedBadge className="w-16 h-16" fill="#FFF8EB">
                <Icon icon="solar:compass-bold-duotone" className="w-7 h-7 text-[#F59E0B]" />
              </ScallopedBadge>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-3">
                {t.card3TitlePre}
                <br />
                <span className="font-script text-[1.18em] font-bold text-[#6C4CEB]">
                  {t.card3TitleScript}
                </span>
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#18181B]/80 font-medium">
                {t.card3Desc}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
