"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

/** Detail yang dibuka dari beranda: beranda tetap ada di belakang, jadi thumbnail bisa "mengembang". */
export function ProjectOverlay({ title, children }: { title: string; children: React.ReactNode }) {
  const router = useRouter();
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // kembali (Back) harus mendarat di posisi semula, bukan di awal section #hash
    const y = window.scrollY;
    let wentBack = false;
    const pop = () => (wentBack = true);
    window.addEventListener("popstate", pop);
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    back.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => e.key === "Escape" && router.back();
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.documentElement.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
      window.removeEventListener("popstate", pop);
      if (wentBack) {
        const restore = () => window.scrollTo({ top: y, behavior: "instant" });
        requestAnimationFrame(restore);
        setTimeout(restore, 80);
      }
    };
  }, [router]);

  return (
    <motion.div role="dialog" aria-modal="true" aria-label={title} layoutScroll className="fixed inset-0 z-[35] overflow-y-auto overflow-x-hidden">
      <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 -z-10 bg-ink" />
      <div className="container-x pb-20 pt-24">
        <button ref={back} type="button" onClick={() => router.back()} className="btn mb-8">
          <ArrowLeft className="size-4" aria-hidden />Back
        </button>
        {children}
      </div>
    </motion.div>
  );
}
