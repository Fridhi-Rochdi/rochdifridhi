"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import { expertiseIcons } from "@/data/profile";

export function ExpertiseSection() {
  const { dict } = usePortfolio();

  return (
    <section id="expertise" className="border-b border-white/[0.07] py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow={dict.expertiseSection.eyebrow}
          title={dict.expertiseSection.title}
          description={dict.expertiseSection.description}
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {dict.expertise.map(({ title, description, accent }, index) => {
            const Icon = expertiseIcons[index];
            return (
              <Reveal key={title} delay={index * 0.06}>
                <motion.article
                  className="group relative min-h-[250px] overflow-hidden border border-white/[0.08] bg-[#0d1016] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.24)]"
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-br ${accent} opacity-60 transition group-hover:opacity-100`} />
                  <div className="relative z-10">
                    <span className="grid h-12 w-12 place-items-center border border-white/10 bg-white/[0.06] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-8 text-xl font-semibold text-white">{title}</h3>
                    <p className="mt-4 text-sm leading-6 text-white/52">{description}</p>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
