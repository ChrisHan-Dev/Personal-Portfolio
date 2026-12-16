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
      className="group relative mx-auto w-full max-w-sm lg:max-w-none"
    >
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
              className="h-full w-full object-cover grayscale contrast-125 brightness-90 transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </motion.div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
        />
      </div>
      {/* Offset hairline frame + caption for editorial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full border border-neutral-800"
      />
      <figcaption className="tabular-nums-editorial mt-5 flex justify-between text-[10px] uppercase tracking-[0.22em] text-neutral-500">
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
      className="relative flex min-h-screen scroll-mt-16 flex-col justify-between border-b border-[#262626] pt-20 pb-6 sm:pt-24 sm:pb-8"
    >
      {/* Spacious Single-Column Editorial Hero over Interactive Dot Grid */}
      <div className="mx-auto my-auto grid w-full max-w-6xl items-center gap-12 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="tabular-nums-editorial mb-4 text-[11px] uppercase tracking-[0.22em] text-[#A3A3A3]">
            01 / Editorial Engineering Dossier
          </p>

          <h1 className="font-reaga font-normal">
            <span className="block text-6xl leading-[0.95] tracking-wide text-white sm:text-8xl lg:text-[5.5rem] xl:text-[6.5rem]">
              {INTRO_CONTENT.displayName}
            </span>
            <span className="mt-2 block text-3xl leading-[1.05] tracking-widest text-neutral-400 sm:text-5xl lg:text-5xl">
              {INTRO_CONTENT.displayAlias}
            </span>
          </h1>

          <p className="mt-6 text-xl text-neutral-300 sm:text-2xl">
            {INTRO_CONTENT.profession}
          </p>

          <p className="mt-2.5 max-w-2xl text-base italic leading-relaxed text-[#A3A3A3] sm:text-lg">
            {INTRO_CONTENT.subtitle}
          </p>

          {/* 3 Interactive Monochrome Characteristic Tabs (Open Editorial Hairline Style) */}
          <div className="mt-9">
            <div
              role="tablist"
              aria-label="Core engineering disciplines"
              className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-neutral-800 pb-3"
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
                    className={`relative pb-1 text-xs uppercase tracking-[0.16em] transition-colors focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] ${
                      isSelected
                        ? "font-semibold text-[#FFFFFF]"
                        : "text-[#737373] hover:text-[#D4D4D4]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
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
                        className="absolute inset-x-0 -bottom-[13px] h-[1.5px] bg-[#FFFFFF]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* 1-Line Characteristic Statement */}
            <div className="mt-5 min-h-[2.75rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-2xl text-lg leading-relaxed text-[#FFFFFF] sm:text-xl"
                >
                  {activePillar.statement}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Primary Editorial Explore CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#experience"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden border border-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-500 hover:text-black"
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

        <div className="lg:col-span-5">
          <PortraitFrame />
        </div>
      </div>

      {/* Subtle Bottom Editorial Meta Rule */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] pt-4 text-xs tracking-[0.12em] text-[#A3A3A3]">
          <span>{INTRO_CONTENT.bottomMeta}</span>
          <span className="tabular-nums-editorial uppercase tracking-[0.16em]">
            Proof-of-Work Portfolio
          </span>
        </div>
      </div>
    </section>
  );
}
