"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectImpactToggle } from "@/data/portfolio";

interface ImpactToggleWidgetProps {
  projectId: string;
  toggle: ProjectImpactToggle;
}

export function ImpactToggleWidget({
  projectId,
  toggle,
}: ImpactToggleWidgetProps) {
  const [mode, setMode] = useState<"before" | "after">("after");
  const activeState = mode === "before" ? toggle.before : toggle.after;

  return (
    <div className="py-2">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] pb-4">
        <p className="text-[14px] uppercase tracking-[0.16em] text-[#A3A3A3] sm:text-[15px]">
          Workflow Impact Toggle · {toggle.title}
        </p>
        <span className="tabular-nums-editorial text-[14px] uppercase tracking-[0.14em] text-[#FFFFFF]">
          {activeState.metric}
        </span>
      </div>

      {/* Before / After Segmented Switch (Functional Interactive Controls) */}
      <div
        role="tablist"
        aria-label="Before and after workflow impact comparison"
        className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
      >
        {(["before", "after"] as const).map((key) => {
          const isSelected = mode === key;
          const label =
            key === "before" ? toggle.before.tabLabel : toggle.after.tabLabel;

          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setMode(key)}
              className={`relative overflow-hidden rounded-[2px] border px-4 py-2.5 text-left text-[13px] uppercase tracking-[0.11em] transition-colors focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] sm:text-[14px] ${
                isSelected
                  ? "border-[#FFFFFF] text-[#171717]"
                  : "border-[#262626] bg-transparent text-[#A3A3A3] hover:border-neutral-600 hover:text-[#FFFFFF]"
              }`}
            >
              {isSelected ? (
                <motion.span
                  layoutId={`impact-toggle-active-${projectId}`}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 bg-[#FFFFFF]"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10 block font-semibold">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Open Editorial Animated State Detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 border-l border-white/60 pl-5"
        >
          <p className="text-xl font-normal text-[#FFFFFF] sm:text-2xl">
            {activeState.headline}
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A3A3A3]">
            {activeState.summary}
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#D4D4D4]">
            {activeState.bullets.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span
                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                    mode === "after" ? "bg-[#FFFFFF]" : "bg-[#737373]"
                  }`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
