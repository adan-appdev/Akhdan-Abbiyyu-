"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { realProjects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectGallery } from "./ProjectGallery";

export function ProjectDetail({ project: p }: { project: Project }) {
  // bergantian: ke-1 gambar kiri, ke-2 gambar kanan, dst.
  const flip = realProjects.findIndex((x) => x.slug === p.slug) % 2 === 1;
  const sections = [["Project Overview", p.overview], ["Background / Problem", p.background], ["Goals", p.goals], ["My Role", p.role]].filter(([, v]) => v);
  const empty = !sections.length && !p.features.length && !p.technologies.length;

  return (
    <article className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={cn("min-w-0 lg:sticky lg:top-24", flip && "lg:order-2")}><ProjectGallery project={p} /></div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="min-w-0 space-y-8">
        <header>
          <p className="meta">{p.category}</p>
          <h1 className="mt-2 text-[clamp(2rem,7vw,3.25rem)] font-extrabold leading-[1.05]">{p.title}</h1>
          {p.shortDescription && <p className="mt-4 leading-7 text-muted">{p.shortDescription}</p>}
        </header>
        {sections.map(([title, text]) => (
          <section key={title}><h2 className="text-lg font-bold">{title}</h2><p className="mt-2 text-sm leading-7 text-muted">{text}</p></section>
        ))}
        {p.features.length > 0 && (
          <section className="glass rounded-2xl p-5">
            <h2 className="text-lg font-bold">Features</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
        )}
        {p.technologies.length > 0 && (
          <section>
            <h2 className="text-lg font-bold">Technology Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{p.technologies.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          </section>
        )}
        {empty && <p className="glass rounded-2xl p-5 text-sm leading-6 text-muted">Detail project ini sedang disiapkan.</p>}
        <div className="flex flex-wrap items-center gap-3">
          {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn btn-solid"><ExternalLink className="size-4" aria-hidden />Live Preview</a>}
          {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn"><Github className="size-4" aria-hidden />Source Code</a>}
          {!p.liveUrl && !p.githubUrl && p.categoryId !== "graphic" && p.categoryId !== "video" && <p className="meta">Tautan demo dan source code belum tersedia.</p>}
        </div>
      </motion.div>
    </article>
  );
}
