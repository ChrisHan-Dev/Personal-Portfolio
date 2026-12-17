"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Download,
  FileSpreadsheet,
  FileText,
  Film,
  FolderInput,
  ImageIcon,
  MapPin,
  Play,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  type ProjectGalleryItem,
  type ProjectItem,
} from "@/data/portfolio";
import { ImpactToggleWidget } from "./ImpactToggleWidget";
import { MediaViewer } from "./MediaViewer";
import { ProjectSchematic } from "./ProjectSchematic";

interface CaseStudyViewProps {
  project: ProjectItem;
  nextProject: ProjectItem;
  availableMedia: Record<string, boolean>;
}

function GalleryCard({
  item,
  index,
  project,
  availableMedia,
}: {
  item: ProjectGalleryItem;
  index: number;
  project: ProjectItem;
  availableMedia: Record<string, boolean>;
}) {
  const [failed, setFailed] = useState(false);
  const isAvailable = Boolean(availableMedia[item.src]) && !failed;
  const dropPath = `public${item.src}`;
  const plateNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col overflow-hidden border border-[#262626] bg-[#121212]/90"
    >
      <div className="relative aspect-video w-full overflow-hidden border-b border-[#262626] bg-[#0A0A0A]">
        {isAvailable ? (
          item.type === "video" ? (
            <video
              src={item.src}
              poster={
                item.poster && availableMedia[item.poster]
                  ? item.poster
                  : undefined
              }
              controls
              playsInline
              preload="metadata"
              onError={() => setFailed(true)}
              className="h-full w-full bg-black object-contain"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.src}
              alt={item.alt ?? item.caption}
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
          )
        ) : (
          <div className="schematic-grid relative flex h-full w-full flex-col justify-between p-4 text-[#FFFFFF]">
            <div className="pointer-events-none absolute inset-0 opacity-65">
              <ProjectSchematic variant={project.schematicVariant} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-[#0A0A0A]/50"
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 border border-[#525252] bg-[#0A0A0A]/95 px-2 py-0.5 text-[14px] uppercase tracking-[0.16em] text-[#FFFFFF]">
                {item.type === "video" ? (
                  <>
                    <Film className="h-3 w-3" aria-hidden="true" />
                    <span>Video {plateNumber}</span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="h-3 w-3" aria-hidden="true" />
                    <span>Figure {plateNumber}</span>
                  </>
                )}
              </span>

              <span className="border border-[#262626] bg-[#0A0A0A]/95 px-2 py-0.5 text-[14px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                Gallery Slot
              </span>
            </div>

            <div className="relative z-10 mt-auto flex items-center gap-2.5 border border-[#262626] bg-[#0A0A0A]/95 px-3 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#262626] bg-[#121212] text-[#FFFFFF]">
                {item.type === "video" ? (
                  <Play className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <FolderInput className="h-3 w-3" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-[14px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                  Drop media file at
                </p>
                <code className="block truncate font-mono text-[15px] text-[#FFFFFF]">
                  {dropPath}
                </code>
              </div>
            </div>
          </div>
        )}
      </div>

      <figcaption className="flex items-start justify-between gap-3 p-4">
        <p className="text-xs italic leading-relaxed text-[#A3A3A3]">
          {item.caption}
        </p>
        <span className="tabular-nums-editorial shrink-0 text-[14px] uppercase tracking-[0.16em] text-[#737373]">
          {item.type === "video" ? "MP4" : "FIG"} {plateNumber}
        </span>
      </figcaption>
    </motion.figure>
  );
}

export function CaseStudyView({
  project,
  nextProject,
  availableMedia,
}: CaseStudyViewProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const breakdownStages = [
    {
      code: "01",
      label: "Challenge",
      body: project.deepDive.challenge,
      highlight: false,
    },
    {
      code: "02",
      label: "Engineering Approach",
      body: project.deepDive.approach,
      highlight: false,
    },
    {
      code: "03",
      label: "Solution",
      body: project.deepDive.solution,
      highlight: false,
    },
    {
      code: "04",
      label: "Measurable Impact",
      body: project.deepDive.measurableImpact,
      highlight: true,
    },
  ];

  return (
    <div className="relative z-10 min-h-screen">
      {/* Top Bar: Back to Proof of Work & Download CV */}
      <motion.header
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-40 border-b border-[#262626] bg-[#0A0A0A]/92 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-4">
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#FFFFFF] transition-opacity hover:opacity-80 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Back to Proof of Work</span>
            </Link>

            <span
              className="hidden h-3.5 w-px bg-[#262626] sm:inline-block"
              aria-hidden="true"
            />

            <span className="tabular-nums-editorial hidden text-[15px] uppercase tracking-[0.18em] text-[#A3A3A3] sm:inline-block">
              Dossier {project.index} / {String(PROJECTS.length).padStart(2, "0")}
            </span>
          </div>

          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFileName}
            className="inline-flex shrink-0 items-center gap-1 text-xs tracking-[0.08em] text-[#FFFFFF] underline-offset-4 transition-opacity hover:underline"
          >
            <span>Download CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="h-px w-full bg-[#FFFFFF]/70"
          aria-hidden="true"
        />
      </motion.header>

      {/* Main Case Study Content */}
      <main className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        {/* Full Hero Header */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-[#262626] pb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="tabular-nums-editorial text-[15px] uppercase tracking-[0.2em] text-[#A3A3A3]">
              {project.index} / {project.category.toUpperCase()} · {project.year}
            </p>

            <span className="tabular-nums-editorial text-xs uppercase tracking-[0.18em] text-[#FFFFFF]">
              — {project.metricBadge}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-normal leading-tight tracking-tight text-[#FFFFFF] sm:text-5xl">
            {project.title}
          </h1>

          {/* Company, Role, Timeline, Location */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#A3A3A3]">
            <span className="uppercase tracking-[0.14em] text-[#FFFFFF]">
              {project.organization}
            </span>
            <span aria-hidden="true" className="text-[#525252]">
              —
            </span>
            <span className="text-[#D4D4D4]">{project.role}</span>
            <span className="tabular-nums-editorial inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {project.timeline}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {project.location}
            </span>
          </div>

          {/* Lead Summary */}
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#D4D4D4] sm:text-lg">
            {project.summary}
          </p>

          {/* Tech Stack Tags (Open Editorial Strip) & Optional External Link */}
          <div className="mt-8 flex flex-col justify-between gap-5 border-t border-neutral-800 pt-5 sm:flex-row sm:items-end">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-[0.12em] text-[#A3A3A3]">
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

            {project.externalLink ? (
              <a
                href={project.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 self-start border border-[#FFFFFF] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] transition-colors hover:bg-[#E5E5E5] sm:self-end"
              >
                <span>{project.externalLink.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </motion.section>

        {/* Full-Width Primary Media Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-[#262626] py-12"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <p className="text-[15px] uppercase tracking-[0.2em] text-[#A3A3A3]">
              Primary Visual Showcase
            </p>
            {project.highlightNote ? (
              <p className="text-xs italic text-[#A3A3A3]">
                {project.highlightNote}
              </p>
            ) : null}
          </div>

          <MediaViewer
            media={project.media}
            schematicVariant={project.schematicVariant}
            availableMedia={availableMedia}
          />
        </motion.section>

        {/* Deep-Dive Breakdown: Challenge -> Engineering Approach -> Solution -> Measurable Impact */}
        <section className="border-b border-[#262626] py-14">
          <div className="mb-8">
            <p className="text-[15px] uppercase tracking-[0.2em] text-[#A3A3A3]">
              Engineering Breakdown
            </p>
            <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#FFFFFF] sm:text-3xl">
              Challenge, Approach, Solution &amp; Impact
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
            {breakdownStages.map((stage) => (
              <motion.div
                key={stage.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`pt-6 ${
                  stage.highlight
                    ? "border-t-2 border-[#FFFFFF]"
                    : "border-t border-neutral-800"
                }`}
              >
                <p
                  className={`tabular-nums-editorial text-[15px] uppercase tracking-[0.18em] ${
                    stage.highlight ? "text-[#FFFFFF]" : "text-[#A3A3A3]"
                  }`}
                >
                  {stage.code} · {stage.label}
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed sm:text-[19px] ${
                    stage.highlight ? "text-[#FFFFFF]" : "text-[#D4D4D4]"
                  }`}
                >
                  {stage.body}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Interactive Workflow Impact Toggle (Before vs After) */}
        {project.impactToggle ? (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-[#262626] py-14"
          >
            <div className="mb-6">
              <p className="text-[15px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                Before vs. After Benchmark
              </p>
              <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#FFFFFF] sm:text-3xl">
                Interactive Workflow Impact
              </h2>
            </div>

            <ImpactToggleWidget
              projectId={project.id}
              toggle={project.impactToggle}
            />
          </motion.section>
        ) : null}

        {/* Optional Multi-Image / Video Gallery Grid */}
        {project.gallery && project.gallery.length > 0 ? (
          <section className="border-b border-[#262626] py-14">
            <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[15px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Project Media Archive
                </p>
                <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#FFFFFF] sm:text-3xl">
                  Visual &amp; Video Gallery
                </h2>
              </div>
              <p className="tabular-nums-editorial text-xs uppercase tracking-[0.14em] text-[#A3A3A3]">
                {String(project.gallery.length).padStart(2, "0")}{" "}
                {project.gallery.length === 1 ? "Figure" : "Figures"}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.gallery.map((item, idx) => (
                <GalleryCard
                  key={`${item.src}-${idx}`}
                  item={item}
                  index={idx}
                  project={project}
                  availableMedia={availableMedia}
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* Optional Engineering Deliverables (DFM PDFs & BOM Sheets) */}
        {project.documents && project.documents.length > 0 ? (
          <section className="border-b border-[#262626] py-14">
            <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[15px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Engineering Deliverables
                </p>
                <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#FFFFFF] sm:text-3xl">
                  DFM Drawings &amp; Bill of Materials
                </h2>
              </div>
              <p className="tabular-nums-editorial text-xs uppercase tracking-[0.14em] text-[#A3A3A3]">
                {String(project.documents.length).padStart(2, "0")} Files
              </p>
            </div>

            <div className="divide-y divide-neutral-800 border-y border-neutral-800">
              {project.documents.map((doc) => {
                const isPdf = doc.format === "PDF";
                return (
                  <a
                    key={doc.id}
                    href={doc.href}
                    target={isPdf ? "_blank" : undefined}
                    rel={isPdf ? "noopener noreferrer" : undefined}
                    download={!isPdf ? true : undefined}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#121212] sm:px-3"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-neutral-800 bg-[#0F0F0F] text-neutral-300 transition-colors group-hover:border-white group-hover:text-white">
                        {isPdf ? (
                          <FileText className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#FFFFFF]">
                          {doc.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#A3A3A3]">
                          {doc.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="tabular-nums-editorial border border-neutral-800 px-2 py-0.5 text-[14px] uppercase tracking-[0.16em] text-[#A3A3A3]">
                        {doc.format}
                      </span>
                      {isPdf ? (
                        <ArrowUpRight
                          className="h-4 w-4 text-neutral-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      ) : (
                        <Download
                          className="h-4 w-4 text-neutral-400 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        ) : null}

        {/* Bottom Navigation: External Link + Next Project */}
        <section className="pt-14">
          {project.externalLink ? (
            <div className="mb-12 flex flex-col items-start justify-between gap-4 border-b border-neutral-800 pb-10 sm:flex-row sm:items-center">
              <div>
                <p className="text-[14px] uppercase tracking-[0.18em] text-[#A3A3A3]">
                  External Publication
                </p>
                <p className="mt-1 text-lg text-[#FFFFFF]">
                  Explore the featured external showcase for this project.
                </p>
              </div>
              <a
                href={project.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 border border-white bg-[#0A0A0A] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
              >
                <span>{project.externalLink.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : null}

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group block py-2 transition-opacity focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
          >
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="tabular-nums-editorial text-[15px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Next Project · {nextProject.index} /{" "}
                  {nextProject.category.toUpperCase()} · {nextProject.year}
                </p>
                <h3 className="mt-2.5 text-2xl font-normal tracking-tight text-[#FFFFFF] underline-offset-4 group-hover:underline sm:text-3xl">
                  {nextProject.title}
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#A3A3A3]">
                  {nextProject.organization} · {nextProject.metricBadge}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 self-start border border-white bg-[#0A0A0A] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-white transition-colors duration-200 group-hover:bg-white group-hover:text-black sm:self-center">
                <span>Next Project</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>

          {/* Minimal Footer Rule */}
          <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#262626] pt-6 text-xs text-[#A3A3A3] sm:flex-row">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 text-[#FFFFFF] underline-offset-4 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to Selected Engineering Dossiers</span>
            </Link>
            <p className="uppercase tracking-[0.14em]">
              {PROFILE.brandMark} · Proof-of-Work Dossier
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
