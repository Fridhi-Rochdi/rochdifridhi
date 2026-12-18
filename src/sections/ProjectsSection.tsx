"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";

export function ProjectsSection() {
  const { dict } = usePortfolio();

  return (
    <section id="projects" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow={dict.projectsSection.eyebrow}
          title={dict.projectsSection.title}
          description={dict.projectsSection.description}
        />
        <div className="grid gap-8 md:grid-cols-2">
          {dict.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.05} className="h-full">
              <motion.article
                className="group flex h-full flex-col overflow-hidden rounded-xl border-2 border-ink bg-white"
                whileHover={{ y: -6, boxShadow: "8px 8px 0 0 #111111" }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between gap-4 border-b-2 border-ink bg-accent px-6 py-4">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink">{project.source}</span>
                  <span className="marker text-2xl text-ink/80">#{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-extrabold uppercase tracking-[0.06em] text-ink">{project.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-ink/60">{project.category}</p>
                  <p className="mt-4 flex-1 text-[15px] leading-7 text-ink/85">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-white">
                        {item}
                      </span>
                    ))}
                  </div>
                  {"url" in project ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink px-5 py-2 text-xs font-bold tracking-[0.12em] text-ink transition hover:bg-ink hover:text-accent"
                    >
                      {dict.actions.openGithub}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
