"use client";

import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";

export function ExperienceSection() {
  const { dict } = usePortfolio();

  return (
    <section id="experience" className="relative border-b border-white/[0.07] py-20 sm:py-24">
      <div className="site-grid pointer-events-none absolute inset-0 opacity-35" />
      <Container className="relative z-10">
        <SectionHeader
          eyebrow={dict.experienceSection.eyebrow}
          title={dict.experienceSection.title}
          description={dict.experienceSection.description}
        />
        <div className="relative">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-blue-400 via-white/20 to-transparent md:block" />
          <div className="grid gap-5">
            {dict.experiences.map((experience, index) => (
              <Reveal key={experience.company} delay={index * 0.05}>
                <article className="relative grid gap-5 border border-white/[0.08] bg-[#0b0e13]/88 p-5 backdrop-blur md:ml-12 md:grid-cols-[0.72fr_1.28fr] md:p-6">
                  <span className="absolute -left-[47px] top-6 hidden h-8 w-8 place-items-center border border-blue-400/30 bg-blue-500/15 text-blue-200 md:grid">
                    <BriefcaseBusiness className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-xs uppercase text-mint">{experience.period}</div>
                    <h3 className="mt-3 text-2xl font-semibold text-white">{experience.company}</h3>
                    <p className="mt-2 text-sm text-white/55">
                      {experience.role} · {experience.location}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {experience.stack.map((item) => (
                        <span key={item} className="border border-white/10 bg-white/[0.035] px-2.5 py-1 font-mono text-[10px] uppercase text-white/48">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ul className="grid gap-3 text-sm leading-6 text-white/56">
                    {experience.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-mint" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
