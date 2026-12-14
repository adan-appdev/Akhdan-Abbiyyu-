"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import type { Project } from "@/data/projects";
import { Media } from "@/components/ui/Media";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

export function ProjectGallery({ project: p }: { project: Project }) {
  const images = Array.from(new Set([p.coverImage || p.thumbnail, ...p.gallery].filter(Boolean)));
  const [current, setCurrent] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const mobile = p.categoryId === "mobile";
  const frame = mobile ? "mx-auto aspect-[9/19] w-full max-w-64 rounded-[2rem] border-[7px] border-neutral-800 ring-1 ring-white/25"
    : p.categoryId === "graphic" ? "aspect-[4/5] rounded-2xl border border-line" : "aspect-video rounded-2xl border border-line";

  return (
    <div className="space-y-3">
      {p.videoUrl ? (
        <motion.div layoutId={`cover-${p.slug}`} className="overflow-hidden rounded-2xl border border-line bg-black">
          <video src={p.videoUrl} poster={p.coverImage || p.thumbnail || undefined} controls playsInline preload="metadata" className="aspect-video w-full" />
        </motion.div>
      ) : (
        <motion.div layoutId={`cover-${p.slug}`} className={cn("relative overflow-hidden", frame)}>
          <AnimatePresence initial={false}>
            <motion.div key={current} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Media src={images[current] ?? ""} alt={`${p.title} gambar ${current + 1}`} contain priority
                label={p.categoryId === "video" ? "Video belum ditambahkan" : undefined} />
            </motion.div>
          </AnimatePresence>
          {images.length > 0 && (
            <button type="button" onClick={() => setZoom(current)} aria-label="Perbesar gambar" className="group absolute inset-0">
              <span className="glass absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-black/60"><Expand className="size-4" /></span>
            </button>
          )}
        </motion.div>
      )}
      {images.length > 1 && !p.videoUrl && (
        <ul className="flex snap-x gap-2 overflow-x-auto pb-2">
          {images.map((src, i) => (
            <li key={src} className="shrink-0 snap-start">
              <button type="button" onClick={() => setCurrent(i)} aria-label={`Tampilkan gambar ${i + 1}`} aria-pressed={i === current}
                className={cn("block h-16 w-24 overflow-hidden rounded-lg border", i === current ? "border-paper" : "border-line opacity-60")}>
                <Media src={src} alt="" sizes="96px" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <Lightbox slides={images.map((src, i) => ({ src, alt: `${p.title} gambar ${i + 1}`, caption: p.title }))}
        index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} />
    </div>
  );
}
