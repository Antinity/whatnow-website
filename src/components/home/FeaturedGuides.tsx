"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import {
  OvalHighlightLoop,
  PillArrowCircle,
  ScallopedBadge,
  WaveBlobPattern,
  ConcentricRings,
  DotGridPattern,
} from "../ui/PlayfulDecor";

const localTranslations = {
  en: {
    headingPre: "The career blueprints provided are ",
    headingScript: "honest",
    headingPost: " for students",
    subDesc:
      "Start here. Three guides we wish we had — built around real cutoffs, college realities, and honest career trade-offs.",
    viewAll: "View All Guides",
    readGuide: "Read Guide",
    comingSoon: "Coming Soon",
    inDev: "Under curation...",
    guides: [
      {
        category: "Design",
        title: "Design, UCEED & NID",
        description:
          "How to break into IIT and NID design programs, what a design degree actually involves, and who it's genuinely right for.",
        href: "/exams/uceed",
        status: "ready" as const,
        pillColor: "bg-[#DFD5FF] text-[#18181B]",
        icon: "solar:palette-bold-duotone",
        badgeTone: "bg-[#DFD5FF] text-[#6C4CEB]",
      },
      {
        category: "Maritime",
        title: "Merchant Navy & IMU-CET",
        description:
          "The complete, unfiltered guide to becoming a Deck Officer or Marine Engineer. Sponsorships, medicals, tax-free pay, and life at sea.",
        href: "/careers/merchant-navy",
        status: "ready" as const,
        pillColor: "bg-[#6C4CEB] text-white",
        icon: "solar:anchor-bold-duotone",
        badgeTone: "bg-[#6C4CEB]/10 text-[#6C4CEB] dark:bg-[#6C4CEB]/30 dark:text-[#DFD5FF]",
      },
      {
        category: "Law",
        title: "Corporate Law & CLAT",
        description:
          "Five-year integrated LLB, National Law Universities, and what legal practice in India really pays and demands.",
        href: "/exams/clat",
        status: "ready" as const,
        pillColor: "bg-[#FCD34D] text-[#18181B]",
        icon: "solar:scale-bold-duotone",
        badgeTone: "bg-[#FCD34D]/60 text-[#18181B]",
      },
    ],
    upcoming: [
      {
        category: "Defence",
        title: "Armed Forces & NDA",
        description:
          "The full route from Class 12 to an officer's commission via NDA Khadakwasla, TES, and CDS. Physicals, SSB, and regimented life.",
      },
    ],
  },
  hi: {
    headingPre: "यहाँ दी गई करियर गाइड छात्रों के लिए ",
    headingScript: "ईमानदार",
    headingPost: " हैं",
    subDesc:
      "यहाँ से शुरू करें। तीन मार्गदर्शिकाएँ जो हम चाहते हैं कि हमारे पास होतीं — वास्तविक कटऑफ, कॉलेज और करियर की सच्चाई पर आधारित।",
    viewAll: "सभी गाइड देखें",
    readGuide: "गाइड पढ़ें",
    comingSoon: "जल्द आ रहा है",
    inDev: "तैयारी जारी है...",
    guides: [
      {
        category: "डिज़ाइन",
        title: "डिज़ाइन, UCEED और NID",
        description:
          "IIT और NID डिज़ाइन कार्यक्रमों में कैसे प्रवेश करें, डिज़ाइन की डिग्री में वास्तव में क्या होता है, और यह किसके लिए सही है।",
        href: "/exams/uceed",
        status: "ready" as const,
        pillColor: "bg-[#DFD5FF] text-[#18181B]",
        icon: "solar:palette-bold-duotone",
        badgeTone: "bg-[#DFD5FF] text-[#6C4CEB]",
      },
      {
        category: "मर्चेंट नेवी",
        title: "मर्चेंट नेवी और IMU-CET",
        description:
          "डेक ऑफिसर या मरीन इंजीनियर बनने की पूरी, बिना फ़िल्टर गाइड। स्पॉन्सरशिप, मेडिकल, टैक्स-फ्री वेतन और समुद्र का जीवन।",
        href: "/careers/merchant-navy",
        status: "ready" as const,
        pillColor: "bg-[#6C4CEB] text-white",
        icon: "solar:anchor-bold-duotone",
        badgeTone: "bg-[#6C4CEB]/10 text-[#6C4CEB] dark:bg-[#6C4CEB]/30 dark:text-[#DFD5FF]",
      },
      {
        category: "कानून",
        title: "कॉर्पोरेट लॉ और CLAT",
        description:
          "पाँच वर्षीय एकीकृत LLB, नेशनल लॉ यूनिवर्सिटी, और भारत में वकालत का वास्तविक वेतन और चुनौतियाँ।",
        href: "/exams/clat",
        status: "ready" as const,
        pillColor: "bg-[#FCD34D] text-[#18181B]",
        icon: "solar:scale-bold-duotone",
        badgeTone: "bg-[#FCD34D]/60 text-[#18181B]",
      },
    ],
    upcoming: [
      {
        category: "रक्षा",
        title: "सशस्त्र बल और NDA",
        description:
          "NDA खडकवासला, TES और CDS के माध्यम से 12वीं कक्षा से अधिकारी कमीशन तक का पूरा रास्ता।",
      },
    ],
  },
};

