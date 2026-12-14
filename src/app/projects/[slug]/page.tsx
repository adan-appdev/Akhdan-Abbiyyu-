import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { getProject, realProjects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => realProjects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.shortDescription || `${p.title}, project ${p.category}.` } : {};
}

export default async function Page({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return (
    <div className="container-x pt-24">
      <Link href="/#portfolio" className="btn mb-8"><ArrowLeft className="size-4" aria-hidden />Back</Link>
      <ProjectDetail project={project} />
    </div>
  );
}
