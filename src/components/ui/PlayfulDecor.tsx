"use client";

import React from "react";

/**
 * 12-petal scalloped/sunburst shape used across cards, icon badges, and accents.
 */
export function ScallopedBadge({
  children,
  className = "w-16 h-16",
  fill = "#FFF8EB",
}: {
  children?: React.ReactNode;
  className?: string;
  fill?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xs" aria-hidden="true">
        <path
          d="M50 3 C55 3 58 10 63 12 C68 13 73 8 78 12 C82 15 80 23 84 27 C88 31 95 29 97 34 C99 39 92 44 93 50 C92 56 99 61 97 66 C95 71 88 69 84 73 C80 77 82 85 78 88 C73 92 68 87 63 88 C58 90 55 97 50 97 C45 97 42 90 37 88 C32 87 27 92 22 88 C18 85 20 77 16 73 C12 69 5 71 3 66 C1 61 8 56 7 50 C8 44 1 39 3 34 C5 29 12 31 16 27 C20 23 18 15 22 12 C27 8 32 13 37 12 C42 10 45 3 50 3 Z"
          fill={fill}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
}

/**
 * Hand-drawn wavy underline matching the hero & section script accents.
 */
export function SquiggleUnderline({
  color = "#DFD5FF",
  className = "w-full h-3",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 18"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 11 C22 4, 38 15, 58 8 C78 2, 96 15, 118 8 C134 3, 146 11, 157 6"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn yellow oval highlight loop drawn around script words ("enjoyable", "honest", etc.).
 */
export function OvalHighlightLoop({
  color = "#FCD34D",
  className = "w-full h-full",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 84"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M16 44 C14 17, 68 7, 128 10 C186 13, 211 28, 206 48 C201 68, 150 76, 92 73 C36 70, 8 56, 24 31 C34 15, 86 10, 146 15"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Curly hand-drawn arrow pointing toward the hero focal elements.
 */
export function DoodleArrow({ className = "w-14 h-14 text-slate-800 dark:text-slate-200" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <path
        d="M14 12 C8 34, 24 50, 36 42 C46 35, 34 23, 26 32 C18 41, 34 62, 64 58"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M55 50 L66 58 L56 67"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Concentric circular rings used on cards & hero backgrounds.
 */
export function ConcentricRings({ className = "w-32 h-32 text-[#6C4CEB]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      {[12, 22, 32, 42, 52].map((r) => (
        <circle
          key={r}
          cx="60"
          cy="60"
          r={r}
          stroke="currentColor"
          strokeWidth="3.5"
        />
      ))}
    </svg>
  );
}

/**
 * Organic squiggle/blob wave graphic (like the lavender/white shapes on feature cards).
 */
export function WaveBlobPattern({
  color = "#DFD5FF",
  className = "w-36 h-24",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 180 100" fill="none" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <path
        d="M18 68 C20 38, 42 18, 56 36 C68 52, 50 74, 68 78 C86 82, 92 22, 112 28 C130 34, 108 78, 128 80 C148 82, 148 26, 168 38"
        stroke={color}
        strokeWidth="28"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Clean 5x5 dot grid pattern.
 */
export function DotGridPattern({ className = "w-24 h-24 text-white/60" }: { className?: string }) {
  const dots = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      dots.push(<circle key={`${row}-${col}`} cx={10 + col * 20} cy={10 + row * 20} r="4.2" fill="currentColor" />);
    }
  }
  return (
    <svg viewBox="0 0 100 100" fill="none" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      {dots}
    </svg>
  );
}

/**
 * Circular stamp badge on the hero ("WhatNow • Free Guides •").
 */
export function CircularStampBadge({
  label = "WHATNOW • HONEST GUIDES • ",
  className = "w-24 h-24",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
        <defs>
          <path
            id="whatnow-stamp-circle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle cx="60" cy="60" r="56" className="fill-white dark:fill-[#17142B] stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />
        <text className="fill-slate-700 dark:fill-slate-200 text-[9.5px] font-extrabold uppercase tracking-[0.2em]">
          <textPath href="#whatnow-stamp-circle" startOffset="0%">
            {label}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <ScallopedBadge className="w-10 h-10" fill="#FCD34D">
          <span className="text-[11px] font-black text-[#18181B]">WN</span>
        </ScallopedBadge>
      </div>
    </div>
  );
}

/**
 * Signature circular diagonal arrow badge with kinetic dual-arrow fly-through on hover.
 */
export function PillArrowCircle({
  variant = "on-purple",
}: {
  variant?: "on-purple" | "on-light" | "on-yellow";
}) {
  const styles = {
    "on-purple":
      "bg-white text-[#6C4CEB] group-hover:bg-[#FCD34D] group-hover:text-[#18181B]",
    "on-light":
      "bg-[#6C4CEB] text-white group-hover:bg-[#18181B] group-hover:text-[#FCD34D] dark:group-hover:bg-[#FCD34D] dark:group-hover:text-[#18181B]",
    "on-yellow":
      "bg-[#18181B] text-[#FCD34D] group-hover:bg-[#6C4CEB] group-hover:text-white",
  };
  return (
    <span
      className={`relative overflow-hidden inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-colors duration-300 ${styles[variant]}`}
      aria-hidden="true"
    >
      {/* Primary arrow: glides out top-right on hover */}
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        fill="none"
        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
      >
        <path
          d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {/* Incoming arrow: glides in from bottom-left on hover */}
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        fill="none"
        className="absolute -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
      >
        <path
          d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
