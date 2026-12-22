"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Film, ImageIcon } from "lucide-react";
import type { MediaAsset, SchematicVariant } from "@/data/portfolio";
import { ProjectSchematic } from "./ProjectSchematic";

interface MediaViewerProps {
  media: MediaAsset[];
  schematicVariant: SchematicVariant;
  availableMedia: Record<string, boolean>;
}

/**
 * Full-clarity case-study media viewer supporting images, MP4 demo videos,
 * and intentional monochrome editorial system diagrams when a project is
 * represented schematically.
 */
export function MediaViewer({
  media,
  schematicVariant,
  availableMedia,
}: MediaViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const liveAssets = media.filter(
    (asset) => Boolean(availableMedia[asset.src]) && !failedSrcs[asset.src]
  );

  const hasLiveMedia = liveAssets.length > 0;
  const activeAsset = hasLiveMedia
    ? liveAssets[Math.min(selectedIndex, liveAssets.length - 1)]
    : media[0];

  if (!activeAsset) {
    return null;
  }

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <div className="space-y-4">
      {/* Main Media or Schematic Frame */}
      <div className="relative overflow-hidden border border-[#262626] bg-[#0D0D0D]">
        <AnimatePresence mode="wait">
          <motion.div
            key={hasLiveMedia ? activeAsset.id : `schematic-${schematicVariant}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {hasLiveMedia ? (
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
              <div className="relative aspect-[16/10] w-full bg-[#0A0A0A] text-[#FFFFFF]">
                <ProjectSchematic
                  variant={schematicVariant}
                  className="h-full w-full"
                />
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

        {hasLiveMedia && liveAssets.length > 1 ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {liveAssets.map((item, idx) => {
              const isSelected = idx === Math.min(selectedIndex, liveAssets.length - 1);
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -1, borderColor: "#FFFFFF" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedIndex(idx)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[2px] border px-2.5 py-1.5 text-[14px] uppercase tracking-[0.12em] transition-colors ${
                    isSelected
                      ? "border-[#FFFFFF] bg-[#FFFFFF] font-semibold text-[#171717]"
                      : "border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] hover:text-[#FFFFFF]"
                  }`}
                >
                  {item.type === "video" ? (
                    <Film className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <ImageIcon className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span className="tabular-nums-editorial">
                    {item.type === "video" ? "Video" : "Fig."}{" "}
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </motion.button>
              );
            })}
          </div>
        ) : (
          <span className="tabular-nums-editorial shrink-0 text-[14px] uppercase tracking-[0.16em] text-[#737373]">
            Fig. 01
          </span>
        )}
      </div>
    </div>
  );
}
