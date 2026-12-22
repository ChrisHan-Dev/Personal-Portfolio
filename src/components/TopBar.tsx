"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE, SECTION_INDEX } from "@/data/portfolio";

export function TopBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== isScrolled) {
      setIsScrolled(next);
    }
  });

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isScrolled
          ? "border-b border-[#262626] bg-[#0A0A0A]/92 backdrop-blur-md"
          : "border-b border-[#262626]/60 bg-[#0A0A0A]/55 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-4 lg:px-8">
        {/* Left: Editorial Wordmark + Subtle Monochrome Status Indicator */}
        <div className="flex min-w-0 items-center gap-4 xl:gap-5">
          <a
            href="#intro"
            className="shrink-0 whitespace-nowrap text-[14px] font-normal uppercase tracking-[0.18em] text-[#FFFFFF] transition-opacity hover:opacity-80 sm:text-[16px] sm:tracking-[0.22em]"
          >
            {PROFILE.brandMark}
          </a>

          <span
            className="hidden h-3.5 w-px shrink-0 bg-[#262626] lg:inline-block"
            aria-hidden="true"
          />

          <p className="hidden min-w-0 items-center gap-2 truncate text-[14px] tracking-[0.04em] text-[#A3A3A3] lg:inline-flex">
            <span
              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]"
              aria-hidden="true"
            />
            <span className="truncate">{PROFILE.statusLabel}</span>
          </p>
        </div>

        {/* Right: Tactile Action Cluster (Never Wraps) */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5 lg:gap-5 xl:gap-6">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-[14px] uppercase tracking-[0.11em] text-neutral-300 transition-colors duration-300 hover:text-white sm:inline-flex"
          >
            <LinkedInIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="relative">
              LinkedIn
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
            </span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-[14px] uppercase tracking-[0.11em] text-neutral-300 transition-colors duration-300 hover:text-white sm:inline-flex"
          >
            <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="relative">
              GitHub
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
            </span>
          </a>

          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFileName}
            className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-neutral-500 px-2.5 py-1.5 text-[13px] uppercase tracking-[0.08em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:gap-2 sm:px-3.5 sm:text-[14px] sm:tracking-[0.12em]"
          >
            <Download
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
            <span>Download CV</span>
          </a>

          {/* Mobile Section Index Toggle (Desktop uses Left Index Rail) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={
              mobileMenuOpen ? "Close section index" : "Open section index"
            }
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#262626] bg-[#121212] text-[#A3A3A3] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Architectural 1px scroll progress rule */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="h-px w-full bg-[#FFFFFF]/70"
        aria-hidden="true"
      />

      {/* Mobile Drawer Index */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#262626] bg-[#0A0A0A]/98 lg:hidden"
          >
            <div className="px-4 py-4 sm:px-6">
              <p className="mb-3 flex items-center gap-2 text-[14px] text-[#A3A3A3] lg:hidden">
                <span
                  className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]"
                  aria-hidden="true"
                />
                <span>{PROFILE.statusLabel}</span>
              </p>

              <nav aria-label="Section index" className="divide-y divide-[#262626]">
                {SECTION_INDEX.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3 text-[14px] uppercase tracking-[0.14em] text-[#A3A3A3] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span className="tabular-nums-editorial">{item.code}</span>
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-3 flex items-center gap-6 border-t border-[#262626] pt-3 sm:hidden">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] text-[#A3A3A3] hover:text-[#FFFFFF]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] text-[#A3A3A3] hover:text-[#FFFFFF]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
