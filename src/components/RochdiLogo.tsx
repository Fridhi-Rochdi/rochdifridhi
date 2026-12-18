"use client";

import { usePortfolio } from "@/components/PortfolioProvider";
import { profile } from "@/data/profile";

export function RochdiLogo({ size = "md", withText = true }: { size?: "md" | "lg"; withText?: boolean }) {
  const { dict } = usePortfolio();
  const badge = size === "lg" ? "h-24 w-24 text-3xl" : "h-14 w-14 text-xl";

  return (
    <span className="inline-flex items-center gap-3" aria-label={profile.name}>
      <span className={`grid ${badge} shrink-0 place-items-center rounded-full bg-ink leading-none text-white`}>
        <span className="marker -rotate-6">
          R<span className="text-accent">F</span>
        </span>
      </span>
      {withText ? (
        <span className="hidden leading-none sm:block">
          <span className="block text-sm font-extrabold uppercase tracking-[0.12em] text-ink">{profile.name}</span>
          <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/60">{dict.shortRole}</span>
        </span>
      ) : null}
    </span>
  );
}
