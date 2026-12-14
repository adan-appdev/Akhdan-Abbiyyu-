"use client";
import { useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { User } from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/profile";

/** Kartu identitas menggantung: berayun pelan, bisa ditarik, lalu memantul kembali. */
export function HangingCard() {
  const reduced = useReducedMotion();
  const rotate = useMotionValue(0);
  const start = useRef<{ x: number; r: number } | null>(null);

  const release = () => {
    if (!start.current) return;
    start.current = null;
    animate(rotate, 0, { type: "spring", stiffness: 60, damping: 4, mass: 1 });
  };

  return (
    <motion.div initial={reduced ? false : { y: "-110%" }} animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 45, damping: 10, delay: 0.3 }} className="flex justify-center">
      <motion.div className="origin-top" animate={reduced ? undefined : { rotate: [-1.6, 1.6, -1.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
        <motion.div style={{ rotate }} className="flex origin-top cursor-grab touch-pan-y select-none flex-col items-center active:cursor-grabbing"
          onPointerDown={(e) => { rotate.stop(); e.currentTarget.setPointerCapture(e.pointerId); start.current = { x: e.clientX, r: rotate.get() }; }}
          onPointerMove={(e) => { if (start.current) rotate.set(Math.max(-24, Math.min(24, start.current.r - (e.clientX - start.current.x) * 0.15))); }}
          onPointerUp={release} onPointerCancel={release}>
          {/* tali */}
          <div aria-hidden className="relative h-24 w-8 overflow-hidden border-x border-white/15 bg-[#050505] lg:h-44">
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 whitespace-nowrap font-mono text-[0.625rem] font-bold tracking-[0.3em] text-white/70">
              AKHDAN • ID CARD • AKHDAN • ID CARD
            </span>
          </div>
          {/* pengait */}
          <div aria-hidden className="h-4 w-11 rounded-md bg-gradient-to-b from-neutral-300 to-neutral-600" />
          <div aria-hidden className="h-5 w-3 bg-neutral-500" />
          <div className="-mt-1 w-[min(68vw,17rem)] rounded-[1.4rem] border border-white/40 bg-neutral-100 p-2.5 shadow-[0_40px_60px_-25px_#000,0_0_60px_-20px_rgb(255_255_255/0.25)]">
            <div aria-hidden className="mx-auto mb-2.5 h-2 w-12 rounded-full bg-ink" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-ink-2">
              {profile.photo ? (
                <Image src={profile.photo} alt={`Foto ${profile.name}`} fill priority sizes="272px" draggable={false} className="object-cover grayscale" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,#2a2a2a,#0c0c0c_60%)]">
                  <User className="size-20 text-white/25" strokeWidth={1} aria-hidden />
                  <span className="meta">Foto belum ditambahkan</span>
                </div>
              )}
            </div>
            <div className="px-1 pb-0.5 pt-2.5 text-ink">
              <p className="font-display text-sm font-extrabold leading-tight">{profile.name}</p>
              <p className="font-mono text-[0.625rem] text-neutral-600">{profile.school}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
