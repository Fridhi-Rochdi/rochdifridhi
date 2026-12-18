"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { CvDownloadModal } from "@/components/CvDownloadModal";
import { RochdiLogo } from "@/components/RochdiLogo";
import { usePortfolio } from "@/components/PortfolioProvider";
import { languages, navLinks, profile, type Language } from "@/data/profile";

const languageLabels: Record<Language, string> = {
  fr: "FR",
  en: "EN",
  ar: "AR"
};

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { dict, language, setLanguage } = usePortfolio();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const languageSwitch = (
    <div className="flex items-center gap-1 rounded-full border-2 border-ink p-1">
      {languages.map((item) => (
        <button
          key={item}
          type="button"
          className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] transition ${
            item === language ? "bg-ink text-accent" : "text-ink hover:bg-ink/10"
          }`}
          onClick={() => setLanguage(item)}
          title={dict.languageLabel}
        >
          {languageLabels[item]}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-accent transition-shadow duration-300 ${
          scrolled ? "shadow-[0_6px_0_0_rgba(17,17,17,0.9)]" : ""
        }`}
      >
        <Container className="flex h-[84px] items-center justify-between gap-4">
          <a href="#home" aria-label={`${profile.name}, ${dict.nav.home}`}>
            <RochdiLogo />
          </a>

          <nav className="hidden items-center gap-1 xl:flex">
            {navLinks.map(([key, href]) => (
              <a
                key={key}
                href={href}
                className="rounded-full px-3 py-2 text-[13px] font-semibold tracking-[0.1em] text-ink transition hover:bg-ink hover:text-accent"
              >
                {dict.nav[key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:block">{languageSwitch}</div>
            <button
              type="button"
              className="hidden items-center gap-2 rounded-full border-2 border-ink px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-ink transition hover:bg-ink hover:text-accent md:inline-flex"
              onClick={() => setIsCvModalOpen(true)}
            >
              <Download className="h-4 w-4" />
              CV
            </button>
            <a
              href="#contact"
              className="hidden rounded-full bg-ink px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-white transition hover:-translate-y-0.5 hover:text-accent sm:inline-flex"
            >
              {dict.actions.contact}
            </a>
            <button
              type="button"
              className="grid h-11 w-11 shrink-0 place-items-center text-ink xl:hidden"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((value) => !value)}
            >
              {isOpen ? <X className="h-8 w-8" strokeWidth={2.5} /> : <Menu className="h-8 w-8" strokeWidth={2.5} />}
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {isOpen ? (
            <motion.nav
              className="overflow-hidden border-t-2 border-ink bg-accent xl:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="mx-auto grid max-w-7xl gap-1 px-5 py-6 text-center">
                <div className="mx-auto mb-4 md:hidden">{languageSwitch}</div>
                {navLinks.map(([key, href]) => (
                  <a
                    key={key}
                    href={href}
                    className="py-2.5 text-lg font-extrabold uppercase tracking-[0.14em] text-ink hover:underline"
                    onClick={() => setIsOpen(false)}
                  >
                    {dict.nav[key]}
                  </a>
                ))}
                <button
                  type="button"
                  className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-accent"
                  onClick={() => {
                    setIsOpen(false);
                    setIsCvModalOpen(true);
                  }}
                >
                  <Download className="h-4 w-4" />
                  {dict.actions.downloadCv}
                </button>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
      <CvDownloadModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </>
  );
}
