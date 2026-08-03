"use client";

import { usePortfolio } from "@/components/PortfolioProvider";
import { profile } from "@/data/profile";

export function RochdiLogo() {
  const { dict } = usePortfolio();

  return (
    <span className="inline-flex items-center gap-3" aria-label={profile.name}>
      <span className="grid h-10 w-10 place-items-center border border-white/14 bg-white text-sm font-black text-black shadow-[0_0_40px_rgba(49,112,255,0.22)]">
        R
      </span>
      <span className="leading-none">
        <span className="block text-sm font-semibold text-white">{profile.name}</span>
        <span className="mt-1 block font-mono text-[10px] uppercase text-white/42">{dict.shortRole}</span>
      </span>
    </span>
  );
}
