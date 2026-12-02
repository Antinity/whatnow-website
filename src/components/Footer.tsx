"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ScallopedBadge, DotGridPattern } from "./ui/PlayfulDecor";

const translations = {
  en: {
    languageLabel: "Language",
    socialLabel: "Social",
    tagline: "Honest career & exam guides for Indian students — built like a senior, never a brand.",
    explore: "Explore",
    careers: "Careers",
    exams: "Exams",
    editorialReads: "Editorial Reads",
    featuredGuides: "Featured Guides",
    realVoices: "Real Voices",
    company: "Company",
    aboutUs: "About Us",
    contact: "Contact",
    credits: "Credits",
    resources: "Resources",
    communityDiscord: "Community Discord",
    contentPolicy: "Content Policy",
    faq: "FAQ",
    legal: "Legal",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    cookiePolicy: "Cookie Policy",
    editorialGuidelines: "Editorial Guidelines",
  },
  hi: {
    languageLabel: "भाषा",
    socialLabel: "सोशल",
    tagline: "भारतीय छात्रों के लिए ईमानदार करियर और परीक्षा गाइड — एक सीनियर की तरह।",
    explore: "खोजें",
    careers: "करियर",
    exams: "परीक्षाएं",
    editorialReads: "संपादकीय लेख",
    featuredGuides: "चुनिंदा मार्गदर्शिकाएँ",
    realVoices: "असली आवाज़ें",
    company: "कंपनी",
    aboutUs: "हमारे बारे में",
    contact: "संपर्क करें",
    credits: "श्रेय",
    resources: "संसाधन",
    communityDiscord: "कम्युनिटी डिस्कॉर्ड",
    contentPolicy: "सामग्री नीति",
    faq: "अक्सर पूछे जाने वाले प्रश्न",
    legal: "कानूनी",
    privacyPolicy: "गोपनीयता नीति",
    termsOfService: "सेवा की शर्तें",
    cookiePolicy: "कुकी नीति",
    editorialGuidelines: "संपादकीय दिशानिर्देश",
  },
};

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer className="relative bg-[#6C4CEB] dark:bg-[#171236] text-white pt-20 lg:pt-28 overflow-hidden mt-auto">
      {/* Decorative WonderKids playful shapes */}
      <div className="absolute top-12 left-8 opacity-90 pointer-events-none hidden md:block">
        <ScallopedBadge className="w-14 h-14" fill="#FCD34D" />
      </div>
      <div className="absolute top-14 right-12 opacity-25 pointer-events-none hidden md:block">
        <DotGridPattern className="w-24 h-24 text-white" />
      </div>

      <div className="w-full mx-auto px-6 md:px-8 lg:px-12 max-w-7xl relative z-10">
        {/* Main Content Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-14 lg:gap-24 mb-16 lg:mb-24">
          {/* Left Side: Logo & Socials */}
          <div className="flex flex-col gap-6 w-full lg:w-1/4">
            <Link href="/" className="hover:opacity-90 transition-opacity inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="WhatNow Logo"
                width={56}
                height={56}
                className="h-14 w-auto brightness-0 invert"
              />
              <span className="font-heading font-black text-3xl tracking-tight">
                What<span className="font-script text-[#FCD34D] text-4xl font-bold">Now</span>
              </span>
            </Link>

            <p className="text-white/80 text-sm leading-relaxed font-medium">
              {t.tagline}
            </p>

            {/* Socials */}
            <div>
              <p className="text-[#FCD34D] text-xs font-extrabold uppercase tracking-wider mb-3">
                {t.socialLabel}
              </p>
              <div className="flex items-center gap-3">
                <Link
                  href="/discord"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#FCD34D] hover:text-[#18181B] flex items-center justify-center transition-colors"
                  aria-label="Discord"
                >
                  <Icon icon="ri:discord-fill" className="w-5 h-5" />
                </Link>
                <Link
                  href="https://instagram.com/whatnow.in"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#FCD34D] hover:text-[#18181B] flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Icon icon="ri:instagram-line" className="w-5 h-5" />
                </Link>
                <Link
                  href="https://www.youtube.com/@indiawhatnow"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#FCD34D] hover:text-[#18181B] flex items-center justify-center transition-colors"
                  aria-label="YouTube"
                >
                  <Icon icon="ri:youtube-fill" className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side: Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 lg:gap-x-10 gap-y-10 w-full lg:w-3/4">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FCD34D] mb-5">{t.explore}</h3>
              <ul className="space-y-3 text-sm font-semibold">
                <li><Link href="/careers" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.careers}</Link></li>
                <li><Link href="/exams" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.exams}</Link></li>
                <li><Link href="/reads" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.editorialReads}</Link></li>
                <li><Link href="/voices" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.realVoices}</Link></li>
                <li><Link href="/#featured-guides" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.featuredGuides}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FCD34D] mb-5">{t.company}</h3>
              <ul className="space-y-3 text-sm font-semibold">
                <li><Link href="/about" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.aboutUs}</Link></li>
                <li><Link href="/contact" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.contact}</Link></li>
                <li><Link href="/credits" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.credits}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FCD34D] mb-5">{t.resources}</h3>
              <ul className="space-y-3 text-sm font-semibold">
                <li><Link href="/discord" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.communityDiscord}</Link></li>
                <li><Link href="/content-policy" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.contentPolicy}</Link></li>
                <li><Link href="/faq" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.faq}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FCD34D] mb-5">{t.legal}</h3>
              <ul className="space-y-3 text-sm font-semibold">
                <li><Link href="/privacy" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.privacyPolicy}</Link></li>
                <li><Link href="/terms" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.termsOfService}</Link></li>
                <li><Link href="/cookies" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.cookiePolicy}</Link></li>
                <li><Link href="/editorial-guidelines" className="text-white/90 hover:text-[#FCD34D] transition-colors">{t.editorialGuidelines}</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Giant WhatNow Text */}
      <div className="w-full flex justify-center items-end overflow-hidden select-none">
        <h2 className="text-[22vw] font-black text-white/95 leading-[0.72] tracking-tighter whitespace-nowrap translate-y-2 lg:translate-y-4">
          WhatNow
        </h2>
      </div>
    </footer>
  );
}
