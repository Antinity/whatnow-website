"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";
import { PillArrowCircle, ScallopedBadge } from "./ui/PlayfulDecor";

function DropdownArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#6C4CEB] dark:text-[#FCD34D] transition-[opacity,transform] duration-150 shrink-0"
    >
      <path
        d="M7 17L17 7M17 7H8M17 7V16"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const translations = {
  en: {
    home: "Home",
    careers: "Careers",
    exams: "Exams",
    reads: "Reads",
    about: "About",
    contactUs: "Contact Us",
    allCareers: "All Careers",
    allExams: "All Exams",
    allReads: "All Reads",
    comingSoonLabel: "Coming Soon",
    searchTitle: "Search (Ctrl+K)",
    searchMobile: "Search",
    activeGuidesHeader: "Active Guides",
    jeePaper3: "JEE Paper 3 (B.Planning)",

    uxDesign: "Product & UX Design",
    fashionDesign: "Fashion Design",
    corpLaw: "Corporate & Litigation Law",
    merchantNavy: "Merchant Navy Deck Officer",
    urbanPlanning: "Urban Planning & Development",
    armedForces: "Armed Forces Officer",
    prodMgmt: "Product Management",

    uceed: "UCEED (IIT Design)",
    nid: "NID DAT",
    nift: "NIFT Entrance",
    clat: "CLAT",
    nda: "NDA Exam",
    imucet: "IMU CET",
    jee: "JEE Main & Advanced",
    neet: "NEET UG",

    iitDrop: "IIT brand vs drop year?",
    parentConvince: "Talk design with parents?",
    metroMove: "Relocating to metro cities?",
    realVoices: "Real Voices (Interviews)",
  },
  hi: {
    home: "होम",
    careers: "करियर",
    exams: "परीक्षाएं",
    reads: "लेख",
    about: "हमारे बारे में",
    contactUs: "संपर्क करें",
    allCareers: "सभी करियर",
    allExams: "सभी परीक्षाएं",
    allReads: "सभी लेख",
    comingSoonLabel: "जल्द आ रहे हैं",
    searchTitle: "खोजें (Ctrl+K)",
    searchMobile: "खोजें",
    activeGuidesHeader: "सक्रिय मार्गदर्शिकाएँ",
    jeePaper3: "JEE पेपर 3 (B.Planning)",

    uxDesign: "प्रोडक्ट और यूएक्स डिज़ाइन",
    fashionDesign: "फैशन डिज़ाइन",
    corpLaw: "कॉर्पोरेट और लिटिगेशन लॉ",
    merchantNavy: "मर्चेंट नेवी डेक ऑफिसर",
    urbanPlanning: "शहरी नियोजन और विकास",
    armedForces: "सशस्त्र बल अधिकारी",
    prodMgmt: "उत्पाद प्रबंधन",

    uceed: "UCEED (IIT डिज़ाइन)",
    nid: "NID DAT",
    nift: "NIFT एंट्रेंस",
    clat: "CLAT",
    nda: "NDA परीक्षा",
    imucet: "IMU CET",
    jee: "JEE मेन और एडवांस्ड",
    neet: "NEET UG",

    iitDrop: "IIT ब्रांड बनाम ड्रॉप ईयर?",
    parentConvince: "माता-पिता से डिज़ाइन पर बात?",
    metroMove: "मेट्रो शहरों में जाना?",
    realVoices: "असली आवाज़ें (साक्षात्कार)",
  },
};

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const t = translations[language];
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = useCallback((name: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdown(name);
  }, []);

  const scheduleCloseDropdown = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
      closeTimerRef.current = null;
    }, 90);
  }, []);

  const closeDropdownNow = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdown(null);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!activeDropdown) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDropdownNow();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeDropdown, closeDropdownNow]);

  const [mobileAccordions, setMobileAccordions] = useState({
    careers: false,
    exams: false,
    reads: false,
  });

  const toggleMobileAccordion = (key: "careers" | "exams" | "reads") => {
    setMobileAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const careersItems = [
    { href: "/careers/design", label: t.uxDesign, status: "ready" },
    { href: "/careers/fashion-design", label: t.fashionDesign, status: "ready" },
    { href: "/careers/law", label: t.corpLaw, status: "ready" },
    { href: "/careers/merchant-navy", label: t.merchantNavy, status: "ready" },
    { href: "/careers/urban-planning", label: t.urbanPlanning, status: "ready" },
    { label: t.armedForces, status: "coming-soon" },
    { label: t.prodMgmt, status: "coming-soon" },
  ];

  const examsItems = [
    { href: "/exams/uceed", label: t.uceed, status: "ready" },
    { label: t.nid, status: "coming-soon" },
    { href: "/exams/nift", label: t.nift, status: "ready" },
    { href: "/exams/clat", label: t.clat, status: "ready" },
    { label: t.nda, status: "coming-soon" },
    { href: "/exams/imu-cet", label: t.imucet, status: "ready" },
    { href: "/exams/jee-paper3", label: t.jeePaper3, status: "ready" },
    { label: t.jee, status: "coming-soon" },
    { label: t.neet, status: "coming-soon" },
  ];

  const readsItems = [
    { href: "/reads/iit-drop-year", label: t.iitDrop, status: "ready" },
    { href: "/reads/talk-creative-fields", label: t.parentConvince, status: "ready" },
    { href: "/reads/transitioning-cities", label: t.metroMove, status: "ready" },
    { href: "/voices", label: t.realVoices, status: "ready" },
  ];

  const navPillClass = (isActive: boolean) =>
    `px-4 py-1.5 rounded-full text-sm font-bold transition-all duration-200 flex items-center gap-1 cursor-pointer ${
      isActive
        ? "border-2 border-[#18181B] dark:border-[#DFD5FF] text-[#18181B] dark:text-white bg-[#FAF8FF] dark:bg-[#17142B] shadow-[0_2px_0_#18181B] dark:shadow-[0_2px_0_#6C4CEB]"
        : "border-2 border-transparent text-slate-600 dark:text-slate-300 hover:text-[#18181B] dark:hover:text-white hover:bg-[#DFD5FF]/45 dark:hover:bg-white/10"
    }`;

  const dropdownPanelClass = (isPanelOpen: boolean) =>
    `origin-top transform-gpu will-change-[transform,opacity] transition-[opacity,transform,visibility] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
      isPanelOpen
        ? "opacity-100 translate-y-0 scale-100 visible pointer-events-auto"
        : "opacity-0 translate-y-2 scale-[0.97] invisible pointer-events-none"
    }`;

  return (
    <>
      {/* Background Overlay Blur when any desktop navbar modal/dropdown is open */}
      <div
        aria-hidden="true"
        onClick={closeDropdownNow}
        className={`hidden lg:block fixed inset-x-0 top-20 bottom-0 z-[45] bg-[#18181B]/25 dark:bg-[#0E0C1D]/55 backdrop-blur-md will-change-[opacity] transition-[opacity,visibility] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          activeDropdown
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      <nav className="w-full bg-white/95 dark:bg-[#0E0C1D]/90 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-slate-200/70 dark:border-slate-800/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex justify-between items-center h-20 gap-3">
            {/* Unique Scalloped Editorial Brand Logo */}
            <Link href="/" onClick={closeDropdownNow} className="flex gap-2.5 items-center shrink-0 group">
              <div className="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-12 group-hover:scale-105">
                <ScallopedBadge className="w-11 h-11" fill="#FCD34D">
                  <div className="relative h-6 w-6">
                    <Image
                      src="/logo.png"
                      alt="WhatNow Logo"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </ScallopedBadge>
              </div>
              <div className="flex items-baseline leading-none">
                <span className="font-heading font-extrabold text-[1.45rem] text-[#18181B] dark:text-white tracking-[-0.03em]">
                  What
                </span>
                <span className="font-script text-[1.65rem] text-[#6C4CEB] dark:text-[#DFD5FF] tracking-tight ml-0.5">
                  Now
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] ml-1 mb-0.5 inline-block transition-transform duration-300 group-hover:scale-150" />
              </div>
            </Link>

            {/* Desktop Centered Pill Navigation */}
            <div className="hidden lg:flex items-center gap-1.5 shrink-0">
              <Link href="/" onClick={closeDropdownNow} className={navPillClass(pathname === "/")}>
                {t.home}
              </Link>

              {/* Careers Dropdown */}
              <div
                className="relative py-3"
                onMouseEnter={() => openDropdown("careers")}
                onMouseLeave={scheduleCloseDropdown}
              >
                <button
                  type="button"
                  onClick={() =>
                    activeDropdown === "careers" ? closeDropdownNow() : openDropdown("careers")
                  }
                  aria-expanded={activeDropdown === "careers"}
                  className={navPillClass(pathname.startsWith("/careers"))}
                >
                  <span>{t.careers}</span>
                  <Icon
                    icon="solar:alt-arrow-down-linear"
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "careers" ? "rotate-180 text-[#6C4CEB]" : ""}`}
                  />
                </button>

                <div
                  aria-hidden={activeDropdown !== "careers"}
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-1.5 w-[540px] z-50 ${
                    activeDropdown === "careers" ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  <div
                    className={`w-full bg-white dark:bg-[#17142B] border-2 border-[#18181B] dark:border-[#DFD5FF]/60 rounded-[2rem] shadow-[0_8px_0_#18181B] dark:shadow-[0_8px_0_#6C4CEB] overflow-hidden flex ${dropdownPanelClass(
                      activeDropdown === "careers"
                    )}`}
                  >
                    <div className="w-7/12 p-6 flex flex-col justify-between">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase bg-[#DFD5FF] text-[#18181B] tracking-[0.1em] px-3 py-1 rounded-full mb-4">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6C4CEB]" />
                          {t.activeGuidesHeader}
                        </span>
                        <div className="space-y-1">
                          {careersItems
                            .filter((i) => i.status === "ready")
                            .map((item) => (
                              <Link
                                key={item.href}
                                href={item.href || "#"}
                                onClick={closeDropdownNow}
                                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-full text-slate-700 dark:text-slate-200 hover:text-[#18181B] dark:hover:text-white hover:bg-[#DFD5FF]/55 dark:hover:bg-[#6C4CEB]/30 hover:translate-x-1 transition-[background-color,color,transform] duration-150 group"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="h-2 w-2 rounded-full bg-[#6C4CEB] dark:bg-[#FCD34D] shrink-0" />
                                  <span className="font-bold text-[13px] leading-tight">{item.label}</span>
                                </div>
                                <DropdownArrowIcon />
                              </Link>
                            ))}
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-700">
                        <Link
                          href="/careers"
                          onClick={closeDropdownNow}
                          className="group inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full border-2 border-[#18181B] dark:border-slate-400 bg-[#FAF8FF] dark:bg-[#1E1A36] text-xs font-extrabold text-[#18181B] dark:text-white hover:bg-[#FCD34D] hover:text-[#18181B] transition-colors"
                        >
                          <span>{t.allCareers}</span>
                          <PillArrowCircle variant="on-light" />
                        </Link>
                      </div>
                    </div>

                    <div className="w-5/12 bg-[#FAF8FF] dark:bg-[#1E1A36] border-l-2 border-[#18181B]/10 dark:border-slate-700 p-6">
                      <span className="inline-block text-[10px] font-black uppercase bg-[#FCD34D] text-[#18181B] tracking-[0.1em] px-3 py-1 rounded-full mb-4">
                        {t.comingSoonLabel}
                      </span>
                      <div className="space-y-2.5">
                        {careersItems
                          .filter((i) => i.status === "coming-soon")
                          .map((item, index) => (
                            <div
                              key={index}
                              className="px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-2 bg-white dark:bg-[#17142B] border border-[#18181B]/15 dark:border-slate-700"
                            >
                              <span className="text-[12px] font-bold text-slate-600 dark:text-slate-300 leading-tight">
                                {item.label}
                              </span>
                              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-[#FCD34D] text-[#18181B] shrink-0">
                                {language === "hi" ? "जल्द" : "Soon"}
                              </span>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exams Dropdown */}
              <div
                className="relative py-3"
                onMouseEnter={() => openDropdown("exams")}
                onMouseLeave={scheduleCloseDropdown}
              >
                <button
                  type="button"
                  onClick={() =>
                    activeDropdown === "exams" ? closeDropdownNow() : openDropdown("exams")
                  }
                  aria-expanded={activeDropdown === "exams"}
                  className={navPillClass(pathname.startsWith("/exams"))}
                >
                  <span>{t.exams}</span>
                  <Icon
                    icon="solar:alt-arrow-down-linear"
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "exams" ? "rotate-180 text-[#6C4CEB]" : ""}`}
                  />
                </button>

                <div
                  aria-hidden={activeDropdown !== "exams"}
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-1.5 w-[540px] z-50 ${
                    activeDropdown === "exams" ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  <div
                    className={`w-full bg-white dark:bg-[#17142B] border-2 border-[#18181B] dark:border-[#DFD5FF]/60 rounded-[2rem] shadow-[0_8px_0_#18181B] dark:shadow-[0_8px_0_#6C4CEB] overflow-hidden flex ${dropdownPanelClass(
                      activeDropdown === "exams"
                    )}`}
                  >
                    <div className="w-6/12 p-6 flex flex-col justify-between">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase bg-[#DFD5FF] text-[#18181B] tracking-[0.1em] px-3 py-1 rounded-full mb-4">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6C4CEB]" />
                          {t.activeGuidesHeader}
                        </span>
                        <div className="space-y-1">
                          {examsItems
                            .filter((i) => i.status === "ready")
                            .map((item) => (
                              <Link
                                key={item.href}
                                href={item.href || "#"}
                                onClick={closeDropdownNow}
                                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-full text-slate-700 dark:text-slate-200 hover:text-[#18181B] dark:hover:text-white hover:bg-[#DFD5FF]/55 dark:hover:bg-[#6C4CEB]/30 hover:translate-x-1 transition-[background-color,color,transform] duration-150 group"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="h-2 w-2 rounded-full bg-[#6C4CEB] dark:bg-[#FCD34D] shrink-0" />
                                  <span className="font-bold text-[13px] leading-tight">{item.label}</span>
                                </div>
                                <DropdownArrowIcon />
                              </Link>
                            ))}
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-700">
                        <Link
                          href="/exams"
                          onClick={closeDropdownNow}
                          className="group inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full border-2 border-[#18181B] dark:border-slate-400 bg-[#FAF8FF] dark:bg-[#1E1A36] text-xs font-extrabold text-[#18181B] dark:text-white hover:bg-[#FCD34D] hover:text-[#18181B] transition-colors"
                        >
                          <span>{t.allExams}</span>
                          <PillArrowCircle variant="on-light" />
                        </Link>
                      </div>
                    </div>

                    <div className="w-6/12 bg-[#FAF8FF] dark:bg-[#1E1A36] border-l-2 border-[#18181B]/10 dark:border-slate-700 p-6 max-h-[340px] overflow-y-auto">
                      <span className="inline-block text-[10px] font-black uppercase bg-[#FCD34D] text-[#18181B] tracking-[0.1em] px-3 py-1 rounded-full mb-4">
                        {t.comingSoonLabel}
                      </span>
                      <div className="space-y-2">
                        {examsItems
                          .filter((i) => i.status === "coming-soon")
                          .map((item, index) => (
                            <div
                              key={index}
                              className="px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-2 bg-white dark:bg-[#17142B] border border-[#18181B]/15 dark:border-slate-700"
                            >
                              <span className="text-[12px] font-bold text-slate-600 dark:text-slate-300 truncate">
                                {item.label}
                              </span>
                              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-[#FCD34D] text-[#18181B] shrink-0">
                                {language === "hi" ? "जल्द" : "Soon"}
                              </span>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reads Dropdown */}
              <div
                className="relative py-3"
                onMouseEnter={() => openDropdown("reads")}
                onMouseLeave={scheduleCloseDropdown}
              >
                <button
                  type="button"
                  onClick={() =>
                    activeDropdown === "reads" ? closeDropdownNow() : openDropdown("reads")
                  }
                  aria-expanded={activeDropdown === "reads"}
                  className={navPillClass(pathname.startsWith("/reads") || pathname.startsWith("/voices"))}
                >
                  <span>{t.reads}</span>
                  <Icon
                    icon="solar:alt-arrow-down-linear"
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "reads" ? "rotate-180 text-[#6C4CEB]" : ""}`}
                  />
                </button>

                <div
                  aria-hidden={activeDropdown !== "reads"}
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-1.5 w-[350px] z-50 ${
                    activeDropdown === "reads" ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  <div
                    className={`w-full bg-white dark:bg-[#17142B] border-2 border-[#18181B] dark:border-[#DFD5FF]/60 rounded-[2rem] shadow-[0_8px_0_#18181B] dark:shadow-[0_8px_0_#6C4CEB] p-6 flex flex-col ${dropdownPanelClass(
                      activeDropdown === "reads"
                    )}`}
                  >
                    <span className="inline-flex items-center gap-1.5 self-start text-[10px] font-black uppercase bg-[#DFD5FF] text-[#18181B] tracking-[0.1em] px-3 py-1 rounded-full mb-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6C4CEB]" />
                      {t.activeGuidesHeader}
                    </span>
                    <div className="space-y-1 mb-5">
                      {readsItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href || "#"}
                          onClick={closeDropdownNow}
                          className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-full text-slate-700 dark:text-slate-200 hover:text-[#18181B] dark:hover:text-white hover:bg-[#DFD5FF]/55 dark:hover:bg-[#6C4CEB]/30 hover:translate-x-1 transition-[background-color,color,transform] duration-150 group"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="h-2 w-2 rounded-full bg-[#6C4CEB] dark:bg-[#FCD34D] shrink-0" />
                            <span className="font-bold text-[13px] leading-tight">{item.label}</span>
                          </div>
                          <DropdownArrowIcon />
                        </Link>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 dark:border-slate-700">
                      <Link
                        href="/reads"
                        onClick={closeDropdownNow}
                        className="group inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full border-2 border-[#18181B] dark:border-slate-400 bg-[#FAF8FF] dark:bg-[#1E1A36] text-xs font-extrabold text-[#18181B] dark:text-white hover:bg-[#FCD34D] hover:text-[#18181B] transition-colors"
                      >
                        <span>{t.allReads}</span>
                        <PillArrowCircle variant="on-light" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/about" onClick={closeDropdownNow} className={navPillClass(pathname === "/about")}>
                {t.about}
              </Link>
            </div>

            {/* Desktop Actions (No Vibe Theme Selector) */}
            <div className="hidden lg:flex items-center shrink-0 gap-2">
              <button
                onClick={() => {
                  closeDropdownNow();
                  window.dispatchEvent(new CustomEvent("open-notice-board"));
                }}
                className="relative h-9 w-9 flex items-center justify-center rounded-full text-slate-600 dark:text-slate-300 hover:text-[#6C4CEB] hover:bg-[#DFD5FF]/40 dark:hover:bg-white/10 transition-colors cursor-pointer"
                title={language === "hi" ? "सूचना पट्ट (लाइव)" : "Notice Board (Live)"}
              >
                <Icon icon="solar:bell-bing-bold-duotone" className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]"></span>
                </span>
              </button>

              <button
                onClick={() => {
                  closeDropdownNow();
                  window.dispatchEvent(new CustomEvent("open-search"));
                }}
                className="h-9 flex items-center gap-1.5 px-3 rounded-full text-slate-600 dark:text-slate-300 hover:text-[#6C4CEB] hover:bg-[#DFD5FF]/40 dark:hover:bg-white/10 transition-colors cursor-pointer"
                title={t.searchTitle}
              >
                <span className="sr-only">{t.searchMobile}</span>
                <Icon icon="solar:magnifer-linear" className="w-4.5 h-4.5" />
                <kbd className="hidden xl:inline-block text-[10px] font-bold text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-full px-2 py-0.5 bg-slate-50 dark:bg-slate-800 font-sans">
                  ⌘K
                </kbd>
              </button>

              {/* Language Toggle */}
              <button
                onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                className="flex items-center h-9 rounded-full border-2 border-[#18181B]/15 dark:border-slate-700 overflow-hidden text-[11px] font-extrabold tracking-tight hover:border-[#18181B] dark:hover:border-[#DFD5FF] transition-all duration-200 cursor-pointer"
                title={language === "en" ? "Switch to Hindi" : "Switch to English"}
              >
                <span
                  className={`flex items-center h-full px-2.5 transition-all duration-200 ${
                    language === "en" ? "bg-[#6C4CEB] text-white" : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  EN
                </span>
                <span
                  className={`flex items-center h-full px-2.5 transition-all duration-200 ${
                    language === "hi" ? "bg-[#6C4CEB] text-white" : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  हि
                </span>
              </button>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                role="switch"
                aria-checked={theme === "dark"}
                aria-label="Toggle dark mode"
                title={
                  theme === "dark"
                    ? language === "hi"
                      ? "लाइट मोड"
                      : "Light mode"
                    : language === "hi"
                    ? "डार्क मोड"
                    : "Dark mode"
                }
                className="relative h-9 w-[58px] rounded-full border-2 border-[#18181B]/15 dark:border-slate-700 bg-[#F6F3FF] dark:bg-[#17142B] hover:border-[#18181B] dark:hover:border-[#DFD5FF] transition-colors duration-300 cursor-pointer"
              >
                <Icon
                  icon="solar:sun-bold-duotone"
                  aria-hidden="true"
                  className="absolute left-[8px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-amber-500/70"
                />
                <Icon
                  icon="solar:moon-bold-duotone"
                  aria-hidden="true"
                  className="absolute right-[8px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#DFD5FF]/70"
                />
                <span
                  className={`absolute top-0.5 left-0.5 h-7 w-7 rounded-full bg-white dark:bg-[#6C4CEB] shadow-sm flex items-center justify-center transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    theme === "dark" ? "translate-x-[22px]" : "translate-x-0"
                  }`}
                >
                  <Icon
                    icon={theme === "dark" ? "solar:moon-bold-duotone" : "solar:sun-bold-duotone"}
                    className={`w-3.5 h-3.5 ${theme === "dark" ? "text-white" : "text-amber-500"}`}
                  />
                </span>
              </button>

              {/* Tactile Pill Contact CTA */}
              <Link
                href="/contact"
                onClick={closeDropdownNow}
                className="group ml-1 inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full border-2 border-[#18181B] dark:border-slate-400 bg-white dark:bg-[#17142B] text-xs font-extrabold text-[#18181B] dark:text-white shadow-[0_3px_0_#18181B] dark:shadow-[0_3px_0_#6C4CEB] hover:-translate-y-0.5 hover:bg-[#DFD5FF] dark:hover:bg-[#6C4CEB]/30 hover:shadow-[0_5px_0_#18181B] active:translate-y-0.5 active:shadow-[0_1px_0_#18181B] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <span>{t.contactUs}</span>
                <PillArrowCircle variant="on-light" />
              </Link>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                onClick={() => window.dispatchEvent(new CustomEvent("open-notice-board"))}
                className="relative text-slate-600 dark:text-slate-300 hover:text-[#6C4CEB] p-2 cursor-pointer rounded-full hover:bg-[#DFD5FF]/30 transition-colors"
                title="Notice Board"
              >
                <Icon icon="solar:bell-bing-bold-duotone" className="w-5.5 h-5.5" />
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]"></span>
                </span>
              </button>

              <button
                onClick={() => window.dispatchEvent(new CustomEvent("open-search"))}
                className="text-slate-600 dark:text-slate-300 hover:text-[#6C4CEB] p-2 cursor-pointer rounded-full hover:bg-[#DFD5FF]/30 transition-colors"
                title={t.searchMobile}
              >
                <span className="sr-only">{t.searchMobile}</span>
                <Icon icon="solar:magnifer-linear" className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsOpen(true)}
                className="text-[#18181B] dark:text-white p-2 cursor-pointer rounded-full border-2 border-[#18181B]/20 dark:border-slate-700 hover:border-[#6C4CEB] transition-colors"
              >
                <span className="sr-only">Open main menu</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-[#18181B]/45 backdrop-blur-md lg:hidden"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[20rem] bg-white dark:bg-[#0E0C1D] border-l-2 border-[#18181B] dark:border-[#DFD5FF]/40 shadow-2xl p-6 lg:hidden flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between mb-7">
                  <Link href="/" onClick={() => setIsOpen(false)} className="flex gap-2 items-center">
                    <ScallopedBadge className="w-9 h-9" fill="#FCD34D">
                      <div className="relative h-5 w-5">
                        <Image src="/logo.png" alt="WhatNow Logo" fill className="object-contain" priority />
                      </div>
                    </ScallopedBadge>
                    <div className="flex items-baseline leading-none">
                      <span className="font-heading font-extrabold text-xl text-[#18181B] dark:text-white tracking-tight">What</span>
                      <span className="font-script text-2xl text-[#6C4CEB] dark:text-[#DFD5FF]">Now</span>
                    </div>
                  </Link>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-slate-400 hover:text-[#18181B] dark:hover:text-white rounded-full transition-colors cursor-pointer"
                  >
                    <Icon icon="solar:close-circle-bold" className="w-6 h-6" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    window.dispatchEvent(new CustomEvent("open-search"));
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#FAF8FF] dark:bg-[#17142B] border-2 border-[#18181B]/15 dark:border-slate-700 text-slate-500 dark:text-slate-300 text-sm font-semibold mb-6 text-left cursor-pointer"
                >
                  <Icon icon="solar:magnifer-linear" className="w-5 h-5 text-[#6C4CEB]" />
                  <span>{t.searchMobile}...</span>
                </button>

                <div className="space-y-3">
                  {/* Careers Accordion */}
                  <div className="border-2 border-[#18181B]/15 dark:border-slate-800 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => toggleMobileAccordion("careers")}
                      className="w-full flex items-center justify-between px-4 py-3.5 bg-[#FAF8FF] dark:bg-[#17142B] text-[#18181B] dark:text-slate-200 text-sm font-extrabold cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <Icon icon="solar:compass-bold-duotone" className="w-4.5 h-4.5 text-[#6C4CEB]" />
                        <span>{t.careers}</span>
                      </div>
                      <Icon
                        icon="solar:alt-arrow-down-linear"
                        className={`w-4 h-4 transition-transform duration-300 ${mobileAccordions.careers ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {mobileAccordions.careers && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="overflow-hidden bg-white dark:bg-[#0E0C1D] border-t border-slate-100 dark:border-slate-800"
                        >
                          <div className="p-3 space-y-1">
                            <Link
                              href="/careers"
                              onClick={() => setIsOpen(false)}
                              className="block px-3 py-2 text-xs font-extrabold text-[#6C4CEB] hover:bg-[#FAF8FF] rounded-xl"
                            >
                              {t.allCareers} →
                            </Link>
                            {careersItems
                              .filter((i) => i.status === "ready")
                              .map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href || "#"}
                                  onClick={() => setIsOpen(false)}
                                  className="block px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-[#FAF8FF] dark:hover:bg-white/5 rounded-xl"
                                >
                                  {item.label}
                                </Link>
                              ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Exams Accordion */}
                  <div className="border-2 border-[#18181B]/15 dark:border-slate-800 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => toggleMobileAccordion("exams")}
                      className="w-full flex items-center justify-between px-4 py-3.5 bg-[#FAF8FF] dark:bg-[#17142B] text-[#18181B] dark:text-slate-200 text-sm font-extrabold cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <Icon icon="solar:document-bold-duotone" className="w-4.5 h-4.5 text-[#6C4CEB]" />
                        <span>{t.exams}</span>
                      </div>
                      <Icon
                        icon="solar:alt-arrow-down-linear"
                        className={`w-4 h-4 transition-transform duration-300 ${mobileAccordions.exams ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {mobileAccordions.exams && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="overflow-hidden bg-white dark:bg-[#0E0C1D] border-t border-slate-100 dark:border-slate-800"
                        >
                          <div className="p-3 space-y-1">
                            <Link
                              href="/exams"
                              onClick={() => setIsOpen(false)}
                              className="block px-3 py-2 text-xs font-extrabold text-[#6C4CEB] hover:bg-[#FAF8FF] rounded-xl"
                            >
                              {t.allExams} →
                            </Link>
                            {examsItems
                              .filter((i) => i.status === "ready")
                              .map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href || "#"}
                                  onClick={() => setIsOpen(false)}
                                  className="block px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-[#FAF8FF] dark:hover:bg-white/5 rounded-xl"
                                >
                                  {item.label}
                                </Link>
                              ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Reads Accordion */}
                  <div className="border-2 border-[#18181B]/15 dark:border-slate-800 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => toggleMobileAccordion("reads")}
                      className="w-full flex items-center justify-between px-4 py-3.5 bg-[#FAF8FF] dark:bg-[#17142B] text-[#18181B] dark:text-slate-200 text-sm font-extrabold cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <Icon icon="solar:notes-bold-duotone" className="w-4.5 h-4.5 text-[#6C4CEB]" />
                        <span>{t.reads}</span>
                      </div>
                      <Icon
                        icon="solar:alt-arrow-down-linear"
                        className={`w-4 h-4 transition-transform duration-300 ${mobileAccordions.reads ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {mobileAccordions.reads && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="overflow-hidden bg-white dark:bg-[#0E0C1D] border-t border-slate-100 dark:border-slate-800"
                        >
                          <div className="p-3 space-y-1">
                            <Link
                              href="/reads"
                              onClick={() => setIsOpen(false)}
                              className="block px-3 py-2 text-xs font-extrabold text-[#6C4CEB] hover:bg-[#FAF8FF] rounded-xl"
                            >
                              {t.allReads} →
                            </Link>
                            {readsItems.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href || "#"}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-[#FAF8FF] dark:hover:bg-white/5 rounded-xl"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    href="/about"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 px-4 py-3.5 border-2 border-[#18181B]/15 dark:border-slate-800 rounded-2xl hover:bg-[#FAF8FF] dark:hover:bg-white/5 text-[#18181B] dark:text-slate-200 text-sm font-extrabold"
                  >
                    <Icon icon="solar:info-circle-bold-duotone" className="w-4.5 h-4.5 text-[#6C4CEB]" />
                    <span>{t.about}</span>
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="group flex items-center justify-between pl-5 pr-2 py-2.5 rounded-full bg-[#6C4CEB] text-white border-2 border-[#18181B] shadow-[0_3px_0_#18181B] text-sm font-extrabold"
                  >
                    <span>{t.contactUs}</span>
                    <PillArrowCircle variant="on-purple" />
                  </Link>

                  {/* Language Toggle, Mobile */}
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-4">
                    <span className="px-2 text-[10px] font-black uppercase text-slate-400 tracking-wider block mb-2.5">
                      {language === "en" ? "Language" : "भाषा"}
                    </span>
                    <div className="flex gap-2.5 px-1">
                      <button
                        onClick={() => setLanguage("en")}
                        className={`flex-1 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border-2 ${
                          language === "en"
                            ? "bg-[#6C4CEB] text-white border-[#18181B]"
                            : "bg-white dark:bg-[#17142B] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        English
                      </button>
                      <button
                        onClick={() => setLanguage("hi")}
                        className={`flex-1 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border-2 ${
                          language === "hi"
                            ? "bg-[#6C4CEB] text-white border-[#18181B]"
                            : "bg-white dark:bg-[#17142B] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        हिंदी
                      </button>
                    </div>
                  </div>

                  {/* Dark Mode Toggle, Mobile */}
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                    <span className="px-2 text-[10px] font-black uppercase text-slate-400 tracking-wider block mb-2.5">
                      {language === "en" ? "Appearance" : "दिखावट"}
                    </span>
                    <div className="flex gap-2.5 px-1">
                      <button
                        onClick={() => theme === "dark" && toggleTheme()}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border-2 ${
                          theme === "light"
                            ? "bg-[#6C4CEB] text-white border-[#18181B]"
                            : "bg-white dark:bg-[#17142B] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        <Icon icon="solar:sun-bold-duotone" className="w-4 h-4" />
                        {language === "en" ? "Light" : "लाइट"}
                      </button>
                      <button
                        onClick={() => theme === "light" && toggleTheme()}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border-2 ${
                          theme === "dark"
                            ? "bg-[#6C4CEB] text-white border-[#18181B]"
                            : "bg-white dark:bg-[#17142B] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        <Icon icon="solar:moon-bold-duotone" className="w-4 h-4" />
                        {language === "en" ? "Dark" : "डार्क"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
