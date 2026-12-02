"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/context/LanguageContext";
import { SquiggleUnderline, PillArrowCircle, ScallopedBadge } from "@/components/ui/PlayfulDecor";

interface ArticleItem {
  id: string;
  title: string;
  tag: string;
  readTime: string;
  description: string;
  author: string;
  date: string;
  status: "ready" | "coming-soon";
  colorClass: {
    badge: string;
    glow: string;
    hoverBorder: string;
  };
}

const ARTICLES_DATA = {
  en: [
    {
      id: "iit-drop-year",
      title: "Is an IIT brand name worth a drop year?",
      tag: "Decision Sandbox",
      readTime: "7 min read",
      description: "An honest breakdown of the IIT tag value, return on investment of a gap year, and the mental tax no one warns you about before you drop.",
      author: "WhatNow Editorial",
      date: "May 2026",
      status: "ready" as const,
      colorClass: {
        badge: "bg-rose-50 text-rose-600 border-rose-100",
        glow: "bg-rose-500/5",
        hoverBorder: "hover:border-rose-300 hover:shadow-rose-500/5"
      }
    },
    {
      id: "talk-creative-fields",
      title: "How to talk creative fields with engineering parents?",
      tag: "Family Conversations",
      readTime: "9 min read",
      description: "A step-by-step communication playbook for students pitching design, film, or writing to parents who only understand engineering and medicine.",
      author: "WhatNow Editorial",
      date: "May 2026",
      status: "ready" as const,
      colorClass: {
        badge: "bg-indigo-50 text-indigo-600 border-indigo-100",
        glow: "bg-indigo-500/5",
        hoverBorder: "hover:border-indigo-300 hover:shadow-indigo-500/5"
      }
    },
    {
      id: "transitioning-cities",
      title: "Transitioning cities for work: Guide for juniors",
      tag: "City Survival",
      readTime: "6 min read",
      description: "Real, raw advice on finding PG hostels, budgeting for food, managing commutes, and surviving your first six months in a new Indian metro.",
      author: "WhatNow Editorial",
      date: "May 2026",
      status: "ready" as const,
      colorClass: {
        badge: "bg-amber-50 text-amber-600 border-amber-100",
        glow: "bg-amber-500/5",
        hoverBorder: "hover:border-amber-300 hover:shadow-amber-500/5"
      }
    }
  ],
  hi: [
    {
      id: "iit-drop-year",
      title: "क्या IIT ब्रांड नेम के लिए एक साल ड्रॉप करना सही है?",
      tag: "निर्णय सैंडबॉक्स",
      readTime: "7 मिनट पाठ",
      description: "IIT टैग वैल्यू, गैप ईयर के रिटर्न ऑन इन्वेस्टमेंट, और मानसिक दबाव का एक ईमानदार विश्लेषण, जिसके बारे में कोई आपको चेतावनी नहीं देता।",
      author: "व्हाटनाव संपादकीय",
      date: "मई 2026",
      status: "ready" as const,
      colorClass: {
        badge: "bg-rose-50 text-rose-600 border-rose-100",
        glow: "bg-rose-500/5",
        hoverBorder: "hover:border-rose-300 hover:shadow-rose-500/5"
      }
    },
    {
      id: "talk-creative-fields",
      title: "इंजीनियरिंग माता-पिता से रचनात्मक क्षेत्रों के बारे में कैसे बात करें?",
      tag: "पारिवारिक संवाद",
      readTime: "9 मिनट पाठ",
      description: "डिज़ाइन, फिल्म या लेखन को उन माता-पिता के सामने पेश करने के लिए एक व्यावहारिक संचार रणनीति जो केवल इंजीनियरिंग और चिकित्सा को समझते हैं।",
      author: "व्हाटनाव संपादकीय",
      date: "मई 2026",
      status: "ready" as const,
      colorClass: {
        badge: "bg-indigo-50 text-indigo-600 border-indigo-100",
        glow: "bg-indigo-500/5",
        hoverBorder: "hover:border-indigo-300 hover:shadow-indigo-500/5"
      }
    },
    {
      id: "transitioning-cities",
      title: "काम के लिए शहरों को बदलना: जूनियर्स के लिए गाइड",
      tag: "शहर उत्तरजीविता",
      readTime: "6 मिनट पाठ",
      description: "पीजी हॉस्टल खोजने, भोजन के लिए बजट बनाने, आवागमन का प्रबंधन करने और एक नए भारतीय मेट्रो शहर में अपने पहले छह महीनों में जीवित रहने पर वास्तविक सलाह।",
      author: "व्हाटनाव संपादकीय",
      date: "मई 2026",
      status: "ready" as const,
      colorClass: {
        badge: "bg-amber-50 text-amber-600 border-amber-100",
        glow: "bg-amber-500/5",
        hoverBorder: "hover:border-amber-300 hover:shadow-amber-500/5"
      }
    }
  ]
};

