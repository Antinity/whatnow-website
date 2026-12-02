"use client";

import React, { ButtonHTMLAttributes } from "react";
import { PillArrowCircle } from "./PlayfulDecor";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "yellow";
  icon?: React.ReactNode;
  showArrowCircle?: boolean;
}

export function Button({
  children,
  variant = "primary",
  icon,
  showArrowCircle = true,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "group relative inline-flex items-center justify-center gap-3 rounded-full pl-6 pr-2 py-2 font-extrabold text-sm tracking-[-0.01em] whitespace-nowrap cursor-pointer select-none transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]";

  const variants = {
    primary:
      "bg-[#6C4CEB] text-white border-2 border-[#18181B] dark:border-[#DFD5FF]/70 shadow-[0_4px_0_#18181B] dark:shadow-[0_4px_0_#DFD5FF] hover:-translate-y-0.5 hover:bg-[#5B3CE0] hover:shadow-[0_6px_0_#18181B] dark:hover:shadow-[0_6px_0_#DFD5FF] active:translate-y-0.5 active:shadow-[0_1px_0_#18181B]",
    outline:
      "bg-[#FAF8FF] dark:bg-[#17142B] text-[#18181B] dark:text-[#F4F3FF] border-2 border-[#18181B] dark:border-slate-400 shadow-[0_4px_0_#18181B] dark:shadow-[0_4px_0_#6C4CEB] hover:-translate-y-0.5 hover:bg-[#DFD5FF] dark:hover:bg-[#6C4CEB]/30 hover:shadow-[0_6px_0_#18181B] dark:hover:shadow-[0_6px_0_#6C4CEB] active:translate-y-0.5 active:shadow-[0_1px_0_#18181B]",
    yellow:
      "bg-[#FCD34D] text-[#18181B] border-2 border-[#18181B] shadow-[0_4px_0_#18181B] hover:-translate-y-0.5 hover:bg-[#FBBF24] hover:shadow-[0_6px_0_#18181B] active:translate-y-0.5 active:shadow-[0_1px_0_#18181B]",
  };

  const circleVariant =
    variant === "primary"
      ? "on-purple"
      : variant === "yellow"
      ? "on-yellow"
      : "on-light";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-3">
        <span>{children}</span>
        {icon ? (
          <span className="inline-flex shrink-0">{icon}</span>
        ) : showArrowCircle ? (
          <PillArrowCircle variant={circleVariant} />
        ) : null}
      </span>
    </button>
  );
}

export default Button;
