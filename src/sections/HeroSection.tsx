"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Github, Linkedin, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { CvDownloadModal } from "@/components/CvDownloadModal";
import { Wave } from "@/components/Wave";
import { usePortfolio } from "@/components/PortfolioProvider";
import { profile } from "@/data/profile";

export function HeroSection() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const { dict } = usePortfolio();
  const words = dict.expertise.map((item) => item.title);

  useEffect(() => {
    const timer = window.setInterval(() => setWordIndex((index) => (index + 1) % words.length), 2600);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <section id="home" className="relative bg-accent pt-[84px]">
      <Container className="relative grid items-center gap-12 pb-6 pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:pt-20">
        <div className="text-center lg:text-start">
          <motion.p
            className="mx-auto max-w-2xl text-sm font-semibold leading-7 tracking-[0.12em] text-ink sm:text-base lg:mx-0"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {dict.hero.eyebrow} · {dict.hero.location}
          </motion.p>

          <motion.h1
            className="mt-6 text-4xl font-extrabold uppercase leading-[1.05] tracking-[0.04em] text-ink sm:text-6xl xl:text-7xl"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            {profile.name}
          </motion.h1>

          <div className="relative mt-5 h-[4.5rem] overflow-hidden sm:h-24" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={words[wordIndex]}
                className="marker absolute inset-x-0 text-3xl leading-[1.3] text-ink sm:text-5xl lg:text-start"
                initial={{ y: "100%", opacity: 0, rotate: -2 }}
                animate={{ y: 0, opacity: 1, rotate: -2 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {words[wordIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            className="mx-auto mt-4 max-w-xl text-base leading-8 text-ink/85 lg:mx-0"
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {dict.hero.headline}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a
              href="#contact"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-ink px-8 text-sm font-bold tracking-[0.12em] text-white shadow-[4px_4px_0_0_rgba(255,255,255,0.9)] transition hover:-translate-y-1 hover:text-accent"
            >
              {dict.actions.contact}
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border-2 border-ink px-8 text-sm font-bold tracking-[0.12em] text-ink transition hover:bg-ink hover:text-accent"
            >
              {dict.actions.viewProjects}
            </a>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm font-semibold text-ink lg:justify-start">
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline">
              <Github className="h-5 w-5" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline">
              <Linkedin className="h-5 w-5" /> LinkedIn
            </a>
            <button type="button" onClick={() => setIsCvModalOpen(true)} className="inline-flex items-center gap-2 hover:underline">
              <Download className="h-5 w-5" /> {dict.actions.downloadCv}
            </button>
          </div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[380px]"
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-ink" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border-[3px] border-ink bg-white">
            <Image
              src={profile.heroImage}
              alt={profile.name}
              fill
              priority
              sizes="(min-width: 1024px) 380px, 80vw"
              className="object-cover object-top"
            />
          </div>
          <span className="sticker wiggle absolute -left-4 top-8 text-lg sm:-left-10 sm:text-2xl">{dict.shortRole}</span>
          <span className="absolute -bottom-6 right-2 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-2 text-xs font-bold tracking-[0.1em] text-ink">
            <MapPin className="h-4 w-4" />
            {dict.hero.location}
          </span>
        </motion.div>
      </Container>
      <Wave background="#4fc3f7" fill="#ffffff" />
      <CvDownloadModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </section>
  );
}
