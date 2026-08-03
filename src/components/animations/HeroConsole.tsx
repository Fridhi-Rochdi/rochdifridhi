"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Code2, Layers3, MoreHorizontal, ServerCog, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";

const flowIcons = [Code2, ServerCog, ShieldCheck];
const flowColors = ["bg-blue-500", "bg-violetia", "bg-mint"];
const bars = [36, 58, 42, 76, 68, 92, 74, 98];

export function HeroConsole() {
  const { dict } = usePortfolio();
  const flowSteps = dict.console.flow.map((label, index) => ({
    icon: flowIcons[index],
    label,
    color: flowColors[index]
  }));

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[660px] min-w-0 overflow-hidden font-mono sm:overflow-visible lg:ml-auto"
      initial={false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute -left-8 top-24 z-20 hidden items-center gap-3 border border-white/10 bg-[#101319]/95 px-4 py-3 shadow-2xl backdrop-blur md:flex"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="grid h-8 w-8 place-items-center bg-mint/15 text-mint">
          <Zap className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-xs text-white/45">{dict.console.performance}</span>
          <span className="block text-sm font-medium text-white">{dict.console.pipeline}</span>
        </span>
        <Check className="h-4 w-4 text-mint" />
      </motion.div>

      <motion.div
        className="absolute -right-5 bottom-20 z-20 hidden border border-white/10 bg-[#101319]/95 p-4 shadow-2xl backdrop-blur sm:block"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-2 flex items-center gap-2 text-xs text-white/45">
          <Sparkles className="h-4 w-4 text-violet-300" />
          {dict.console.cost}
        </div>
        <div className="text-2xl font-semibold text-white">{dict.console.qualityValue}</div>
      </motion.div>

      <div className="edge-glow relative overflow-hidden bg-[#0d1016] p-px shadow-command">
        <div className="overflow-hidden border border-white/[0.04] bg-[#0b0e13]">
          <div className="flex h-12 items-center justify-between border-b border-white/[0.08] px-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-[#ff6b64]" />
              <span className="h-2.5 w-2.5 bg-[#f6c658]" />
              <span className="h-2.5 w-2.5 bg-[#3dd78c]" />
            </div>
            <div className="flex items-center gap-2 text-xs text-white/50">
              <span className="h-1.5 w-1.5 bg-mint" />
              {dict.console.brand}
            </div>
            <MoreHorizontal className="h-4 w-4 text-white/35" />
          </div>

          <div className="grid min-h-[460px] min-w-0 grid-cols-[62px_minmax(0,1fr)] sm:grid-cols-[156px_minmax(0,1fr)]">
            <aside className="border-r border-white/[0.07] p-3 sm:p-4">
              <div className="mb-7 flex items-center gap-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center bg-white text-[10px] font-black text-black">{dict.console.badge}</span>
                <span className="hidden text-sm font-semibold text-white sm:block">{dict.console.profileLabel}</span>
              </div>
              <div className="grid gap-2">
                {dict.console.tabs.map((item, index) => (
                  <div key={item} className={`flex h-9 items-center gap-2 px-2 text-xs ${index === 0 ? "bg-white/[0.08] text-white" : "text-white/38"}`}>
                    <span className={`h-1.5 w-1.5 ${index === 0 ? "bg-blue-400" : "bg-white/20"}`} />
                    <span className="hidden sm:block">{item}</span>
                  </div>
                ))}
              </div>
            </aside>

            <div className="product-grid relative min-w-0 overflow-hidden p-4 sm:p-6">
              <div className="scan-line pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent" />
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-white/38">{dict.console.eyebrow}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">{dict.console.title}</h3>
                </div>
                <span className="hidden border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/55 sm:block">
                  {dict.console.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="min-w-0 overflow-hidden border border-white/[0.08] bg-[#11151d] p-4">
                  <p className="text-xs text-white/38">{dict.console.saved}</p>
                  <div className="mt-2 flex items-end justify-between">
                    <span className="text-xl font-semibold text-white sm:text-2xl">{dict.console.mainValue}</span>
                    <span className="text-xs text-mint">{dict.console.mainTag}</span>
                  </div>
                  <div className="mt-4 flex h-8 items-end gap-1">
                    {bars.map((height, index) => (
                      <motion.span
                        key={index}
                        className="flex-1 bg-gradient-to-t from-blue-600/35 to-blue-400"
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.7, delay: 0.6 + index * 0.05 }}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 overflow-hidden border border-white/[0.08] bg-[#11151d] p-4">
                  <p className="text-xs text-white/38">{dict.console.stackActive}</p>
                  <div className="mt-2 text-xl font-semibold text-white sm:text-2xl">{dict.console.stackValue}</div>
                  <div className="mt-4 h-1.5 overflow-hidden bg-white/[0.06]">
                    <motion.div
                      className="h-full bg-gradient-to-r from-violetia to-mint"
                      initial={{ width: 0 }}
                      animate={{ width: "82%" }}
                      transition={{ duration: 1.1, delay: 0.7 }}
                    />
                  </div>
                  <p className="mt-3 text-xs text-white/38">{dict.console.productApi}</p>
                </div>
              </div>

              <div className="mt-3 border border-white/[0.08] bg-[#11151d] p-4">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-white/38">{dict.console.projectPipeline}</p>
                    <p className="mt-1 text-sm font-medium text-white">{dict.console.projectFlow}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/35" />
                </div>
                <div className="flex items-center justify-between">
                  {flowSteps.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <div key={step.label} className="contents">
                        <div className="flex flex-col items-center gap-2">
                          <span className={`grid h-9 w-9 place-items-center ${step.color} text-white shadow-lg`}>
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-[10px] text-white/45">{step.label}</span>
                        </div>
                        {index < flowSteps.length - 1 ? (
                          <div className="mx-2 h-px flex-1 overflow-hidden bg-white/10">
                            <motion.div
                              className="h-full w-1/2 bg-gradient-to-r from-blue-400 to-mint"
                              animate={{ x: ["-100%", "210%"] }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: index * 0.4 }}
                            />
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border border-violetia/15 bg-violetia/[0.06] px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center bg-violetia/15 text-violet-300">
                    <Layers3 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-white">{dict.console.semantic}</p>
                    <p className="text-[10px] text-white/38">{dict.console.semanticDetail}</p>
                  </div>
                </div>
                <span className="h-2 w-2 bg-mint shadow-[0_0_12px_rgba(110,231,183,0.8)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
