import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/CaseStudyView";
import { InteractiveDotGrid } from "@/components/InteractiveDotGrid";
import {
  PROFILE,
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/data/portfolio";
import { getAvailableMediaMap } from "@/lib/media";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Case Study Not Found — ${PROFILE.name}`,
    };
  }

  return {
    title: `${project.title} — ${PROFILE.name} (${PROFILE.alias})`,
    description: project.brief,
    openGraph: {
      title: `${project.title} — ${PROFILE.name}`,
      description: project.brief,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);
  const availableMedia = getAvailableMediaMap();

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#FFFFFF]">
      <InteractiveDotGrid />
      <CaseStudyView
        project={project}
        nextProject={nextProject}
        availableMedia={availableMedia}
      />
    </div>
  );
}
