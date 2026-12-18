"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Wave } from "@/components/Wave";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import { expertiseIcons } from "@/data/profile";

export function ExpertiseSection() {
  const { dict } = usePortfolio();

  return (
    <section id="expertise" className="bg-accent">
      <Wave background="#ffffff" fill="#4fc3f7" />
      <Container className="py-12 sm:py-16">
        <SectionHeader
          tone="accent"
          eyebrow={dict.expertiseSection.eyebrow}
          title={dict.expertiseSection.title}
          description={dict.expertiseSection.description}
        />
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {dict.expertise.map(({ title, description }, index) => {
            const Icon = expertiseIcons[index];
            return (
              <Reveal key={title} delay={index * 0.06} className="flex flex-col items-center text-center">
                <h3 className="marker min-h-[4.5rem] text-2xl leading-tight text-ink">{title}</h3>
                <motion.article
                  className="mt-4 flex w-full flex-1 flex-col items-center rounded-lg border-2 border-ink px-6 py-7"
                  whileHover={{ y: -6, boxShadow: "6px 6px 0 0 #111111" }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-5 text-[15px] leading-7 text-ink">{description}</p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </Container>
      <Wave background="#4fc3f7" fill="#ffffff" />
    </section>
  );
}
