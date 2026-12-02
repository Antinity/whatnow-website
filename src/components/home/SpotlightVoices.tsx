"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/context/LanguageContext";
import { ScallopedBadge, DotGridPattern } from "../ui/PlayfulDecor";

const translations = {
  en: {
    headingPre: "We help students ",
    headingScript: "discover honest answers",
    headingPost: " from people actually doing the work.",
    items: [
      {
        name: "Abhay Singh",
        role: "Deck Cadet · Merchant Navy",
        href: "/careers/merchant-navy/voices/abhay-singh",
        blobBg: "bg-[#DFD5FF]",
        icon: "solar:anchor-bold-duotone",
        iconColor: "text-[#6C4CEB]",
      },
      {
        name: "Product & UX Design",
        role: "UCEED / IIT & NID Track",
        href: "/careers/design",
        blobBg: "bg-[#FCD34D]",
        icon: "solar:palette-bold-duotone",
        iconColor: "text-[#18181B]",
      },
      {
        name: "Corporate Law",
        role: "CLAT & National Law Univ.",
        href: "/careers/law",
        blobBg: "bg-[#BAE6FD]",
        icon: "solar:scale-bold-duotone",
        iconColor: "text-[#0369A1]",
      },
      {
        name: "Urban Planning",
        role: "JEE Paper 3 & SPA Delhi",
        href: "/careers/urban-planning",
        blobBg: "bg-[#FBCFE8]",
        icon: "solar:buildings-2-bold-duotone",
        iconColor: "text-[#BE185D]",
      },
    ],
  },
  hi: {
    headingPre: "हम छात्रों की मदद करते हैं ",
    headingScript: "सच्चे जवाब खोजने में",
    headingPost: " — सीधे उन लोगों से जो काम कर रहे हैं।",
    items: [
      {
        name: "अभय सिंह",
        role: "डेक कैडेट · मर्चेंट नेवी",
        href: "/careers/merchant-navy/voices/abhay-singh",
        blobBg: "bg-[#DFD5FF]",
        icon: "solar:anchor-bold-duotone",
        iconColor: "text-[#6C4CEB]",
      },
      {
        name: "प्रोडक्ट और यूएक्स डिज़ाइन",
        role: "UCEED / IIT और NID मार्ग",
        href: "/careers/design",
        blobBg: "bg-[#FCD34D]",
        icon: "solar:palette-bold-duotone",
        iconColor: "text-[#18181B]",
      },
      {
        name: "कॉर्पोरेट लॉ",
        role: "CLAT और राष्ट्रीय लॉ विवि",
        href: "/careers/law",
        blobBg: "bg-[#BAE6FD]",
        icon: "solar:scale-bold-duotone",
        iconColor: "text-[#0369A1]",
      },
      {
        name: "अर्बन प्लानिंग",
        role: "JEE पेपर 3 और SPA दिल्ली",
        href: "/careers/urban-planning",
        blobBg: "bg-[#FBCFE8]",
        icon: "solar:buildings-2-bold-duotone",
        iconColor: "text-[#BE185D]",
      },
    ],
  },
};

export default function SpotlightVoices() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="relative bg-[#6C4CEB] dark:bg-[#241B57] text-white py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative WonderKids motifs */}
      <div className="absolute top-12 left-8 lg:left-20 pointer-events-none opacity-95 hidden sm:block">
        <ScallopedBadge className="w-16 h-16" fill="#FCD34D" />
      </div>
      <div className="absolute bottom-12 right-10 lg:right-20 pointer-events-none opacity-25 hidden sm:block">
        <DotGridPattern className="w-28 h-28 text-white" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-center leading-[1.2] tracking-tight max-w-3xl mx-auto mb-16">
          {t.headingPre}
          <span className="font-script text-[#FCD34D] text-[1.18em] font-bold">
            {t.headingScript}
          </span>
          {t.headingPost}
        </h2>

        {/* 4 Circular / Organic Blob Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10">
          {t.items.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center text-center"
            >
              <div
                className={`relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2 ${
                  idx % 2 === 0
                    ? "rounded-[48%_52%_44%_56%/54%_46%_54%_46%]"
                    : "rounded-[54%_46%_56%_44%/46%_54%_46%_54%]"
                } ${item.blobBg} shadow-lg shadow-black/10`}
              >
                <Icon icon={item.icon} className={`w-14 h-14 sm:w-16 sm:h-16 ${item.iconColor}`} />
                <span className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-white text-[#6C4CEB] flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Icon icon="ph:arrow-up-right-bold" className="w-4 h-4" />
                </span>
              </div>
              <h3 className="font-extrabold text-base sm:text-lg text-white group-hover:text-[#FCD34D] transition-colors">
                {item.name}
              </h3>
              <p className="text-xs sm:text-sm text-white/75 font-medium mt-1">
                {item.role}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
