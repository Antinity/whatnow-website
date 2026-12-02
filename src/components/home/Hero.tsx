"use client";

import React, { useState } from "react";
import Marquee from "./Marquee";
import Image from "next/image";
import Button from "../ui/Button";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import CareerWizard from "./CareerWizard";
import {
  SquiggleUnderline,
  DoodleArrow,
  ConcentricRings,
  CircularStampBadge,
  ScallopedBadge,
} from "../ui/PlayfulDecor";

const translations = {
  en: {
    titlePrefix: "Boards are",
    titleHighlight1: "over.",
    titleMid: "Now",
    titleHighlight2: "what?",
    subtitle:
      "Honest guides to every course, career, and entrance exam, from people who don't earn a cut when you choose.",
    explore: "Find Your Path",
    browse: "Browse Careers",
    alt: "Line illustration of a student weighing different career paths",
    stamp: "WHATNOW • HONEST GUIDES • ",
    leftTag: "After 12th",
    rightTag: "₹0 Always",
  },
  hi: {
    titlePrefix: "बोर्ड खत्म",
    titleHighlight1: "हो गए।",
    titleMid: "अब आगे",
    titleHighlight2: "क्या?",
    subtitle:
      "हर कोर्स, करियर और प्रवेश परीक्षा के लिए ईमानदार मार्गदर्शन, उन लोगों से जिन्हें आपके चुनाव पर कोई कमीशन नहीं मिलता।",
    explore: "अपना रास्ता खोजें",
    browse: "करियर खोजें",
    alt: "अलग-अलग करियर विकल्पों पर विचार करते छात्र का चित्रण",
    stamp: "WHATNOW • ईमानदार गाइड • ",
    leftTag: "12वीं के बाद",
    rightTag: "हमेशा मुफ़्त",
  },
};

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language];
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  return (
    <main className="flex-1 bg-white dark:bg-[#0E0C1D] overflow-hidden">
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-10 pb-12 lg:pt-16 lg:pb-16">
        {/* Left Floating Playful Visual + Doodle Arrow */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="hidden md:flex flex-col items-center absolute left-4 lg:left-10 top-12 z-10 pointer-events-none select-none"
        >
          <div className="relative w-24 h-24 lg:w-28 lg:h-28 rounded-[42%_58%_54%_46%/48%_44%_56%_52%] bg-[#DFD5FF] dark:bg-[#6C4CEB]/40 p-2 shadow-sm overflow-hidden flex items-center justify-center">
            <Image
              src="/thinking.jpg"
              alt={t.alt}
              fill
              priority
              sizes="120px"
              className="object-cover object-top scale-110 dark:hidden"
            />
            <Image
              src="/thinking.jpg"
              alt={t.alt}
              fill
              sizes="120px"
              className="object-cover object-top scale-110 hidden dark:block"
            />
          </div>
          <span className="-mt-2 px-3 py-0.5 rounded-full bg-[#FCD34D] text-[#18181B] text-[10px] font-extrabold tracking-wide shadow-xs -rotate-3">
            {t.leftTag}
          </span>
          <DoodleArrow className="w-12 h-12 mt-2 ml-8 text-[#18181B]/75 dark:text-slate-300/75" />
        </motion.div>

        {/* Bottom-left Concentric Rings Accent */}
        <div className="hidden md:block absolute left-10 lg:left-24 bottom-10 opacity-25 pointer-events-none">
          <ConcentricRings className="w-24 h-24 text-[#6C4CEB] dark:text-[#DFD5FF]" />
        </div>

        {/* Top-right Circular Rotating Stamp Badge */}
        <div className="hidden md:block absolute right-6 lg:right-14 top-8 z-10">
          <CircularStampBadge label={t.stamp} className="w-24 h-24 lg:w-28 lg:h-28" />
        </div>

        {/* Bottom-right Floating Organic Badge */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden md:flex flex-col items-center absolute right-6 lg:right-16 bottom-10 z-10 pointer-events-none select-none"
        >
          <div className="relative w-24 h-24 lg:w-28 lg:h-28 rounded-[54%_46%_42%_58%/50%_58%_42%_50%] bg-[#FCD34D] flex items-center justify-center shadow-sm">
            <ScallopedBadge className="w-16 h-16" fill="#FFFFFF">
              <span className="font-heading font-black text-base text-[#6C4CEB]">12+</span>
            </ScallopedBadge>
          </div>
          <span className="-mt-2 px-3 py-0.5 rounded-full bg-[#6C4CEB] text-white text-[10px] font-extrabold tracking-wide shadow-xs rotate-3">
            {t.rightTag}
          </span>
        </motion.div>

        {/* Centered Editorial Hero Copy */}
        <div className="max-w-3xl mx-auto text-center relative z-20 py-4 lg:py-8">
          <h1 className="font-heading text-[2.75rem] sm:text-6xl lg:text-[4.65rem] font-extrabold text-[#18181B] dark:text-white leading-[1.06] tracking-[-0.03em] mb-7">
            {t.titlePrefix}{" "}
            <span className="relative inline-block px-1">
              <span className="font-script text-[#6C4CEB] dark:text-[#DFD5FF] text-[1.04em] font-normal">
                {t.titleHighlight1}
              </span>
              <SquiggleUnderline
                color="#DFD5FF"
                className="w-full h-3.5 absolute -bottom-1.5 left-0"
              />
            </span>
            <br />
            {t.titleMid}{" "}
            <span className="relative inline-block px-1">
              <span className="font-script text-[#F59E0B] dark:text-[#FCD34D] text-[1.04em] font-normal">
                {t.titleHighlight2}
              </span>
              <SquiggleUnderline
                color="#FCD34D"
                className="w-full h-3.5 absolute -bottom-1.5 left-0"
              />
            </span>
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10 font-medium">
            {t.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" onClick={() => setIsWizardOpen(true)}>
              {t.explore}
            </Button>

            <Link href="/careers">
              <Button variant="outline">{t.browse}</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Marquee Section */}
      <div className="w-full mb-10 lg:mb-14">
        <Marquee />
      </div>

      {/* Career Pathfinder Wizard Modal */}
      <CareerWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />
    </main>
  );
}
