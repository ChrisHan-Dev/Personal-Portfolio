import fs from "node:fs";
import path from "node:path";
import { PROJECTS } from "@/data/portfolio";

/**
 * Checks which local media assets referenced in `PROJECTS` (primary media,
 * posters, and gallery items) actually exist under `public/`.
 * Runs only on the server (during SSG / RSC render) so missing assets render
 * clean monochrome architectural placeholders with zero broken image icons.
 */
export function getAvailableMediaMap(): Record<string, boolean> {
  const publicDir = path.join(process.cwd(), "public");
  const availability: Record<string, boolean> = {};

  const checkPath = (src?: string) => {
    if (!src || src in availability) return;
    if (!src.startsWith("/")) {
      availability[src] = false;
      return;
    }

    const relativePath = src.replace(/^\/+/, "");
    const resolved = path.resolve(publicDir, relativePath);

    // Guard against path traversal outside `public/`
    if (!resolved.startsWith(publicDir + path.sep)) {
      availability[src] = false;
      return;
    }

    try {
      availability[src] = fs.existsSync(resolved) && fs.statSync(resolved).isFile();
    } catch {
      availability[src] = false;
    }
  };

  for (const project of PROJECTS) {
    for (const asset of project.media) {
      checkPath(asset.src);
      checkPath(asset.poster);
    }
    if (project.gallery) {
      for (const item of project.gallery) {
        checkPath(item.src);
        checkPath(item.poster);
      }
    }
  }

  return availability;
}
