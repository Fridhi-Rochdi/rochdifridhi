"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, X } from "lucide-react";
import { profile } from "@/data/profile";
import { usePortfolio } from "@/components/PortfolioProvider";

export function CvDownloadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { dict } = usePortfolio();

  const versions = [
    {
      label: dict.actions.cvEnglish,
      href: profile.cvEn,
      fileName: "Rochdi_Fridhi_Resume.pdf",
      meta: "EN"
    },
    {
      label: dict.actions.cvFrench,
      href: profile.cvFr,
      fileName: "Rochdi_Fridhi_CV_FR.pdf",
      meta: "FR"
    }
  ];

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-black/72 px-5 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            className="w-full max-w-lg border border-white/[0.1] bg-[#090c12] p-5 shadow-[0_30px_120px_rgba(0,0,0,0.55)]"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-5 border-b border-white/[0.08] pb-5">
              <div>
                <p className="font-mono text-xs uppercase text-mint">{dict.actions.downloadCv}</p>
                <h2 id="cv-modal-title" className="mt-2 text-2xl font-semibold text-white">
                  {dict.actions.chooseCvTitle}
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/55">{dict.actions.chooseCvDescription}</p>
              </div>
              <button
                type="button"
                className="grid h-10 w-10 shrink-0 place-items-center border border-white/10 bg-white/[0.035] text-white/60 transition hover:text-white"
                aria-label={dict.actions.closeModal}
                onClick={onClose}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid gap-3">
              {versions.map((version) => (
                <a
                  key={version.href}
                  href={version.href}
                  download={version.fileName}
                  className="group flex items-center justify-between gap-4 border border-white/[0.08] bg-white/[0.035] p-4 transition hover:border-mint/40 hover:bg-white/[0.06]"
                  onClick={onClose}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center bg-white text-black">
                      <FileText className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-white">{version.label}</span>
                      <span className="mt-1 block font-mono text-[10px] uppercase text-white/38">{version.meta} PDF</span>
                    </span>
                  </span>
                  <Download className="h-4 w-4 shrink-0 text-white/35 transition group-hover:text-mint" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
