"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, X } from "lucide-react";
import { profile } from "@/data/profile";
import { usePortfolio } from "@/components/PortfolioProvider";

export function CvDownloadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { dict } = usePortfolio();

  const versions = [
    { label: dict.actions.cvEnglish, href: profile.cvEn, fileName: "Rochdi_Fridhi_Resume.pdf", meta: "EN" },
    { label: dict.actions.cvFrench, href: profile.cvFr, fileName: "Rochdi_Fridhi_CV_FR.pdf", meta: "FR" }
  ];

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-ink/60 px-5 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            className="w-full max-w-lg rounded-2xl border-[3px] border-ink bg-accent p-6 shadow-[8px_8px_0_0_#111111]"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">{dict.actions.downloadCv}</p>
                <h2 id="cv-modal-title" className="marker mt-2 text-2xl text-ink">
                  {dict.actions.chooseCvTitle}
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink/80">{dict.actions.chooseCvDescription}</p>
              </div>
              <button
                type="button"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-accent"
                aria-label={dict.actions.closeModal}
                onClick={onClose}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid gap-3">
              {versions.map((version) => (
                <a
                  key={version.href}
                  href={version.href}
                  download={version.fileName}
                  className="group flex items-center justify-between gap-4 rounded-xl border-2 border-ink bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-pop"
                  onClick={onClose}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-accent">
                      <FileText className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-ink">{version.label}</span>
                      <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.15em] text-ink/55">{version.meta} PDF</span>
                    </span>
                  </span>
                  <Download className="h-5 w-5 shrink-0 text-ink" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
