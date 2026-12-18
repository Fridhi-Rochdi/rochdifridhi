"use client";

import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import { achievementIcons, educationIcons } from "@/data/profile";

export function EducationSection() {
  const { dict } = usePortfolio();

  return (
    <section id="education" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow={dict.educationSection.eyebrow}
          title={dict.educationSection.title}
          description={dict.educationSection.description}
        />
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="grid content-start gap-8">
            {dict.education.map((item, index) => {
              const Icon = educationIcons[index];
              return (
                <Reveal key={item.school} delay={index * 0.05}>
                  <article className="flex items-start gap-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-ink">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/55">{item.period}</p>
                      <h3 className="mt-2 text-lg font-extrabold text-ink underline decoration-accent decoration-4 underline-offset-[6px]">
                        {item.school}
                      </h3>
                      <p className="mt-3 text-[15px] leading-7 text-ink/85">{item.title}</p>
                      <p className="mt-1 text-sm text-ink/55">{item.place}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="grid content-start gap-8">
            {dict.achievements.map((item, index) => {
              const Icon = achievementIcons[index];
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <article className="flex items-start gap-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/55">{item.period}</p>
                      <h3 className="mt-2 text-lg font-extrabold text-ink underline decoration-accent decoration-4 underline-offset-[6px]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-7 text-ink/85">{item.result}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
