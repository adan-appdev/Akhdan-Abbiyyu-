"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { Project } from "@/data/projects";
import { Media } from "@/components/ui/Media";
import { useShared } from "@/components/layout/Providers";
import { cn } from "@/lib/utils";

export function ProjectCard({ project: p, instance, duplicate }: { project: Project; instance: string; duplicate: boolean }) {
  const { activeKey, setActiveKey } = useShared();
  const mobile = p.categoryId === "mobile";
  const video = p.categoryId === "video";
  const poster = p.categoryId === "graphic";

  const visual = (
    <motion.div layoutId={activeKey === instance ? `cover-${p.slug}` : undefined}
      className={cn("relative overflow-hidden",
        mobile ? "mx-auto aspect-[9/19] w-40 rounded-[1.6rem] border-[5px] border-neutral-800 ring-1 ring-white/25"
          : poster ? "aspect-[4/5] rounded-xl" : "aspect-video rounded-xl")}>
      <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
        <Media src={p.thumbnail} alt={`Thumbnail ${p.title}`} contain={mobile} sizes="340px" />
      </div>
      {video && (
        <span className="absolute inset-0 grid place-items-center" aria-hidden>
          <span className="grid size-12 -translate-y-1 place-items-center rounded-full border border-white/30 bg-black/60"><Play className="size-4 fill-current" /></span>
        </span>
      )}
    </motion.div>
  );

  const body = (
    <>
      {visual}
      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="meta !text-[0.6875rem]">{p.category}</p>
        <h4 className="mt-1 font-display text-lg font-bold">{p.title}</h4>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
          {p.placeholder ? "Karya belum ditambahkan." : p.shortDescription || "Deskripsi akan segera ditambahkan."}
        </p>
        {p.technologies.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">{p.technologies.slice(0, 4).map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        )}
        {!p.placeholder && <span className="btn mt-auto self-end !min-h-10 translate-y-0">View Details</span>}
      </div>
    </>
  );

  const cls = cn("group glass flex w-[min(78vw,21rem)] flex-col rounded-2xl p-3", poster && "!w-[min(70vw,17rem)]", mobile && "!w-[min(70vw,17rem)]");
  if (p.placeholder) return <article className={cn(cls, "border-dashed")}>{body}</article>;
  return (
    <Link href={`/projects/${p.slug}`} scroll={false} prefetch={!duplicate} draggable={false} tabIndex={duplicate ? -1 : undefined}
      onClick={() => setActiveKey(instance)} className={cn(cls, "hover-line")}>
      {body}
    </Link>
  );
}
