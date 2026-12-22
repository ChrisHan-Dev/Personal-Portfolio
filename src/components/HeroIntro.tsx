"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { INTRO_CONTENT, INTRO_PILLARS } from "@/data/portfolio";

function PortraitFrame() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [missing, setMissing] = useState(false);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const y = useSpring(rawY, { stiffness: 90, damping: 24 });

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setMissing(true);
  }, []);

  return (
    <motion.figure
      ref={frameRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative mx-auto w-full max-w-[300px] pr-3 sm:max-w-[340px] lg:max-w-[340px] xl:max-w-[370px]"
    >
      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden border border-neutral-700 bg-[#0F0F0F]">
          {missing ? (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-reaga text-8xl tracking-widest text-neutral-500">
                HP
              </span>
            </div>
          ) : (
            <motion.div style={{ y, scale: 1.14 }} className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src="/media/portrait.jpg"
                alt="Portrait of Han To Phong"
                onError={() => setMissing(true)}
                className="h-full w-full object-cover contrast-[1.15] transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
          />
        </div>
        {/* Offset hairline frame for editorial depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full border border-[#262626]"
        />
      </div>
      <figcaption className="tabular-nums-editorial mt-5 flex justify-between gap-2 text-[13px] uppercase tracking-[0.2em] text-neutral-500">
        <span>Fig. 01</span>
        <span>Han To Phong · HCMC</span>
      </figcaption>
    </motion.figure>
  );
}

export function HeroIntro() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = INTRO_PILLARS[activeIndex];

  return (
    <section
      id="intro"
      className="relative flex min-h-screen scroll-mt-16 flex-col justify-between border-b border-[#262626] pt-20 pb-5 sm:pt-22 sm:pb-6"
    >
      {/* Balanced 7/5 Editorial Hero over Interactive Dot Grid */}
      <div className="mx-auto my-auto grid w-full max-w-6xl items-center gap-12 px-4 py-6 sm:px-6 sm:py-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="tabular-nums-editorial mb-3 text-[14px] uppercase tracking-[0.2em] text-[#A3A3A3]">
            01 / Editorial Engineering Dossier
          </p>

          <h1 className="font-reaga font-normal">
            <span className="block text-5xl leading-[0.95] tracking-wide text-white sm:text-7xl lg:text-[4.25rem] xl:text-[4.85rem] 2xl:text-[5.75rem]">
              {INTRO_CONTENT.displayName}
            </span>
            <span className="mt-1.5 block text-2xl leading-[1.05] tracking-widest text-neutral-400 sm:text-4xl lg:text-[2.25rem] xl:text-[2.65rem]">
              {INTRO_CONTENT.displayAlias}
            </span>
          </h1>

          <p className="mt-4 text-lg text-neutral-200 sm:mt-5 sm:text-xl">
            {INTRO_CONTENT.profession}
          </p>

          <p className="mt-2 max-w-2xl text-sm italic leading-relaxed text-[#A3A3A3] sm:text-base">
            {INTRO_CONTENT.subtitle}
          </p>

          {/* 3 Interactive Monochrome Characteristic Tabs */}
          <div className="mt-6 sm:mt-7">
            <div
              role="tablist"
              aria-label="Core engineering disciplines"
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 border-b border-[#262626] pb-2.5 xl:gap-x-6"
            >
              {INTRO_PILLARS.map((pillar, index) => {
                const isSelected = index === activeIndex;

                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className={`relative whitespace-nowrap pb-1.5 text-[13px] uppercase tracking-[0.11em] transition-colors focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] xl:text-[14px] ${
                      isSelected
                        ? "font-semibold text-[#FFFFFF]"
                        : "text-[#737373] hover:text-[#D4D4D4]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span className="tabular-nums-editorial opacity-70">
                        {pillar.code}
                      </span>
                      <span>{pillar.label}</span>
                    </span>
                    {isSelected ? (
                      <motion.span
                        layoutId="intro-pillar-active"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#FFFFFF]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* 1-Line Characteristic Statement */}
            <div className="mt-4 min-h-[3rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-2xl text-base leading-relaxed text-[#FFFFFF] sm:text-lg"
                >
                  {activePillar.statement}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Primary Editorial Explore CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a
              href="#experience"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden whitespace-nowrap border border-white px-5 py-2.5 text-[14px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-500 hover:text-black"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <span className="relative">[ {INTRO_CONTENT.ctaExplore}</span>
              <ArrowDown
                className="relative h-3.5 w-3.5 group-hover:animate-bounce"
                aria-hidden="true"
              />
              <span className="relative">]</span>
            </a>
          </div>
        </motion.div>

        <div className="pt-2 lg:col-span-5 lg:pt-0">
          <PortraitFrame />
        </div>
      </div>

      {/* Subtle Bottom Editorial Meta Rule */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] pt-3.5 text-[14px] tracking-[0.1em] text-[#A3A3A3]">
          <span>{INTRO_CONTENT.bottomMeta}</span>
          <span className="tabular-nums-editorial uppercase tracking-[0.14em]">
            Proof-of-Work Portfolio
          </span>
        </div>
      </div>
    </section>
  );
}
