"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle, MessageSquareText } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";

export function FaqSection() {
  const { dict } = usePortfolio();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative overflow-hidden border-b border-white/[0.07] py-20 sm:py-24">
      <div className="site-grid pointer-events-none absolute inset-0 opacity-30" />
      <Container className="relative z-10">
        <SectionHeader
          eyebrow={dict.faqSection.eyebrow}
          title={dict.faqSection.title}
          description={dict.faqSection.description}
        />

        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <Reveal>
            <aside className="h-full border border-white/[0.08] bg-[#0d1016]/90 p-6">
              <span className="grid h-12 w-12 place-items-center bg-mint/12 text-mint">
                <HelpCircle className="h-5 w-5" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold text-white">{dict.faqSection.title}</h3>
              <p className="mt-4 text-sm leading-6 text-white/55">{dict.faqSection.description}</p>
              <a
                href="#contact"
                className="mt-7 inline-flex items-center gap-2 border border-white/10 bg-white/[0.035] px-4 py-3 font-mono text-xs uppercase text-white/62 transition hover:border-mint/40 hover:text-white"
              >
                <MessageSquareText className="h-4 w-4 text-mint" />
                {dict.actions.contact}
              </a>
            </aside>
          </Reveal>

          <div className="grid gap-3">
            {dict.faqs.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <Reveal key={item.question} delay={index * 0.04}>
                  <div className="border border-white/[0.08] bg-[#0b0e13]/88 backdrop-blur">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-5 px-5 py-5 text-start"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    >
                      <span className="text-base font-semibold leading-6 text-white sm:text-lg">{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-white/45 transition duration-300 ${isOpen ? "rotate-180 text-mint" : ""}`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-white/[0.08] px-5 py-5 text-sm leading-7 text-white/56">{item.answer}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
