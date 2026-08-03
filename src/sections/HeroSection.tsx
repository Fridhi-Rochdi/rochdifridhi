"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, Github, Linkedin } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/Container";
import { CvDownloadModal } from "@/components/CvDownloadModal";
import { HeroConsole } from "@/components/animations/HeroConsole";
import { usePortfolio } from "@/components/PortfolioProvider";
import { profile } from "@/data/profile";

export function HeroSection() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const { dict } = usePortfolio();

  return (
    <section id="home" className="relative overflow-hidden border-b border-white/[0.07] pb-16 pt-32 sm:pt-36 lg:pb-20">
      <div className="site-grid absolute inset-0" />
      <div className="hero-light absolute inset-0" />
      <div className="system-noise pointer-events-none absolute inset-0 opacity-60" />

      <Container className="relative z-10">
        <div className="grid min-w-0 items-center gap-14 lg:grid-cols-[0.93fr_1.07fr] lg:gap-10 xl:gap-16">
          <div className="min-w-0">
            <motion.div
              className="mb-6 inline-flex items-center gap-2 border-l-2 border-mint bg-white/[0.04] px-3.5 py-2 font-mono text-xs font-medium uppercase text-white/72 backdrop-blur"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-blue-300">{"//"}</span>
              {dict.hero.eyebrow}
            </motion.div>

            <motion.h1
              className="max-w-3xl break-words text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-6xl xl:text-7xl"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {profile.name}{" "}
              <span className="bg-gradient-to-r from-blue-400 via-violet-300 to-mint bg-clip-text text-transparent">
                {dict.role}
              </span>
            </motion.h1>

            <motion.p
              className="mt-7 max-w-xl text-base leading-7 text-white/58 sm:text-lg sm:leading-8"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.17 }}
            >
              {dict.hero.headline} {dict.hero.summary}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-blue-500 px-6 font-mono text-xs font-semibold uppercase text-white shadow-[0_16px_45px_rgba(59,130,246,0.28)] transition hover:bg-blue-400"
              >
                {dict.actions.viewProjects}
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                className="theme-secondary-action inline-flex min-h-12 items-center justify-center gap-2 border border-white/12 bg-white/[0.04] px-6 font-mono text-xs font-semibold uppercase text-white transition hover:bg-white/[0.08]"
                onClick={() => setIsCvModalOpen(true)}
              >
                <Download className="h-4 w-4" />
                {dict.actions.downloadCv}
              </button>
            </motion.div>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
            >
              <a href={profile.github} target="_blank" rel="noreferrer" className="theme-secondary-action inline-flex items-center gap-2 border border-white/10 bg-white/[0.035] px-3 py-2 font-mono text-xs text-white/55 transition hover:text-white">
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="theme-secondary-action inline-flex items-center gap-2 border border-white/10 bg-white/[0.035] px-3 py-2 font-mono text-xs text-white/55 transition hover:text-white">
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <span className="theme-secondary-action inline-flex items-center gap-2 border border-white/10 bg-white/[0.035] px-3 py-2 font-mono text-xs text-white/55">
                <CheckCircle2 className="h-4 w-4 text-mint" />
                {dict.hero.location}
              </span>
            </motion.div>
          </div>

          <div className="relative min-w-0">
            <motion.div
              className="relative z-20 mx-auto mb-5 w-[154px] border border-white/12 bg-[#0d1016] p-2 shadow-[0_30px_70px_rgba(0,0,0,0.45)] lg:absolute lg:-left-6 lg:-top-8 lg:mb-0 xl:-left-10"
              initial={false}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative aspect-square overflow-hidden border border-white/10 bg-white/[0.04]">
                <Image src={profile.heroImage} alt={profile.name} fill priority sizes="154px" className="object-cover" />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[10px] uppercase text-white/48">
                <span>Rochdi</span>
                <span className="h-1.5 w-1.5 bg-mint shadow-[0_0_12px_rgba(72,224,173,0.8)]" />
              </div>
            </motion.div>
            <HeroConsole />
          </div>
        </div>

        <motion.div
          className="mt-14 grid border-y border-white/[0.08] sm:grid-cols-4"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          {dict.metrics.map(({ value, label }, index) => (
            <div key={label} className={`flex flex-col justify-center gap-1 px-5 py-5 font-mono ${index < dict.metrics.length - 1 ? "border-b border-white/[0.08] sm:border-b-0 sm:border-r" : ""}`}>
              <span className="text-xl font-semibold text-white">{value}</span>
              <span className="text-xs uppercase text-white/38">{label}</span>
            </div>
          ))}
        </motion.div>
      </Container>
      <CvDownloadModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </section>
  );
}
