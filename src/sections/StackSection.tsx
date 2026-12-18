"use client";

import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";

export function StackSection() {
  const { dict } = usePortfolio();
  const marqueeItems = dict.skillGroups.flatMap((group) => group.items);

  return (
    <section id="stack" className="overflow-hidden bg-white py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow={dict.stackSection.eyebrow}
          title={dict.stackSection.title}
          description={dict.stackSection.description}
        />
        <Reveal>
          <div className="mx-auto max-w-5xl rounded-2xl bg-accent px-6 py-12 text-center sm:px-12">
            <div className="grid gap-8">
              {dict.skillGroups.map((group) => (
                <div key={group.label}>
                  <h3 className="marker text-2xl text-ink sm:text-3xl">{group.label}</h3>
                  <p className="mt-3 text-lg font-extrabold uppercase leading-relaxed tracking-[0.06em] sm:text-xl">
                    {group.items.map((item, index) => (
                      <span key={item} className={index % 2 === 0 ? "text-white [text-shadow:1px_1px_0_#111111] sm:[text-shadow:2px_2px_0_#111111]" : "text-ink"}>
                        {item}
                        {index < group.items.length - 1 ? " " : ""}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
      <div className="mt-16 -rotate-1 bg-ink py-4">
        <div className="marquee flex w-max gap-8 whitespace-nowrap text-sm font-bold uppercase tracking-[0.2em] text-accent">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-8">
              {item}
              <span className="text-white">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
