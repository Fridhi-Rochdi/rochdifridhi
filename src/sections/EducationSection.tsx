"use client";

import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import { achievementIcons, educationIcons } from "@/data/profile";

export function EducationSection() {
  const { dict } = usePortfolio();

  return (
    <section id="education" className="border-b border-white/[0.07] py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow={dict.educationSection.eyebrow}
          title={dict.educationSection.title}
          description={dict.educationSection.description}
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="grid gap-4">
            {dict.education.map((item, index) => {
              const Icon = educationIcons[index];
              return (
                <Reveal key={item.school} delay={index * 0.05}>
                  <article className="border border-white/[0.08] bg-[#0d1016] p-6">
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center border border-white/10 bg-white/[0.05] text-mint">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-xs uppercase text-white/38">{item.period}</p>
                        <h3 className="mt-2 text-xl font-semibold text-white">{item.school}</h3>
                        <p className="mt-2 text-sm text-white/55">{item.title}</p>
                        <p className="mt-2 text-sm text-white/38">{item.place}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="grid gap-4">
            {dict.achievements.map((item, index) => {
              const Icon = achievementIcons[index];
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <article className="border border-white/[0.08] bg-[#0d1016] p-6">
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center border border-white/10 bg-white/[0.05] text-blue-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-xs uppercase text-white/38">{item.period}</p>
                        <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm text-mint">{item.result}</p>
                      </div>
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
