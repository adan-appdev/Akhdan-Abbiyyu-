"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { HangingCard } from "./HangingCard";

function Typewriter({ words }: { words: string[] }) {
  const reduced = useReducedMotion();
  const [s, set] = useState({ word: 0, len: words[0].length, del: true });
  useEffect(() => {
    if (reduced) return;
    const full = words[s.word];
    const wait = !s.del && s.len === full.length ? 1600 : s.del ? 40 : 80;
    const t = setTimeout(() => set((p) => {
      if (!p.del) return p.len === words[p.word].length ? { ...p, del: true } : { ...p, len: p.len + 1 };
      return p.len === 0 ? { word: (p.word + 1) % words.length, len: 0, del: false } : { ...p, len: p.len - 1 };
    }), wait);
    return () => clearTimeout(t);
  }, [s, words, reduced]);
  return (
    <p className="h-6 font-mono text-sm text-paper sm:text-base">
      <span className="sr-only">{words.join(" & ")}</span>
      <span aria-hidden>{reduced ? words.join(" & ") : words[s.word].slice(0, s.len)}{!reduced && "_"}</span>
    </p>
  );
}

export function Hero() {
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="container-x grid min-h-dvh items-center gap-10 pb-20 pt-24 lg:grid-cols-[1.45fr_1fr] lg:pt-0">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
          className="min-w-0 space-y-6 lg:pt-20">
          <motion.p variants={item} className="meta flex items-center gap-2">
            <span className="size-2 rounded-full bg-paper shadow-[0_0_10px_2px_rgb(255_255_255/0.6)]" aria-hidden />
            {profile.availability}
          </motion.p>
          <motion.h1 variants={item} className="text-[clamp(1.55rem,7.4vw,3.25rem)] font-extrabold leading-[1.04]">
            {profile.headline.first} <span className="block text-neutral-500">{profile.headline.second}</span>
          </motion.h1>
          <motion.div variants={item} className="space-y-2">
            <p className="font-display text-base font-bold">{profile.name}</p>
            <Typewriter words={profile.roles} />
          </motion.div>
          <motion.p variants={item} className="max-w-xl text-sm leading-7 text-muted">{profile.intro}</motion.p>
          <motion.ul variants={item} className="flex flex-wrap gap-2" aria-label="Teknologi utama">
            {profile.highlights.map((h) => <li key={h} className="chip">{h}</li>)}
          </motion.ul>
          <motion.div variants={item} className="flex flex-col gap-3 min-[420px]:flex-row">
            <Link href="/#portfolio" className="btn btn-solid">Explore My Work</Link>
            <Link href="/#contact" className="btn">Contact Me</Link>
          </motion.div>
        </motion.div>
        {/* lanyard digantung dari tepi atas layar */}
        <div className="lg:self-start"><HangingCard /></div>
      </div>
      <Link href="/#about" className="meta absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 p-2">
        Scroll
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><ArrowDown className="size-3.5" aria-hidden /></motion.span>
      </Link>
    </section>
  );
}
