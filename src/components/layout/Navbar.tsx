"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const links = [
  ["home", "Home"], ["about", "About"], ["portfolio", "Portfolio"],
  ["activities", "Activities"], ["achievements", "Achievements"], ["contact", "Contact"],
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/projects")) { setActive("portfolio"); return; }
    if (pathname.startsWith("/activities")) { setActive("activities"); return; }
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current = "home";
        for (const [id] of links) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); cancelAnimationFrame(frame); };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  const item = (id: string, label: string, mobile: boolean) => (
    <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined}
      className={cn("relative font-mono text-xs transition-colors hover:text-paper",
        mobile ? "flex min-h-12 items-center rounded-xl px-4" : "px-3 py-2",
        active === id ? "text-paper" : "text-muted", mobile && active === id && "bg-white/8")}>
      {label}
      {!mobile && active === id && <motion.span layoutId="nav-line" className="absolute inset-x-3 -bottom-0.5 h-px bg-paper" />}
    </Link>
  );

  return (
    <>
      {/* Desktop: pill di atas. Mobile: bar ringkas di atas, menu muncul dari bawah (mudah dijangkau). */}
      <nav aria-label="Utama" className="fixed inset-x-3 top-3 z-40 mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border border-line bg-ink/75 pl-4 pr-2 glass-blur lg:pr-4">
        <Link href="/#home" aria-label="Beranda" className="flex items-center"><Logo /></Link>
        <div className="hidden gap-1 lg:flex">{links.map(([id, l]) => item(id, l, false))}</div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? "Tutup menu" : "Buka menu"} className="grid size-11 place-items-center rounded-full lg:hidden">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />
            <motion.div id="mobile-menu" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}
              className="fixed inset-x-3 bottom-3 z-40 mx-auto grid max-h-[calc(100dvh-6rem)] max-w-md grid-cols-2 gap-1 overflow-y-auto rounded-3xl border border-line bg-ink-2/95 p-3 glass-blur lg:hidden">
              {links.map(([id, l]) => item(id, l, true))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
