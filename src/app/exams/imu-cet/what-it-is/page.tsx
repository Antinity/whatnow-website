"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const translations = {
  en: {
    crumbExams: "Exams",
    crumbImuCet: "IMU CET",
    crumbHere: "What It Is",
    headerTitle: "IMU CET, The Maritime Entrance",
    sectionLabel: "Section",
    s1Title: "The 200-Question CBT Pattern",
    s1Body:
      "IMU CET is a computer-based online test (CBT) consisting of 200 multiple-choice questions to be solved in 3 hours (180 minutes). The paper tests PCM knowledge at the Class 11 and 12 levels along with English and logical aptitude.",
    thSubject: "Subject Section",
    thQuestions: "Questions Count",
    thLevel: "Syllabus Level",
    rows: [
      { s: "Mathematics", q: "50 questions", l: "Class 11 & 12" },
      { s: "Physics", q: "50 questions", l: "Class 11 & 12" },
      { s: "Chemistry", q: "20 questions", l: "Class 11 & 12" },
      { s: "General Aptitude", q: "30 questions", l: "Logical Reasoning & Data" },
      { s: "English", q: "25 questions", l: "Grammar & Vocabulary" },
      { s: "General Knowledge", q: "25 questions", l: "Basic Geography & Civics" },
    ],
    s2Title: "Marking Scheme & Counselling",
    s2Heading: "No Negative Marking",
    s2Body:
      "Each correct answer awards +1 mark. There is no negative marking for incorrect answers. This makes time management critical: you should attempt all 200 questions within the 3 hours. Online registration usually opens in April/May, and the exam is conducted in June. DGS counseling processes allocate seats across IMU campuses and affiliated private colleges.",
  },
  hi: {
    crumbExams: "परीक्षाएँ",
    crumbImuCet: "IMU CET",
    crumbHere: "यह क्या है",
    headerTitle: "IMU CET, मैरीटाइम प्रवेश परीक्षा",
    sectionLabel: "खंड",
    s1Title: "200 प्रश्नों वाला CBT प्रारूप",
    s1Body:
      "IMU CET एक कंप्यूटर-आधारित ऑनलाइन परीक्षा (CBT) है जिसमें 3 घंटे (180 मिनट) में हल करने के लिए 200 बहुविकल्पीय प्रश्न होते हैं। पेपर कक्षा 11 और 12 स्तर के PCM ज्ञान के साथ-साथ अंग्रेज़ी और तार्किक अभिक्षमता को परखता है।",
    thSubject: "विषय खंड",
    thQuestions: "प्रश्नों की संख्या",
    thLevel: "पाठ्यक्रम स्तर",
    rows: [
      { s: "गणित", q: "50 प्रश्न", l: "कक्षा 11 और 12" },
      { s: "भौतिकी", q: "50 प्रश्न", l: "कक्षा 11 और 12" },
      { s: "रसायन विज्ञान", q: "20 प्रश्न", l: "कक्षा 11 और 12" },
      { s: "सामान्य अभिक्षमता", q: "30 प्रश्न", l: "तार्किक तर्क और डेटा" },
      { s: "अंग्रेज़ी", q: "25 प्रश्न", l: "व्याकरण और शब्दावली" },
      { s: "सामान्य ज्ञान", q: "25 प्रश्न", l: "बुनियादी भूगोल और नागरिक शास्त्र" },
    ],
    s2Title: "अंकन योजना और काउंसलिंग",
    s2Heading: "कोई नकारात्मक अंकन नहीं",
    s2Body:
      "हर सही उत्तर पर +1 अंक मिलता है। गलत उत्तरों के लिए कोई नकारात्मक अंकन नहीं है। इससे समय प्रबंधन महत्वपूर्ण हो जाता है: आपको 3 घंटे के भीतर सभी 200 प्रश्न हल करने का प्रयास करना चाहिए। ऑनलाइन पंजीकरण आमतौर पर अप्रैल/मई में खुलता है, और परीक्षा जून में आयोजित होती है। DGS काउंसलिंग प्रक्रियाएँ IMU कैंपस और संबद्ध निजी कॉलेजों में सीटें आवंटित करती हैं।",
  },
} as const;

