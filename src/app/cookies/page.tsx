"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CookiesRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/privacy#cookies");
  }, [router]);

  return (
    <main className="flex-grow bg-white dark:bg-[#0E0C1D] flex items-center justify-center py-20 px-6">
      <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold">
        Redirecting to{" "}
        <a href="/privacy#cookies" className="text-[#6C4CEB] underline">
          Privacy Policy, Cookies section
        </a>
        …
      </p>
    </main>
  );
}
