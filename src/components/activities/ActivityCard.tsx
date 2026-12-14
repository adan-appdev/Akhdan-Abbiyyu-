import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { Activity } from "@/data/activities";
import { Media } from "@/components/ui/Media";

export function ActivityCard({ activity: a }: { activity: Activity }) {
  return (
    <Link href={`/activities/${a.slug}`}
      className="group glass hover-line flex h-full flex-col overflow-hidden rounded-2xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1">
      <div className="relative min-h-48 flex-1 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
          <Media src={a.cover} alt={a.title} sizes="(max-width: 640px) 100vw, 50vw" label="Foto belum ditambahkan" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/40" />
      </div>
      <div className="p-4">
        <h3 className="text-base font-bold">{a.title}</h3>
        <p className="meta mt-2 flex flex-wrap gap-x-4 gap-y-1 !text-[0.6875rem]">
          <span className="flex items-center gap-1.5"><CalendarDays className="size-3" aria-hidden />{a.date || "Tanggal belum diisi"}</span>
          <span className="flex items-center gap-1.5"><MapPin className="size-3" aria-hidden />{a.location || "Lokasi belum diisi"}</span>
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{a.summary}</p>
      </div>
    </Link>
  );
}
