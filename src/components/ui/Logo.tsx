"use client";
import { useState } from "react";
import { ImageIcon } from "lucide-react";

/** Memakai /public/images/logo.png. Jika belum ada, tampil ikon netral (restart/build ulang setelah menambah logo). */
export function Logo() {
  const [failed, setFailed] = useState(!process.env.HAS_LOGO);
  if (failed)
    return (
      <span className="grid size-9 place-items-center rounded-lg border border-dashed border-white/25">
        <ImageIcon className="size-4 text-white/40" aria-hidden />
      </span>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/images/logo.png" alt="" className="h-9 w-24 object-contain object-left" onError={() => setFailed(true)} />;
}
