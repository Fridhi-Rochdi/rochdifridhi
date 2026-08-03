"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, FolderGit2 } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";

export function ProjectsSection() {
  const { dict } = usePortfolio();

  return (
    <section id="projects" className="relative border-b border-white/[0.07] py-20 sm:py-24">
      <div className="site-grid pointer-events-none absolute inset-0 opacity-35" />
      <Container className="relative z-10">
        <SectionHeader
          eyebrow={dict.projectsSection.eyebrow}
          title={dict.projectsSection.title}
          description={dict.projectsSection.description}
        />
        <div className="relative">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-mint via-white/20 to-transparent md:block" />
          <div className="grid gap-5">
            {dict.projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.05}>
                <motion.article
                  className="relative grid gap-5 border border-white/[0.08] bg-[#0b0e13]/88 p-5 backdrop-blur transition-colors md:ml-12 md:grid-cols-[0.72fr_1.28fr] md:p-6"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="absolute -left-[47px] top-6 hidden h-8 w-8 place-items-center border border-mint/30 bg-mint/12 text-mint md:grid">
                    <FolderGit2 className="h-4 w-4" />
                  </span>

                  <div>
                    <div className="font-mono text-xs uppercase text-mint">{project.source}</div>
                    <h3 className="mt-3 text-2xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-2 text-sm text-white/55">{project.category}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="border border-white/10 bg-white/[0.035] px-2.5 py-1 font-mono text-[10px] uppercase text-white/48"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid content-start gap-4">
                    <ul className="grid gap-3 text-sm leading-6 text-white/56">
                      <li className="flex gap-3">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-mint" />
                        <span>{project.description}</span>
                      </li>
                    </ul>

                    {"url" in project ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-2 border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/70 transition hover:border-mint/50 hover:text-white"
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
        </div>
      </Container>
    </section>
  );
}
