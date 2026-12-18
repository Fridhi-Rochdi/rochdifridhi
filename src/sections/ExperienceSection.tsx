"use client";

import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";

export function ExperienceSection() {
  const { dict } = usePortfolio();

  return (
    <section id="experience" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow={dict.experienceSection.eyebrow}
          title={dict.experienceSection.title}
          description={dict.experienceSection.description}
        />
        <div className="grid gap-8">
          {dict.experiences.map((experience, index) => (
            <Reveal key={experience.company} delay={index * 0.05}>
              <article className="grid gap-6 rounded-xl border-2 border-ink bg-white p-6 shadow-pop transition hover:-translate-y-1 hover:shadow-[10px_10px_0_0_#4fc3f7] md:grid-cols-[0.8fr_1.2fr] md:p-8">
                <div>
                  <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold tracking-[0.12em] text-ink">
                    {experience.period}
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold uppercase tracking-[0.06em] text-ink">{experience.company}</h3>
                  <p className="mt-2 text-sm font-semibold text-ink/70">
                    {experience.role} · {experience.location}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {experience.stack.map((item) => (
                      <span key={item} className="rounded-full border border-ink/30 px-3 py-1 text-[11px] font-semibold text-ink/80">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <ul className="grid content-start gap-3 text-[15px] leading-7 text-ink/85">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-[0.7rem] h-2 w-2 shrink-0 rounded-full bg-ink" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
