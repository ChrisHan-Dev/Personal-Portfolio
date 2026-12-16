# Han To Phong — Personal Portfolio

Monochrome editorial portfolio for a Mechatronics, Robotics & Automation Engineer, built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lucide**.

## Highlights

- **Hero** — large `ReagaVintage` name lockup with a grayscale portrait frame (parallax + hover zoom, monogram fallback).
- **Experience timeline** — interactive S-curve with 5 milestones and an SVG robotic arm. The arm is driven by joint angles (forward kinematics), so its links never detach, and its gripper points at the hovered or selected milestone.
- **Proof of Work**, **Stack matrix** and **Contact** sections, plus per-project case study pages (`/projects/[slug]`).
- Left section index rail, top bar with CV / LinkedIn / GitHub actions, and an interactive dot-grid background.

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

## Project Structure

```
public/
  CV_HanToPhong.pdf      # downloadable CV
  fonts/                 # ReagaVintage font
  media/                 # screenshots, videos, portrait.jpg
src/
  app/                   # layout, home page, project pages
  components/            # HeroIntro, TopBar, SectionIndexRail, ExperienceLedger, ...
  data/portfolio.ts      # all profile, experience and project content
  lib/media.ts           # detects which media files exist
```

## Editing Content

All text content (profile, experience, projects, section index) lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Media Assets

Put files in `public/media/`:

- `portrait.jpg` — hero portrait (4:5 works best). If missing, a minimal `HP` monogram is shown.
- Project screenshots and videos — see [`public/media/README.md`](public/media/README.md) for the expected filenames. Missing files fall back to clean placeholders.

## Experience Timeline Notes

Geometry lives at the top of [`src/components/ExperienceLedger.tsx`](src/components/ExperienceLedger.tsx):

- `NODE_GEOMETRY` — milestone positions on the 1000×540 SVG canvas.
- `S_CURVE_PATH` — the winding path.
- `ARM_BASE`, `LINK_1`, `FOREARM_BASE`, `MAX_REACH` — robotic arm dimensions and reach.

## Deployment

Deploys as a standard Next.js app (for example on Vercel): connect the repository and use the default build settings.