const PageHeader = ({
  title,
  breadcrumbs,
}: {
  title: string;
  breadcrumbs: React.ReactNode;
}) => (
  <section className="relative overflow-hidden bg-white dark:bg-[#0E0C1D] border-b border-slate-100 dark:border-slate-800 pt-20 pb-14 md:pt-24 md:pb-16">
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
      <div className="absolute -top-12 -right-12 w-80 h-80 bg-[#DFD5FF]/60 dark:bg-[#6C4CEB]/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-[#FCD34D]/35 dark:bg-[#FCD34D]/10 rounded-full blur-3xl" />
    </div>

    <div className="max-w-5xl mx-auto w-full px-6 lg:px-12 relative z-10">
      <div className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[#18181B]/15 dark:border-slate-700 bg-[#FAF8FF] dark:bg-[#17142B] text-xs font-extrabold tracking-wider uppercase text-slate-500 dark:text-slate-300 mb-7">
        {breadcrumbs}
      </div>
      <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.08] tracking-[-0.03em] mb-6 text-[#18181B] dark:text-white">
        {title}
      </h1>
    </div>
  </section>
);

const Section = ({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section className="bg-white dark:bg-[#17142B] border-2 border-[#18181B]/15 dark:border-slate-800 rounded-[2.25rem] p-8 md:p-12 mb-10 shadow-sm relative overflow-hidden">
    <div className="absolute top-0 right-0 p-8 text-[6rem] font-black text-slate-50 leading-none select-none z-0">
      {number}
    </div>
    <div className="relative z-10">
      <div className="text-orange-600 font-black text-sm uppercase tracking-widest mb-4">
        {label} {number}
      </div>
      <h2 className="text-3xl md:text-4xl font-black mb-8 text-neutral-dark tracking-tight">
        {title}
      </h2>
      {children}
    </div>
  </section>
);

export default function ImuCetWhatItIsPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main className="flex-grow flex flex-col bg-[#FAF8FF] dark:bg-[#131026] min-h-screen">
      <PageHeader
        title={t.headerTitle}
        breadcrumbs={
          <>
            <Link href="/exams" className="hover:text-orange-600 transition-colors">
              {t.crumbExams}
            </Link>{" "}
            <span>›</span>
            <Link href="/exams/imu-cet" className="hover:text-orange-600 transition-colors">
              {t.crumbImuCet}
            </Link>{" "}
            <span>›</span>
            <span className="text-orange-600">{t.crumbHere}</span>
          </>
        }
      />

      <div className="max-w-5xl mx-auto w-full px-6 lg:px-12 pb-24">
        <Section number="01" label={t.sectionLabel} title={t.s1Title}>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-medium">
            {t.s1Body}
          </p>

          <div className="overflow-x-auto border border-slate-200/80 dark:border-slate-800 rounded-xl my-8 bg-white dark:bg-[#17142B]">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead className="bg-slate-50 dark:bg-slate-800/40">
                <tr>
                  <th className="p-4 font-black text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800">
                    {t.thSubject}
                  </th>
                  <th className="p-4 font-black text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800">
                    {t.thQuestions}
                  </th>
                  <th className="p-4 font-black text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800">
                    {t.thLevel}
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.rows.map((row, i) => {
                  const border =
                    i < t.rows.length - 1
                      ? "border-b border-slate-100 dark:border-slate-800"
                      : "";
                  return (
                    <tr key={i}>
                      <td className={`p-4 text-slate-700 dark:text-slate-300 font-black ${border}`}>
                        {row.s}
                      </td>
                      <td className={`p-4 text-slate-700 dark:text-slate-300 font-medium ${border}`}>
                        {row.q}
                      </td>
                      <td className={`p-4 text-orange-600 font-black ${border}`}>
                        {row.l}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Section>

        <Section number="02" label={t.sectionLabel} title={t.s2Title}>
          <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <h3 className="font-black text-xl text-neutral-dark">{t.s2Heading}</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
              {t.s2Body}
            </p>
          </div>
        </Section>
      </div>
    </main>
  );
}
