"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import type { Activity } from "@/data/activities";
import { Media } from "@/components/ui/Media";
import { Lightbox } from "@/components/ui/Lightbox";

export function ActivityDetail({ activity: a }: { activity: Activity }) {
  const [zoom, setZoom] = useState<number | null>(null);
  const blocks = [["Deskripsi", a.description], ["Tujuan kegiatan", a.goals]];
  return (
    <article className="container-x max-w-4xl pb-10 pt-24">
      <Link href="/#activities" className="btn mb-8"><ArrowLeft className="size-4" aria-hidden />Back</Link>
      <div className="aspect-video overflow-hidden rounded-2xl border border-line"><Media src={a.cover} alt={a.title} priority label="Foto belum ditambahkan" /></div>
      <p className="meta mt-8">{a.category}</p>
      <h1 className="mt-2 text-[clamp(2rem,7vw,3.25rem)] font-extrabold leading-[1.05]">{a.title}</h1>
      <p className="meta mt-4 flex flex-wrap gap-5">
        <span className="flex items-center gap-2"><CalendarDays className="size-4" aria-hidden />{a.date || "Tanggal belum diisi"}</span>
        <span className="flex items-center gap-2"><MapPin className="size-4" aria-hidden />{a.location || "Lokasi belum diisi"}</span>
      </p>
      {a.placeholder && <p className="glass mt-8 rounded-2xl border-dashed p-5 text-sm text-muted">Cerita dan dokumentasi kegiatan ini belum ditambahkan.</p>}
      {blocks.filter(([, v]) => v).map(([t, v]) => (
        <section key={t} className="mt-8"><h2 className="text-xl font-bold">{t}</h2><p className="mt-3 leading-7 text-muted">{v}</p></section>
      ))}
      {a.learnings.length > 0 && (
        <section className="mt-8"><h2 className="text-xl font-bold">Yang dipelajari</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">{a.learnings.map((l) => <li key={l}>{l}</li>)}</ul></section>
      )}
      {a.gallery.length > 0 && (
        <section className="mt-10"><h2 className="text-xl font-bold">Gallery dokumentasi</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {a.gallery.map((src, i) => (
              <li key={src}><button type="button" onClick={() => setZoom(i)} aria-label={`Perbesar foto ${i + 1}`}
                className="glass hover-line block aspect-square w-full overflow-hidden rounded-xl"><Media src={src} alt={`${a.title} ${i + 1}`} sizes="33vw" /></button></li>
            ))}
          </ul></section>
      )}
      <Lightbox slides={a.gallery.map((src, i) => ({ src, alt: `${a.title} ${i + 1}`, caption: a.title }))} index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} />
    </article>
  );
}
