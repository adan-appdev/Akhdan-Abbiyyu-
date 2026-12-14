"use client";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";

export type Slide = { src: string; alt: string; caption?: string };

export function Lightbox({ slides, index, onIndex, onClose }:
  { slides: Slide[]; index: number | null; onIndex: (i: number) => void; onClose: () => void }) {
  const open = index !== null && !!slides[index];
  const dialog = useRef<HTMLDivElement>(null);
  const go = useCallback((d: number) => {
    if (index !== null) onIndex((index + d + slides.length) % slides.length);
  }, [index, onIndex, slides.length]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector("button")?.focus();
    return () => { document.body.style.overflow = overflow; previous?.focus(); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); }
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") {
        const f = Array.from(dialog.current?.querySelectorAll("button") ?? []);
        const i = f.indexOf(document.activeElement as HTMLButtonElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
    };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [open, go, onClose]);

  if (typeof document === "undefined") return null;
  const round = "glass grid size-12 shrink-0 place-items-center rounded-full hover-line";
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div ref={dialog} role="dialog" aria-modal="true" aria-label={slides[index].alt}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex h-dvh flex-col bg-black/95 p-3 sm:p-6">
          <button type="button" onClick={onClose} aria-label="Tutup" className={`${round} self-end`}><X className="size-5" /></button>
          <motion.div key={index} className="relative min-h-0 flex-1 touch-pan-y"
            initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            drag={slides.length > 1 ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.5}
            onDragEnd={(_, i) => { if (i.offset.x < -60) go(1); else if (i.offset.x > 60) go(-1); }}>
            <Image src={slides[index].src} alt={slides[index].alt} fill sizes="100vw" className="object-contain" draggable={false} />
          </motion.div>
          <div className="mt-3 flex items-center justify-between gap-3">
            {slides.length > 1 ? <button type="button" onClick={() => go(-1)} aria-label="Sebelumnya" className={round}><ChevronLeft /></button> : <span />}
            <p className="meta line-clamp-3 text-center">{slides[index].caption} {slides.length > 1 && `(${index + 1}/${slides.length})`}</p>
            {slides.length > 1 ? <button type="button" onClick={() => go(1)} aria-label="Berikutnya" className={round}><ChevronRight /></button> : <span />}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
