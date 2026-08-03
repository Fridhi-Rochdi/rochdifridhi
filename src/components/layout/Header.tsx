"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Globe2, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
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
  const { dict, language, setLanguage, theme, toggleTheme } = usePortfolio();

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#06070a]/82 backdrop-blur-xl"
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <Container className="flex h-[74px] items-center justify-between">
          <a href="#home" aria-label={`${profile.name}, ${dict.nav.home}`}>
            <RochdiLogo />
          </a>

        <nav className="hidden items-center border border-white/[0.08] bg-white/[0.025] p-1.5 font-mono text-xs text-white/58 lg:flex">
          {navLinks.map(([key, href]) => (
            <a key={key} href={href} className="theme-nav-link px-3.5 py-2 transition hover:bg-white/[0.07] hover:text-white">
              {dict.nav[key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center border border-white/10 bg-white/[0.025] p-1 md:flex">
            <Globe2 className="mx-2 h-4 w-4 text-white/42" />
            {languages.map((item) => (
              <button
                key={item}
                type="button"
                className={`px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase transition ${
                  item === language ? "bg-white text-black" : "theme-nav-link text-white/48 hover:bg-white/[0.06] hover:text-white"
                }`}
                onClick={() => setLanguage(item)}
                title={dict.languageLabel}
              >
                {languageLabels[item]}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="theme-secondary-action grid h-10 w-10 shrink-0 place-items-center border border-white/10 bg-white/[0.035] text-white/70 transition hover:text-white"
            aria-label={theme === "dark" ? dict.actions.themeLight : dict.actions.themeDark}
            title={theme === "dark" ? dict.actions.themeLight : dict.actions.themeDark}
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            className="theme-secondary-action hidden items-center gap-2 border border-white/12 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold uppercase text-white transition hover:bg-white/[0.08] md:inline-flex"
            onClick={() => setIsCvModalOpen(true)}
          >
            <Download className="h-4 w-4" />
            CV
          </button>
          <a
            href="#contact"
            className="hidden items-center gap-2 bg-white px-4 py-2.5 font-mono text-xs font-semibold uppercase text-black transition hover:bg-mint sm:inline-flex"
          >
            {dict.actions.contact}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 shrink-0 place-items-center border border-white/10 text-white lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isOpen ? (
          <motion.nav
            className="border-t border-white/[0.07] bg-[#080a0e] px-5 py-5 lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="mx-auto grid max-w-7xl gap-1 font-mono">
              <div className="mb-3 flex items-center border border-white/10 bg-white/[0.025] p-1 md:hidden">
                {languages.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`flex-1 px-3 py-2 text-xs font-semibold uppercase transition ${
                      item === language ? "bg-white text-black" : "theme-nav-link text-white/52 hover:bg-white/[0.06] hover:text-white"
                    }`}
                    onClick={() => setLanguage(item)}
                  >
                    {languageLabels[item]}
                  </button>
                ))}
              </div>
              {navLinks.map(([key, href]) => (
                <a
                  key={key}
                  href={href}
                  className="theme-nav-link px-4 py-3 text-sm text-white/72 hover:bg-white/[0.05] hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {dict.nav[key]}
                </a>
              ))}
              <button
                type="button"
                className="mt-2 px-4 py-3 text-left text-sm text-mint hover:bg-white/[0.05]"
                onClick={() => {
                  setIsOpen(false);
                  setIsCvModalOpen(true);
                }}
              >
                {dict.actions.downloadCv}
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
      </motion.header>
      <CvDownloadModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </>
  );
}
