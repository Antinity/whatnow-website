"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import ScrollVelocity from "../ui/ScrollVelocity";

const ITEMS: { label: string; href: string }[] = [
  { label: "JEE", href: "/exams/jee-paper3" },
  { label: "NEET", href: "/coming-soon" },
  { label: "UCEED", href: "/exams/uceed" },
  { label: "CLAT", href: "/exams/clat" },
  { label: "NDA", href: "/coming-soon" },
  { label: "NIFT", href: "/exams/nift" },
  { label: "Merchant Navy", href: "/careers/merchant-navy" },
  { label: "Urban Planning", href: "/careers/urban-planning" },
  { label: "Game Design", href: "/coming-soon" },
  { label: "Agriculture", href: "/coming-soon" },
];

export default function Marquee() {
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const marqueeContent = (
    <div className="flex items-center">
      {ITEMS.map((item, index) => (
        <React.Fragment key={index}>
          <Link
            href={item.href}
            className="text-slate-400 dark:text-slate-500 hover:text-[#6C4CEB] dark:hover:text-[#DFD5FF] font-extrabold text-base md:text-lg tracking-widest uppercase whitespace-nowrap transition-colors cursor-pointer px-4 py-1.5 rounded-full hover:bg-[#DFD5FF]/35 dark:hover:bg-white/5 focus-visible:text-[#6C4CEB] focus-visible:outline-none"
          >
            {item.label}
          </Link>
          <span className="mx-6 md:mx-10 w-2 h-2 rounded-full bg-[#FCD34D] shrink-0" />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      className="relative w-full overflow-hidden bg-white dark:bg-[#0E0C1D] border-y border-slate-100 dark:border-slate-800/70 py-4 lg:py-5 flex items-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-white dark:from-[#0E0C1D] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-white dark:from-[#0E0C1D] to-transparent z-10 pointer-events-none" />

      <ScrollVelocity
        texts={[marqueeContent]}
        velocity={45}
        damping={50}
        stiffness={400}
        numCopies={8}
        scrollerClassName="scroller"
        paused={hovered || reducedMotion}
      />
    </div>
  );
}
