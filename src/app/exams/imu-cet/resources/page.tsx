import React from "react";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "IMU CET, Resources & Prep Materials | WhatNow",
  description: "The study materials worth your time for IMU CET: recommended books, previous-year papers, mock tests and free online resources, plus what to skip.",
  path: "/exams/imu-cet/resources",
});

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
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section className="bg-white dark:bg-[#17142B] border-2 border-[#18181B]/15 dark:border-slate-800 rounded-[2.25rem] p-8 md:p-12 mb-10 shadow-sm relative overflow-hidden">
    <div className="absolute top-0 right-0 p-8 text-[6rem] font-black text-slate-50 leading-none select-none z-0">
      {number}
    </div>
    <div className="relative z-10">
      <div className="text-orange-600 font-black text-sm uppercase tracking-widest mb-4">
        Section {number}
      </div>
      <h2 className="text-3xl md:text-4xl font-black mb-8 text-neutral-dark tracking-tight">
        {title}
      </h2>
      {children}
    </div>
  </section>
);

export default function ImuCetResourcesPage() {
  return (
    <main className="flex-grow flex flex-col bg-[#FAF8FF] dark:bg-[#131026] min-h-screen">
      <PageHeader
        title="IMU CET, Prep Materials"
        breadcrumbs={
          <>
            <Link href="/exams" className="hover:text-orange-600 transition-colors">
              Exams
            </Link>{" "}
            <span>›</span>
            <Link href="/exams/imu-cet" className="hover:text-orange-600 transition-colors">
              IMU CET
            </Link>{" "}
            <span>›</span>
            <span className="text-orange-600">Resources & Prep</span>
          </>
        }
      />

      <div className="max-w-5xl mx-auto w-full px-6 lg:px-12 pb-24">
        <Section number="01" title="Core Academic Preparation (Class 11 & 12 NCERT)">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-medium">
            Since IMU CET is heavily based on state board and CBSE syllabi, candidates do not need separate coaching modules. Master these foundational elements:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 bg-white dark:bg-[#17142B] shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-2">Maths & Physics</span>
              <h4 className="font-black text-lg text-neutral-dark mb-2">NCERT Class 11 & 12</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                Re-solve textbook examples. Focus on Mechanics, Electromagnetism, Optics, Trigonometry, Calculus, and Coordinate Geometry.
              </p>
            </div>
            <div className="border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 bg-white dark:bg-[#17142B] shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-2">Maritime Reference</span>
              <h4 className="font-black text-lg text-neutral-dark mb-2">Subodh Kumar Prep Guide</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                The most widely read guide for IMU CET. Contains compiled GAT papers, sample maritime aptitude questions, and general science questions.
              </p>
            </div>
            <div className="border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 bg-white dark:bg-[#17142B] shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-2">General English</span>
              <h4 className="font-black text-lg text-neutral-dark mb-2">Wren & Martin Grammar</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                Practice basic grammar exercises, active/passive voice conversions, vocabulary synonyms, and spelling checks tested in the GAT English section.
              </p>
            </div>
          </div>
        </Section>

        <Section number="02" title="Shipping Company Sponsorship Interview Preparation">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-medium">
            Securing a sponsorship requires clearing the shipping company's **own online test and interview**.
          </p>
          <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <h4 className="font-black text-xl text-neutral-dark">Interview Key Areas:</h4>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
              Prepare for basic physics/machinery questions (e.g. how a 4-stroke engine works, buoyancy principles, gears, and pulley systems). The interviewer will evaluate your communication skills, physical discipline, and suitability for long isolation onboard cargo ships. Show confidence, clear speech, and solid posture.
            </p>
          </div>
        </Section>
      </div>
    </main>
  );
}
