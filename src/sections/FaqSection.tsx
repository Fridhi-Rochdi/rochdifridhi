"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";

export function FaqSection() {
  const { dict } = usePortfolio();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-white pb-20 pt-16 sm:pb-28 sm:pt-24">
      <Container className="max-w-4xl">
        <SectionHeader eyebrow={dict.faqSection.eyebrow} title={dict.faqSection.title} description={dict.faqSection.description} />
        <div className="grid gap-4">
          {dict.faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={item.question} delay={index * 0.04}>
                <div className={`rounded-xl border-2 border-ink transition ${isOpen ? "bg-accent shadow-pop" : "bg-white"}`}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-5 px-6 py-5 text-start"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span className="text-base font-bold leading-6 text-ink sm:text-lg">{item.question}</span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-accent transition duration-300 ${isOpen ? "rotate-45" : ""}`}
                    >
                      <Plus className="h-5 w-5" />
                    </span>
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
                        <p className="px-6 pb-6 text-[15px] leading-7 text-ink">{item.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
