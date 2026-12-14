import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { ProjectOverlay } from "@/components/projects/ProjectOverlay";
import { getProject, realProjects } from "@/data/projects";

export const generateStaticParams = () => realProjects.map((p) => ({ slug: p.slug }));

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return <ProjectOverlay title={project.title}><ProjectDetail project={project} /></ProjectOverlay>;
}
