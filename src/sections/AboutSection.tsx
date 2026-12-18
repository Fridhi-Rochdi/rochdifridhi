"use client";

import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import { profile } from "@/data/profile";

export function AboutSection() {
  const { dict } = usePortfolio();
  const sentences = dict.hero.summary.split(/(?<=[.!?])\s+/).filter(Boolean);

  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="relative mx-auto w-full max-w-[320px]">
          <div className="relative aspect-square overflow-hidden rounded-full border-[3px] border-ink bg-accent">
            <Image src={profile.photo} alt={profile.name} fill sizes="320px" className="object-cover object-[50%_25%]" />
          </div>
          <span className="sticker absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-xl">Hello !</span>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="text-2xl font-extrabold uppercase tracking-[0.08em] text-ink sm:text-3xl">{profile.name}</h2>
          <p className="mt-2 text-base font-semibold tracking-[0.1em] text-ink/70">{dict.role}</p>
          <div className="mt-6 grid gap-4 text-[15px] leading-7 text-ink/85">
            {sentences.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {dict.metrics.map(({ value, label }) => (
              <li key={label} className="flex items-baseline gap-3">
                <span className="marker text-xl text-ink">{value}</span>
                <span className="text-sm text-ink/70">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
