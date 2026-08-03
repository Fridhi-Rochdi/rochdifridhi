"use client";

import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import { skillGroupIcons } from "@/data/profile";

export function StackSection() {
  const { dict } = usePortfolio();
  const marqueeItems = dict.skillGroups.flatMap((group) => group.items);

  return (
    <section id="stack" className="overflow-hidden border-b border-white/[0.07] py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow={dict.stackSection.eyebrow}
          title={dict.stackSection.title}
          description={dict.stackSection.description}
        />
        <div className="grid gap-4 lg:grid-cols-4">
          {dict.skillGroups.map((group, index) => {
            const Icon = skillGroupIcons[index];
            return (
              <Reveal key={group.label} delay={index * 0.05}>
                <article className="h-full border border-white/[0.08] bg-[#0d1016] p-5">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center border border-white/10 bg-white/[0.05] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-white">{group.label}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="border border-white/10 bg-white/[0.035] px-2.5 py-1.5 font-mono text-[10px] uppercase text-white/52">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
      <div className="mt-12 border-y border-white/[0.08] bg-white/[0.02] py-4">
        <div className="marquee flex w-[200%] gap-3 font-mono text-xs uppercase text-white/36">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="border border-white/10 bg-white/[0.035] px-4 py-2">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
