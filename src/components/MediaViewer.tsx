"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Film, FolderInput, ImageIcon, Play } from "lucide-react";
import type { MediaAsset, SchematicVariant } from "@/data/portfolio";
import { ProjectSchematic } from "./ProjectSchematic";

interface MediaViewerProps {
  media: MediaAsset[];
  schematicVariant: SchematicVariant;
  availableMedia: Record<string, boolean>;
}

/**
 * Full-clarity modal media viewer supporting images, MP4 demo videos, and
 * clean monochrome architectural placeholder frames when `public/media/`
 * assets have not yet been added.
 */
export function MediaViewer({
  media,
  schematicVariant,
  availableMedia,
}: MediaViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const activeAsset = media[selectedIndex] ?? media[0];
  if (!activeAsset) {
    return null;
  }

  const isAvailable =
    Boolean(availableMedia[activeAsset.src]) && !failedSrcs[activeAsset.src];

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <div className="space-y-3">
      {/* Main Media Frame — full clarity inside modal */}
      <div className="relative overflow-hidden rounded-[2px] border border-[#262626] bg-[#0A0A0A]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeAsset.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {isAvailable ? (
              activeAsset.type === "video" ? (
                <video
                  src={activeAsset.src}
                  poster={
                    activeAsset.poster && availableMedia[activeAsset.poster]
                      ? activeAsset.poster
                      : undefined
                  }
                  controls
                  playsInline
                  preload="metadata"
                  onError={() => markFailed(activeAsset.src)}
                  className="aspect-video w-full bg-black object-contain"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeAsset.src}
                  alt={activeAsset.alt}
                  onError={() => markFailed(activeAsset.src)}
                  className="aspect-video w-full bg-[#0A0A0A] object-contain"
                />
              )
            ) : (
              <div className="schematic-grid relative flex aspect-video min-h-[260px] w-full flex-col justify-between gap-4 p-4 text-[#FFFFFF] sm:p-5">
                <div className="pointer-events-none absolute inset-0 opacity-75">
                  <ProjectSchematic variant={schematicVariant} />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#525252] bg-[#0A0A0A]/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#FFFFFF]">
                    {activeAsset.type === "video" ? (
                      <>
                        <Film className="h-3 w-3" aria-hidden="true" />
                        <span>MP4 Video Slot</span>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="h-3 w-3" aria-hidden="true" />
                        <span>Image Asset Slot</span>
                      </>
                    )}
                  </span>

                  <span className="rounded-[2px] border border-[#262626] bg-[#0A0A0A]/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                    Monochrome Placeholder
                  </span>
                </div>

                <div className="relative z-10 mt-auto rounded-[2px] border border-[#262626] bg-[#0A0A0A]/95 p-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-[#262626] bg-[#121212] text-[#FFFFFF]">
                      {activeAsset.type === "video" ? (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <FolderInput className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#FFFFFF]">
                        {activeAsset.placeholderTitle}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#A3A3A3]">
                        {activeAsset.placeholderSubtitle}
                      </p>
                      <div className="mt-2 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-[2px] border border-[#262626] bg-[#121212] px-2.5 py-1 text-[11px] text-[#A3A3A3]">
                        <span className="uppercase tracking-[0.12em]">
                          Asset path:
                        </span>
                        <code className="font-mono text-[#FFFFFF]">
                          {activeAsset.dropPath}
                        </code>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Caption & Multi-Asset Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs italic leading-relaxed text-[#A3A3A3]">
          {activeAsset.caption}
        </p>

        {media.length > 1 ? (
          <div className="flex shrink-0 items-center gap-2">
            {media.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -2, borderColor: "#FFFFFF" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedIndex(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isSelected
                      ? "border-[#FFFFFF] bg-[#FFFFFF] text-[#171717]"
                      : "border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] hover:text-[#FFFFFF]"
                  }`}
                >
                  {item.type === "video" ? (
                    <Film className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <ImageIcon className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span className="tabular-nums-editorial">
                    {item.type === "video" ? "Video" : "Plate"} 0{idx + 1}
                  </span>
                </motion.button>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
