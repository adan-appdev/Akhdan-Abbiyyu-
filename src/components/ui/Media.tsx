import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Gambar asli bila ada, placeholder jujur bila belum. Parent mengatur ukuran. */
export function Media({ src, alt, contain, sizes = "(max-width: 768px) 100vw, 50vw", priority, label = "Gambar belum ditambahkan", className }:
  { src: string; alt: string; contain?: boolean; sizes?: string; priority?: boolean; label?: string; className?: string }) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-ink-2", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} draggable={false}
          className={contain ? "object-contain" : "object-cover"} />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 text-center">
          <ImageIcon className="size-6 text-white/30" aria-hidden />
          <span className="meta !text-[0.625rem]">{label}</span>
        </div>
      )}
    </div>
  );
}
