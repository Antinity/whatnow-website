import React from "react";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "IMU CET, Is It For You? Suitability & Medical Rules | WhatNow",
  description: "Who a seafaring career actually suits, plus the DG Shipping medical gate that can end it before you start: eyesight, colour-vision and fitness rules to check first.",
  path: "/exams/imu-cet/is-it-for-you",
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

export default function ImuCetIsItForYouPage() {
  return (
    <main className="flex-grow flex flex-col bg-[#FAF8FF] dark:bg-[#131026] min-h-screen">
      <PageHeader
        title="IMU CET, Suitability & Medical Rules"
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
            <span className="text-orange-600">Is It For You?</span>
          </>
        }
      />

      <div className="max-w-5xl mx-auto w-full px-6 lg:px-12 pb-24">
        <Section number="01" title="Mandatory DGS Eyesight & Physical Criteria">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-medium">
            Unlike other professional courses where any student can register, the Merchant Navy enforces strict medical regulations mandated by the Directorate General of Shipping (DGS). If you do not meet these, you cannot join, regardless of your IMU CET rank.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
            <div className="border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 bg-white dark:bg-[#17142B] shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-2">Deck Cadet (DNS / B.Sc)</span>
              <h4 className="font-black text-lg text-neutral-dark mb-2">Eyesight & Vision</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                Must have **6/6 vision in each eye** without aid. Glasses are not allowed for deck officers. Candidates must have **no color blindness** whatsoever to ensure they can distinguish navigation lights at sea.
              </p>
            </div>
            <div className="border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 bg-white dark:bg-[#17142B] shadow-xs">
              <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-2">Engine Cadet (B.Tech)</span>
              <h4 className="font-black text-lg text-neutral-dark mb-2">Eyesight & Vision</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                Minor corrective glasses up to **6/12** are allowed in each eye. However, candidates must have **no color blindness** to work safely with colored electrical wiring and alarm systems.
              </p>
            </div>
          </div>
        </Section>

        <Section number="02" title="The Isolation Self-Check">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-medium">
            Beyond physical fitness, assess your psychological readiness for seafaring:
          </p>
          <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 leading-relaxed font-semibold space-y-3">
            <li>Are you okay spending **3 to 6 months continuously offshore** with minimal internet access (satellite limits) and no contact with family?</li>
            <li>Can you work under military-style authority, tight shifts, and intensive manual/engine-room labor?</li>
            <li>Are you comfortable in high-stress weather events (rough seas, storms) far from shore facilities?</li>
          </ul>
        </Section>
      </div>
    </main>
  );
}
