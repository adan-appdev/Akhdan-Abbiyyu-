"use client";
import { useState } from "react";
import { Award } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { Media } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/data/achievements";

export function Achievements() {
  const [zoom, setZoom] = useState<number | null>(null);
  return (
    <section id="achievements" className="container-x py-20">
      <SectionHeading center title="Achievements & Certifications." />
      {achievements.length === 0 ? (
        <div className="glass mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 rounded-2xl border-dashed p-10 text-center">
          <Award className="size-8 text-white/40" aria-hidden />
          <p className="text-sm text-muted">Sertifikat dan prestasi belum ditambahkan.</p>
        </div>
      ) : (
        <ul className="mt-10 grid gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <li key={a.image} className="glass hover-line rounded-2xl p-3">
              <button type="button" onClick={() => setZoom(i)} aria-label={`Perbesar ${a.title}`} className="group block aspect-[4/3] w-full overflow-hidden rounded-xl">
                <div className="h-full transition-transform duration-500 group-hover:scale-105"><Media src={a.image} alt={a.title} contain sizes="(max-width: 1024px) 50vw, 33vw" /></div>
              </button>
              <h3 className="mt-3 font-bold">{a.title}</h3>
              <p className="meta mt-1">{a.issuer}{a.issuer && a.year && ", "}{a.year}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{a.description}</p>
            </li>
          ))}
        </ul>
      )}
      <Lightbox slides={achievements.map((a) => ({ src: a.image, alt: a.title, caption: a.title }))} index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} />
    </section>
  );
}
