"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Globe, User } from "lucide-react";
import { profile } from "@/data/profile";

/** Layar pembuka seperti video referensi. Sekali per sesi, bisa dilewati. */
export function Intro() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("intro"); sessionStorage.setItem("intro", "1"); } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced || window.location.hash) { setShow(false); return; }
    const t = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div id="intro" onClick={() => setShow(false)}
          exit={{ y: "-100%" }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-black px-6 text-center">
          <div className="flex gap-3">
            {[Code2, User, Globe].map((Icon, i) => (
              <motion.span key={i} className="glass grid size-11 place-items-center rounded-full"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 * i }}>
                <Icon className="size-4" aria-hidden />
              </motion.span>
            ))}
          </div>
          <p className="font-display text-[clamp(1.5rem,6vw,3rem)] font-extrabold leading-tight">
            {["Welcome to my", "Portfolio Website"].map((line, i) => (
              <motion.span key={line} className="block" initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.45 + i * 0.35, duration: 0.6 }}>
                {line}
              </motion.span>
            ))}
          </p>
          <motion.p className="chip" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>{profile.tagline}</motion.p>
          <button type="button" className="meta absolute bottom-8 p-3">Lewati</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
