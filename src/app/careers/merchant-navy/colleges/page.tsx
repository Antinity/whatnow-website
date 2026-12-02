import React from "react";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Merchant Navy Colleges & DG Shipping Approval | WhatNow",
  description: "The only rule that matters is DG Shipping approval. An honest tier map of Indian maritime institutes, how to verify a college in two minutes, and why a seat isn't a job.",
  path: "/careers/merchant-navy/colleges",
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
      <div className="text-sm font-bold text-slate-400 dark:text-slate-400">
        Last reviewed: June 2026 · Researched from first-hand accounts of serving and trainee mariners, plus DG Shipping &amp; BIMCO/ICS data. Institutes listed as examples, not endorsements, verify on DG Shipping.
      </div>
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
    <div className="absolute top-0 right-0 p-8 text-[6rem] font-black text-slate-50 dark:text-slate-800 leading-none select-none z-0">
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

export default function MerchantNavyCollegesPage() {
  return (
    <main className="flex-grow flex flex-col bg-[#FAF8FF] dark:bg-[#131026] min-h-screen">
      <PageHeader
        title="Colleges & DG Shipping Approval"
        breadcrumbs={
          <>
            <Link href="/" className="hover:text-orange-600 transition-colors">Home</Link>{" "}
            <span>›</span>
            <Link href="/careers" className="hover:text-orange-600 transition-colors">Careers</Link>{" "}
            <span>›</span>
            <Link href="/careers/merchant-navy" className="hover:text-orange-600 transition-colors">Merchant Navy</Link>{" "}
            <span>›</span>
            <span className="text-orange-600">Colleges</span>
          </>
        }
      />

      <div className="max-w-5xl mx-auto w-full px-6 lg:px-12 pb-24 mt-12">

        <Section number="01" title="The one rule that matters: DG Shipping approval">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-medium">
            Before fees, brochures or campus photos, check one thing: is the <strong>specific course</strong> at that <strong>specific institute</strong> approved by the Directorate General of Shipping (DG Shipping)? Without it, your certificate is not valid for a seafaring career and is not recognised internationally.
          </p>
          <div className="bg-orange-50 dark:bg-orange-950/30 border-l-4 border-orange-500 p-6 rounded-r-xl">
            <p className="text-slate-800 dark:text-slate-300 leading-relaxed font-medium">
              <strong className="font-black text-orange-700 dark:text-orange-300">Approval is granted course-by-course.</strong> An institute can be approved for one programme and not another, so verify <em>both</em> the institute and the exact course, every time. An institute cagey about its approval number or status? Treat that as the answer.
            </p>
          </div>
        </Section>

        <Section number="02" title="The tier map (honest)">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8 font-medium">
            Indian maritime education runs from top-tier to predatory. Roughly:
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-400 font-medium mb-4 italic">
            This is orientation, not endorsement. WhatNow doesn&apos;t rank colleges or take referrals, always confirm current status yourself on DG Shipping.
          </p>

          <div className="overflow-x-auto border border-slate-200/80 dark:border-slate-800 rounded-xl">
            <table className="w-full text-left border-collapse min-w-[640px] bg-white dark:bg-[#17142B]">
              <thead className="bg-slate-50 dark:bg-slate-800/40">
                <tr>
                  <th className="p-4 font-black text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800">Tier</th>
                  <th className="p-4 font-black text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800">What it is</th>
                  <th className="p-4 font-black text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800">Examples</th>
                  <th className="p-4 font-black text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800">The catch</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 font-black text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800">Govt (IMU)</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 font-medium">Indian Maritime University, public, lowest fees, strong brand, merit via IMU CET</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 font-medium">IMU Chennai (flagship), IMU Mumbai / Navi Mumbai, Kolkata, Visakhapatnam, Cochin; TS Chanakya</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 font-medium">Competitive entry; you still arrange your own berth unless sponsored</td>
                </tr>
                <tr>
                  <td className="p-4 font-black text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800">Company-owned</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 font-medium">Academies run by shipping companies that pre-place their own cadets, the safest route to an actual job</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 font-medium">Anglo-Eastern Maritime Academy (Karjat); Samundra / SIMS (Lonavala); Tolani / TMI (Pune); SCI&apos;s training institute</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 font-medium">Selective; often bonded to the sponsoring company</td>
                </tr>
                <tr>
                  <td className="p-4 font-black text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800">Reputed private</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 font-medium">Long-running private institutes with real infrastructure and recruiters</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 font-medium">HIMT, IMI, MANET, AMET, GEIMS, BP Marine, Fleet Management Training Institute, MASSA</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 font-medium">Verify placement reality, not just the brochure</td>
                </tr>
                <tr>
                  <td className="p-4 font-black text-slate-700 dark:text-slate-300">Everyone else</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 font-medium">150+ DG-approved institutes of widely varying quality</td>
                  <td className="p-4 text-slate-500 dark:text-slate-400 font-medium italic">—</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400 font-medium">A seat here is not a job; &quot;100% placement&quot; claims need scrutiny</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section number="03" title="How to verify a college in two minutes">
          <ol className="space-y-4">
            {[
              <>Go to the DG Shipping website (<a href="https://www.dgshipping.gov.in" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline font-bold">dgshipping.gov.in</a>) and open the list of approved Maritime Training Institutes.</>,
              "Find the institute and the exact course (DNS, B.Sc Nautical Science, B.Tech Marine Engineering, GME, ETO, GP Rating), each carries a separate approval number.",
              "Confirm the approval is current, not lapsed, and that intake/seats match what the institute is advertising.",
              "Separately confirm any STCW short-courses you'll need are DG-approved at that centre.",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-4 text-slate-700 dark:text-slate-300 font-medium">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-600 text-white font-black text-sm flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <span className="text-lg leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>

          <div className="bg-orange-50 dark:bg-orange-950/30 border-l-4 border-orange-500 p-6 rounded-r-xl mt-8">
            <p className="text-slate-800 dark:text-slate-300 leading-relaxed font-medium">
              <strong className="font-black text-orange-700 dark:text-orange-300">If an institute is cagey about its approval number or status, treat that as the answer.</strong>
            </p>
          </div>
        </Section>

        <Section number="04" title="Fees, roughly">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-medium">
            Ballpark, varying widely by institute and year. Always confirm exact fees, bond terms and stipend in writing before paying anything.
          </p>
          <ul className="space-y-4">
            {[
              { label: "DNS", detail: "Typically a few lakh for the one-year course (often the cheapest fast route, and loan-eligible because it leads to a B.Sc)." },
              { label: "B.Sc Nautical Science / B.Tech Marine Engineering", detail: "A full multi-year degree's fees; higher total, spread over 3–4 years." },
              { label: "GME", detail: "Roughly ₹3–6 lakh for the one year." },
            ].map(({ label, detail }) => (
              <li key={label} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 font-medium">
                <span className="text-orange-500 font-black mt-0.5 flex-shrink-0">›</span>
                <span><strong className="text-slate-900 dark:text-slate-100">{label}</strong>, {detail}</span>
              </li>
            ))}
          </ul>
          <p className="text-slate-600 dark:text-slate-400 font-medium mt-6 text-base">
            Company-sponsored seats can be subsidised, sometimes with a service bond in return.
          </p>

          <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 md:p-8 mt-10">
            <div className="text-amber-400 font-black text-xs uppercase tracking-widest mb-3">
              The &quot;100% placement&quot; lie
            </div>
            <p className="leading-relaxed font-medium text-slate-200">
              <strong className="text-white">&quot;100% placement&quot; on a low-tier academy&apos;s banner usually means something narrower than a guaranteed sea job.</strong> The number to ask for is onboard cadet placements with named companies, and ideally sponsorship secured before the course. A company-owned academy that pre-places cadets is worth more than a glossy campus that places almost no one.
            </p>
          </div>
        </Section>

        <div className="pt-8 border-t border-slate-200/80 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            <strong className="text-slate-700 dark:text-slate-300">See also:</strong>{" "}
            <Link href="/careers/merchant-navy/entry-routes" className="text-orange-600 hover:underline font-bold">Entry Routes →</Link>{" "}
            ·{" "}
            <Link href="/exams/imu-cet" className="text-orange-600 hover:underline font-bold">IMU CET (how the entrance & counselling work) →</Link>{" "}
            ·{" "}
            <a href="https://www.dgshipping.gov.in" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline font-bold">DG Shipping approved-institute list ↗</a>
          </p>
        </div>
      </div>
    </main>
  );
}