const localTranslations = {
  en: {
    home: "Home",
    reads: "Reads & Opinions",
    heroHeadline: "Unfiltered Reads.",
    heroHeadlineSub: "No sponsorships. No PR filters.",
    heroDesc: "Deep-dives into drop years, parental alignment, relocation struggles, and the operational realities of choosing non-traditional paths in India.",
    readArticle: "Read Article",
    by: "By",
  },
  hi: {
    home: "होम",
    reads: "लेख और विचार",
    heroHeadline: "बिना फिल्टर के लेख।",
    heroHeadlineSub: "कोई प्रायोजन नहीं। कोई जनसंपर्क नहीं।",
    heroDesc: "ड्रॉप ईयर, माता-पिता के साथ तालमेल, स्थानांतरण के संघर्षों और भारत में गैर-पारंपरिक रास्तों को चुनने की परिचालन वास्तविकताओं में गहन अंतर्दृष्टि।",
    readArticle: "लेख पढ़ें",
    by: "द्वारा",
  }
};

export default function ReadsPage() {
  const { language } = useLanguage();
  const t = localTranslations[language];
  const articles = ARTICLES_DATA[language] as ArticleItem[];

  return (
    <main className="flex-grow flex flex-col bg-[#FAF8FF] dark:bg-[#131026] min-h-screen">
      {/* HERO / HEADER */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0E0C1D] border-b border-slate-100 dark:border-slate-800 pt-20 pb-14 md:pt-24 md:pb-16">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
          <div className="absolute -top-10 -right-10 w-80 h-80 bg-[#DFD5FF]/60 dark:bg-[#6C4CEB]/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -left-10 w-64 h-64 bg-[#FCD34D]/35 dark:bg-[#FCD34D]/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#18181B]/15 dark:border-slate-700 bg-[#FAF8FF] dark:bg-[#17142B] text-xs font-extrabold tracking-wider uppercase text-slate-500 dark:text-slate-300 mb-7">
            <Link href="/" className="hover:text-[#6C4CEB] transition-colors">{t.home}</Link>
            <span>›</span>
            <span className="text-[#6C4CEB] dark:text-[#DFD5FF]">{t.reads}</span>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight mb-6 text-[#18181B] dark:text-white">
              {t.heroHeadline}<br />
              <span className="relative inline-block">
                <span className="font-script text-[#6C4CEB] dark:text-[#DFD5FF] text-[1.12em] font-bold">
                  {t.heroHeadlineSub}
                </span>
                <SquiggleUnderline color="#FCD34D" className="w-full h-3 absolute -bottom-1 left-0" />
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-medium max-w-2xl">
              {t.heroDesc}
            </p>
          </div>
        </div>
      </section>

      {/* ARTICLES GRID */}
      <section className="py-16 md:py-24 container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, idx) => {
            const thumbBgs = ["bg-[#DFD5FF]", "bg-[#FCD34D]", "bg-[#E0F2FE]"];
            const icons = [
              "solar:hourglass-line-bold-duotone",
              "solar:chat-round-dots-bold-duotone",
              "solar:city-bold-duotone",
            ];
            return (
              <Link
                key={article.id}
                href={`/reads/${article.id}`}
                className="group relative overflow-hidden bg-white dark:bg-[#17142B] border border-slate-200/80 dark:border-slate-800 hover:border-[#6C4CEB] rounded-[2rem] p-6 flex flex-col justify-between w-full shadow-sm hover:shadow-xl hover:shadow-[#6C4CEB]/10 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
              >
                <div className="relative z-10 w-full">
                  <div className={`relative h-40 w-full rounded-[1.5rem] ${thumbBgs[idx % thumbBgs.length]} flex items-center justify-center mb-6 overflow-hidden`}>
                    <ScallopedBadge className="w-16 h-16 transition-transform duration-300 group-hover:scale-110" fill="#FFFFFF">
                      <Icon icon={icons[idx % icons.length]} className="w-7 h-7 text-[#6C4CEB]" />
                    </ScallopedBadge>
                    <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 text-[#18181B] shadow-xs">
                      {article.tag}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#18181B] dark:text-white mb-3 leading-tight group-hover:text-[#6C4CEB] dark:group-hover:text-[#DFD5FF] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 text-sm md:text-[15px] leading-relaxed mb-7 font-medium">
                    {article.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="relative z-10 border-t border-slate-100 dark:border-slate-800 pt-5 mt-auto flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-3">
                    <span>{t.by} {article.author}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <PillArrowCircle variant="on-light" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
