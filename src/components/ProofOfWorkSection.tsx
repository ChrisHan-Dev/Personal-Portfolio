"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Film, ImageIcon } from "lucide-react";
import {
  PROJECTS,
  SHOWCASE_CATEGORIES,
  type ProjectItem,
  type ShowcaseCategory,
} from "@/data/portfolio";
import { ProjectSchematic } from "./ProjectSchematic";

interface ProofOfWorkSectionProps {
  availableMedia: Record<string, boolean>;
}

function ShowcaseMediaFrame({
  project,
  availableMedia,
}: {
  project: ProjectItem;
  availableMedia: Record<string, boolean>;
}) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const primary = project.media[0];

  if (!primary) {
    return null;
  }

  const isAvailable =
    Boolean(availableMedia[primary.src]) && !failedSrcs[primary.src];

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`Open full case study for ${project.title}`}
      className="group/media relative block aspect-[16/10] w-full overflow-hidden border border-neutral-800 bg-[#121212] transition-colors duration-300 hover:border-[#737373] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
    >
      {isAvailable ? (
        primary.type === "video" ? (
          <>
            <video
              src={primary.src}
              poster={
                primary.poster && availableMedia[primary.poster]
                  ? primary.poster
                  : undefined
              }
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => markFailed(primary.src)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/media:scale-[1.02]"
            />
            <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 border border-[#525252] bg-[#0A0A0A]/85 px-2.5 py-1 text-[14px] uppercase tracking-[0.16em] text-[#FFFFFF] backdrop-blur-xs">
              <Film className="h-3 w-3" aria-hidden="true" />
              <span>Looping Preview</span>
            </span>
          </>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primary.src}
            alt={primary.alt}
            onError={() => markFailed(primary.src)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/media:scale-[1.02]"
          />
        )
      ) : (
        <div className="schematic-grid relative flex h-full w-full flex-col justify-between p-4 text-[#FFFFFF] sm:p-5">
          {/* Architectural Schematic Vector Plate */}
          <div className="pointer-events-none absolute inset-0 opacity-80 transition-transform duration-500 ease-out group-hover/media:scale-[1.03]">
            <ProjectSchematic variant={project.schematicVariant} />
          </div>

          {/* Subtle top vignette for legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-[#0A0A0A]/55"
          />

          {/* Top Bar inside Placeholder */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 border border-[#525252] bg-[#0A0A0A]/90 px-2.5 py-1 text-[14px] uppercase tracking-[0.16em] text-[#FFFFFF]">
              {primary.type === "video" ? (
                <>
                  <Film className="h-3 w-3" aria-hidden="true" />
                  <span>MP4 Showcase</span>
                </>
              ) : (
                <>
                  <ImageIcon className="h-3 w-3" aria-hidden="true" />
                  <span>Visual Showcase</span>
                </>
              )}
            </span>

            <span className="tabular-nums-editorial border border-[#262626] bg-[#0A0A0A]/90 px-2.5 py-1 text-[14px] uppercase tracking-[0.14em] text-[#A3A3A3]">
              Dossier {project.index}
            </span>
          </div>

          {/* Bottom Architectural Caption Strip */}
          <div className="relative z-10 mt-auto flex flex-wrap items-end justify-between gap-2 border-t border-[#262626] pt-3">
            <div className="min-w-0">
              <p className="truncate text-xs tracking-[0.04em] text-[#FFFFFF]">
                {primary.placeholderTitle}
              </p>
              <p className="mt-0.5 truncate font-mono text-[14px] text-[#A3A3A3]">
                {primary.dropPath}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 text-[14px] uppercase tracking-[0.16em] text-[#A3A3A3] transition-colors group-hover/media:text-[#FFFFFF]">
              <span>Inspect</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </div>
      )}
    </Link>
  );
}

export function ProofOfWorkSection({
  availableMedia,
}: ProofOfWorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const getCategoryCount = (category: ShowcaseCategory) =>
    category === "All"
      ? PROJECTS.length
      : PROJECTS.filter((project) => project.category === category).length;

  return (
    <section
      id="work"
      className="relative scroll-mt-16 border-b border-[#262626] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 border-b border-[#262626] pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="tabular-nums-editorial text-[15px] uppercase tracking-[0.2em] text-[#A3A3A3]">
              03 / Proof of Work
            </p>
            <h2 className="mt-3 text-3xl font-normal tracking-tight text-[#FFFFFF] sm:text-5xl">
              Selected Engineering Dossiers
            </h2>
          </div>

          <p className="max-w-sm text-sm italic leading-relaxed text-[#A3A3A3]">
            Scroll through each engineering dossier below, or open any project
            for its full architecture, gallery, and before/after breakdown.
          </p>
        </motion.div>

        {/* Minimal Monochrome Filter Bar (Open Hairline Tabs) */}
        <div
          role="tablist"
          aria-label="Filter proof-of-work dossiers"
          className="mb-4 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-neutral-800 pb-3.5"
        >
          {SHOWCASE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            const count = getCategoryCount(category);

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-1 text-xs uppercase tracking-[0.15em] transition-colors focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] ${
                  isSelected
                    ? "font-semibold text-[#FFFFFF]"
                    : "text-[#737373] hover:text-[#D4D4D4]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <span>{category}</span>
                  <span className="tabular-nums-editorial opacity-65">
                    ({String(count).padStart(2, "0")})
                  </span>
                </span>
                {isSelected ? (
                  <motion.span
                    layoutId="work-filter-active"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[15px] h-[1.5px] bg-[#FFFFFF]"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Scroll-Revealed Split Showcase (~2 editorial blocks per viewport height) */}
        <div className="divide-y divide-[#262626]">
          {filteredProjects.map((project) => (
            <motion.article
              key={`${activeCategory}-${project.id}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-[42vh] flex-col justify-center py-12 sm:py-14"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Column (lg:col-span-5): Micro-Header, Title, Company/Role, 2-Sentence Brief, Tags */}
                <div className="flex h-full flex-col justify-between gap-6 lg:col-span-5">
                  <div>
                    {/* Micro-header */}
                    <p className="tabular-nums-editorial text-[15px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                      {project.index} / {project.category.toUpperCase()} ·{" "}
                      {project.year}
                    </p>

                    {/* Large Times New Roman Project Title */}
                    <h3 className="mt-3 text-2xl font-normal leading-snug tracking-tight text-white sm:text-3xl">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="underline-offset-4 transition-opacity hover:underline"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    {/* Company / Role Line */}
                    <p className="mt-2.5 text-xs uppercase tracking-[0.14em] text-[#A3A3A3]">
                      <span className="text-[#D4D4D4]">
                        {project.organization}
                      </span>
                      <span className="mx-2 text-[#525252]" aria-hidden="true">
                        —
                      </span>
                      <span>{project.role}</span>
                    </p>

                    {/* Concise 2-Sentence Brief */}
                    <p className="mt-5 text-sm leading-relaxed text-[#D4D4D4] sm:text-[19px]">
                      {project.brief}
                    </p>
                  </div>

                  {/* Open Editorial Tech Stack Strip (No Boxed Chips) */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-neutral-800 pt-4 text-[15px] uppercase tracking-[0.12em] text-[#A3A3A3]">
                    {project.tags.map((tag, idx) => (
                      <span key={tag} className="inline-flex items-center gap-2.5">
                        {idx > 0 ? (
                          <span className="text-[#404040]" aria-hidden="true">
                            ·
                          </span>
                        ) : null}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column (lg:col-span-7): Showcase Media Frame + Highlights & CTA Below */}
                <div className="flex flex-col gap-5 lg:col-span-7">
                  <ShowcaseMediaFrame
                    project={project}
                    availableMedia={availableMedia}
                  />

                  {/* Highlights, Key Metric & Case Study CTA Directly Below Media */}
                  <div className="flex flex-col justify-between gap-5 border-t border-neutral-800 pt-4 sm:flex-row sm:items-end">
                    <div className="min-w-0 flex-1 space-y-2.5">
                      {/* Open Editorial Metric Line */}
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span className="tabular-nums-editorial text-[15px] uppercase tracking-[0.18em] text-[#FFFFFF]">
                          {project.metricBadge}
                        </span>
                        {project.highlightNote ? (
                          <>
                            <span className="text-[#525252]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-xs italic text-[#A3A3A3]">
                              {project.highlightNote}
                            </span>
                          </>
                        ) : null}
                      </div>

                      {/* Concise Bullet Highlights */}
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#D4D4D4]">
                        {project.highlights.map((bullet) => (
                          <li key={bullet} className="flex gap-2">
                            <span
                              className="mt-1.5 h-1 w-1 shrink-0 bg-[#FFFFFF]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Crisp Interactive Case Study & External Showcase CTAs */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2.5 self-start sm:self-end">
                      {project.externalLink ? (
                        <a
                          href={project.externalLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/ext inline-flex items-center justify-center gap-1.5 border border-neutral-600 bg-[#0A0A0A] px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] text-neutral-200 transition-colors duration-200 hover:border-white hover:text-white focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                        >
                          <span>{project.externalLink.label}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}

                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/cta inline-flex items-center justify-center gap-2 border border-white bg-[#0A0A0A] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-white hover:text-black focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                      >
                        <span>View Full Case Study</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
