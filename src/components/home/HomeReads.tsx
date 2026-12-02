"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/context/LanguageContext";
import { PillArrowCircle, ScallopedBadge } from "../ui/PlayfulDecor";

const translations = {
  en: {
    headingPre: "Read our ",
    headingScript: "editorial reads",
    viewAll: "All Reads",
    readMore: "Read More",
    posts: [
      {
        id: "iit-drop-year",
        tag: "Decision Sandbox",
        title: "Is an IIT brand name worth a drop year?",
        description:
          "An honest breakdown of the IIT tag value, ROI of a gap year, and the mental tax no one warns you about.",
        thumbBg: "bg-[#DFD5FF]",
        icon: "solar:hourglass-line-bold-duotone",
        iconColor: "text-[#6C4CEB]",
      },
      {
        id: "talk-creative-fields",
        tag: "Family Conversations",
        title: "How to talk creative fields with parents?",
        description:
          "A step-by-step playbook for pitching design, film, or writing with real placement numbers instead of arguments.",
        thumbBg: "bg-[#FCD34D]",
        icon: "solar:chat-round-dots-bold-duotone",
        iconColor: "text-[#18181B]",
      },
      {
        id: "transitioning-cities",
        tag: "City Survival",
        title: "Relocating to metro cities for work",
        description:
          "Raw, practical advice on finding PGs, budgeting for food, managing commutes, and surviving your first six months.",
        thumbBg: "bg-[#E0F2FE]",
        icon: "solar:city-bold-duotone",
        iconColor: "text-[#0284C7]",
      },
    ],
  },
  hi: {
    headingPre: "पढ़ें हमारे ",
    headingScript: "संपादकीय लेख",
    viewAll: "सभी लेख",
    readMore: "और पढ़ें",
    posts: [
      {
        id: "iit-drop-year",
        tag: "निर्णय सैंडबॉक्स",
        title: "क्या IIT ब्रांड नेम के लिए ड्रॉप ईयर सही है?",
        description:
          "IIT टैग की वास्तविक कीमत, गैप ईयर के ROI और मानसिक दबाव का एक ईमानदार विश्लेषण।",
        thumbBg: "bg-[#DFD5FF]",
        icon: "solar:hourglass-line-bold-duotone",
        iconColor: "text-[#6C4CEB]",
      },
      {
        id: "talk-creative-fields",
        tag: "पारिवारिक संवाद",
        title: "माता-पिता से रचनात्मक करियर पर बात कैसे करें?",
        description:
          "डिज़ाइन या लेखन जैसे क्षेत्रों को डेटा और प्लेसमेंट के आंकड़ों के साथ समझाने की व्यावहारिक रणनीति।",
        thumbBg: "bg-[#FCD34D]",
        icon: "solar:chat-round-dots-bold-duotone",
        iconColor: "text-[#18181B]",
      },
      {
        id: "transitioning-cities",
        tag: "शहर उत्तरजीविता",
        title: "काम के लिए नए मेट्रो शहर में जाना",
        description:
          "पीजी खोजने, बजट बनाने और नए शहर में अपने पहले छह महीनों की व्यावहारिक सलाह।",
        thumbBg: "bg-[#E0F2FE]",
        icon: "solar:city-bold-duotone",
        iconColor: "text-[#0284C7]",
      },
    ],
  },
};

export default function HomeReads() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0E0C1D]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#18181B] dark:text-white tracking-tight">
            {t.headingPre}
            <span className="font-script text-[#6C4CEB] dark:text-[#DFD5FF] text-[1.15em] font-bold">
              {t.headingScript}
            </span>
          </h2>
          <Link
            href="/reads"
            className="group inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-xs font-extrabold text-[#18181B] dark:text-white hover:border-[#6C4CEB] transition-colors self-start sm:self-auto"
          >
            <span>{t.viewAll}</span>
            <PillArrowCircle variant="on-light" />
          </Link>
        </div>

        {/* 3-Column Editorial Reads Cards (matching "Read our blog") */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {t.posts.map((post) => (
            <Link
              key={post.id}
              href={`/reads/${post.id}`}
              className="group flex flex-col rounded-[2rem] bg-[#FAF8FF] dark:bg-[#17142B] border border-slate-200/70 dark:border-slate-800 hover:border-[#6C4CEB]/60 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#6C4CEB]/10"
            >
              {/* Rounded Illustrated Thumbnail Box */}
              <div
                className={`relative h-44 w-full rounded-[1.5rem] ${post.thumbBg} flex items-center justify-center mb-5 overflow-hidden`}
              >
                <ScallopedBadge className="w-20 h-20 transition-transform duration-300 group-hover:scale-110" fill="#FFFFFF">
                  <Icon icon={post.icon} className={`w-9 h-9 ${post.iconColor}`} />
                </ScallopedBadge>
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 text-[#18181B] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                  {post.tag}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-extrabold text-[#18181B] dark:text-white leading-snug mb-2.5 group-hover:text-[#6C4CEB] dark:group-hover:text-[#DFD5FF] transition-colors">
                {post.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 flex-grow font-medium">
                {post.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 dark:border-slate-800">
                <span className="text-xs font-extrabold text-[#18181B] dark:text-slate-200 group-hover:text-[#6C4CEB] dark:group-hover:text-[#DFD5FF] transition-colors">
                  {t.readMore}
                </span>
                <PillArrowCircle variant="on-light" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