export default function FeaturedGuides() {
  const { language } = useLanguage();
  const t = localTranslations[language];

  return (
    <section
      id="featured-guides"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8FF] dark:bg-[#131026] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Split Showcase — mirroring "The learning materials provided are enjoyable for children" */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold text-[#18181B] dark:text-white tracking-tight leading-[1.18] mb-5">
              {t.headingPre}
              <span className="relative inline-block px-3 py-0.5 mx-0.5">
                <span className="font-script text-[#6C4CEB] dark:text-[#DFD5FF] text-[1.15em] font-bold relative z-10">
                  {t.headingScript}
                </span>
                <OvalHighlightLoop
                  color="#FCD34D"
                  className="absolute -inset-x-2 -inset-y-1 w-[calc(100%+16px)] h-[calc(100%+8px)]"
                />
              </span>{" "}
              {t.headingPost}
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-lg font-medium">
              {t.subDesc}
            </p>

            <Link
              href="/exams"
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full border-2 border-[#18181B] dark:border-slate-400 bg-white dark:bg-[#17142B] text-sm font-extrabold text-[#18181B] dark:text-white shadow-[0_4px_0_#18181B] dark:shadow-[0_4px_0_#6C4CEB] hover:-translate-y-0.5 hover:bg-[#DFD5FF] dark:hover:bg-[#6C4CEB]/30 hover:shadow-[0_6px_0_#18181B] active:translate-y-0.5 active:shadow-[0_1px_0_#18181B] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <span>{t.viewAll}</span>
              <PillArrowCircle variant="on-light" />
            </Link>
          </div>

          {/* Right Stacked Colorful Pill Showcase with smooth shifting hover physics */}
          <div className="lg:col-span-6 flex flex-col gap-4 relative group/stack">
            {t.guides.map((guide, idx) => (
              <motion.div
                key={guide.href}
                whileHover={{
                  x: idx === 1 ? -14 : 14,
                  y: -2,
                  scale: 1.015,
                }}
                whileTap={{ scale: 0.99 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  mass: 0.85,
                }}
                className={`${
                  idx === 1 ? "lg:ml-10" : idx === 2 ? "lg:mr-8" : ""
                } transition-opacity duration-300 group-hover/stack:opacity-80 hover:!opacity-100`}
              >
                <Link
                  href={guide.href}
                  className={`group relative flex items-center justify-between gap-4 rounded-full px-6 py-4 sm:px-8 sm:py-5 shadow-sm hover:shadow-xl hover:shadow-[#6C4CEB]/15 transition-shadow duration-300 overflow-hidden ${guide.pillColor}`}
                >
                  {/* Parallax Geometric Background Motif per Pill */}
                  {idx === 0 && (
                    <div className="absolute right-14 opacity-45 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 group-hover:-translate-y-1 group-hover:rotate-6">
                      <WaveBlobPattern color="#6C4CEB" className="w-28 h-16" />
                    </div>
                  )}
                  {idx === 1 && (
                    <div className="absolute right-10 -top-4 opacity-20 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-2 group-hover:scale-110 group-hover:rotate-12">
                      <ConcentricRings className="w-28 h-28 text-white" />
                    </div>
                  )}
                  {idx === 2 && (
                    <div className="absolute right-14 opacity-55 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:rotate-6">
                      <DotGridPattern className="w-20 h-20 text-white" />
                    </div>
                  )}

                  <div className="flex items-center gap-4 relative z-10">
                    <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-12 group-hover:scale-110">
                      <ScallopedBadge className="w-12 h-12" fill="#FFF8EB">
                        <Icon icon={guide.icon} className="w-5.5 h-5.5 text-[#6C4CEB]" />
                      </ScallopedBadge>
                    </div>
                    <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                      <span className="text-[10px] font-black uppercase tracking-wider opacity-75 block">
                        {guide.category}
                      </span>
                      <span className="text-base sm:text-lg font-extrabold leading-tight">
                        {guide.title}
                      </span>
                    </div>
                  </div>

                  {/* Kinetic Dual-Arrow Circle */}
                  <span
                    className={`relative overflow-hidden z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      idx === 1
                        ? "bg-white text-[#6C4CEB] group-hover:bg-[#FCD34D] group-hover:text-[#18181B]"
                        : "bg-[#18181B] text-white group-hover:bg-[#6C4CEB] group-hover:text-white"
                    }`}
                    aria-hidden="true"
                  >
                    <Icon
                      icon="ph:arrow-up-right-bold"
                      className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
                    />
                    <Icon
                      icon="ph:arrow-up-right-bold"
                      className="w-4 h-4 absolute -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                    />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3 Detailed Guide Cards + Upcoming Pill */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {t.guides.map((guide) => (
            <motion.div
              key={guide.href}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="h-full"
            >
              <Link
                href={guide.href}
                className="group flex flex-col h-full rounded-[2rem] bg-white dark:bg-[#17142B] border border-slate-200/80 dark:border-slate-800 hover:border-[#6C4CEB]/60 p-7 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-[#6C4CEB]/10 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full ${guide.badgeTone}`}>
                    {guide.category}
                  </span>
                  <ScallopedBadge className="w-11 h-11" fill="#FFF8EB">
                    <Icon icon={guide.icon} className="w-5 h-5 text-[#6C4CEB]" />
                  </ScallopedBadge>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#18181B] dark:text-white mb-3 group-hover:text-[#6C4CEB] dark:group-hover:text-[#DFD5FF] transition-colors">
                  {guide.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed mb-7 flex-grow font-medium">
                  {guide.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#18181B] dark:text-slate-200 group-hover:text-[#6C4CEB] dark:group-hover:text-[#DFD5FF] transition-colors">
                    {t.readGuide}
                  </span>
                  <PillArrowCircle variant="on-light" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Upcoming Pipeline Strip */}
        {t.upcoming.map((item) => (
          <div
            key={item.title}
            className="mt-7 rounded-[2rem] border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-[#17142B]/60 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <span className="px-3.5 py-1 rounded-full bg-[#FCD34D] text-[#18181B] text-[10px] font-black uppercase tracking-wider shrink-0">
                {t.comingSoon}
              </span>
              <div>
                <h4 className="font-extrabold text-[#18181B] dark:text-white text-base">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {item.description}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-slate-400 shrink-0">{t.inDev}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
