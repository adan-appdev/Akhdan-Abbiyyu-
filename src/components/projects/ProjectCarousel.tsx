"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { animate, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

const SPEED = 34; // px per detik
const GAP = 16;

export function ProjectCarousel({ items, label }: { items: Project[]; label: string }) {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLUListElement>(null);
  const offset = useRef(0);
  const loop = useRef(0);
  const state = useRef({ hover: false, focus: false, down: false, visible: true, holdUntil: 0, lastX: 0, startX: 0, startY: 0, moved: false, dragging: false, velocity: 0 });
  const [copies, setCopies] = useState(3);

  const paint = useCallback(() => {
    const w = loop.current;
    if (w) offset.current = ((offset.current % w) + w) % w;
    if (track.current) track.current.style.transform = `translate3d(${-offset.current}px,0,0)`;
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      if (!first.current || !root.current) return;
      loop.current = first.current.offsetWidth + GAP;
      setCopies(Math.max(2, Math.ceil(root.current.offsetWidth / loop.current) + 1));
      paint();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root.current!);
    ro.observe(first.current!);
    return () => ro.disconnect();
  }, [paint]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (state.current.visible = e.isIntersecting));
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  const paused = pathname !== "/"; // diam saat detail terbuka agar transisi kembali tepat
  useEffect(() => {
    if (reduced || paused) return;
    let frame = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const s = state.current;
      if (s.visible && !s.hover && !s.focus && !s.down) {
        if (Math.abs(s.velocity) > 8) { offset.current += s.velocity * dt; s.velocity *= Math.pow(0.04, dt); }
        else if (now > s.holdUntil) offset.current += SPEED * dt;
        else { frame = requestAnimationFrame(tick); return; }
        paint();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, paused, paint]);

  const step = (dir: number) => {
    const card = first.current?.firstElementChild as HTMLElement | null;
    if (!card) return;
    const from = offset.current;
    state.current.velocity = 0;
    state.current.holdUntil = performance.now() + 2500;
    animate(from, from + dir * (card.offsetWidth + GAP), {
      duration: reduced ? 0 : 0.45, ease: "easeOut",
      onUpdate: (v) => { offset.current = v; paint(); },
    });
  };
  const down = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    Object.assign(state.current, { down: true, moved: false, dragging: false, velocity: 0, startX: e.clientX, startY: e.clientY, lastX: e.clientX });
  };
  const move = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.down) return;
    if (!s.dragging) {
      const dx = Math.abs(e.clientX - s.startX);
      if (dx < 6 || dx < Math.abs(e.clientY - s.startY)) return;
      s.dragging = s.moved = true;
      root.current?.setPointerCapture(e.pointerId);
    }
    const d = s.lastX - e.clientX;
    s.lastX = e.clientX;
    offset.current += d;
    s.velocity = Math.max(-1400, Math.min(1400, d * 60));
    paint();
  };
  const up = () => { const s = state.current; s.down = false; s.holdUntil = performance.now() + 1200; };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={root} className="cursor-grab touch-pan-y select-none overflow-hidden py-3 active:cursor-grabbing"
        onPointerEnter={(e) => e.pointerType === "mouse" && (state.current.hover = true)}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") { state.current.hover = false; if (!state.current.dragging) state.current.down = false; } }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onClickCapture={(e) => { if (state.current.moved) { e.preventDefault(); e.stopPropagation(); state.current.moved = false; } }}
        onDragStart={(e) => e.preventDefault()}
        onFocus={(e) => {
          if (!e.target.matches(":focus-visible")) return;
          state.current.focus = true;
          // geser kartu yang difokus keyboard ke tepi kiri
          e.currentTarget.scrollLeft = 0;
          const card = e.target.closest("li");
          if (card) { offset.current += card.getBoundingClientRect().left - e.currentTarget.getBoundingClientRect().left - 20; paint(); }
        }}
        onBlur={() => (state.current.focus = false)}>
        <div ref={track} className="flex w-max gap-4 will-change-transform">
          {Array.from({ length: copies }, (_, copy) => (
            <ul key={copy} ref={copy === 0 ? first : undefined} className="flex gap-4" aria-hidden={copy > 0 || undefined}>
              {items.map((p) => <li key={p.slug} className="flex"><ProjectCard project={p} instance={`${p.slug}:${copy}`} duplicate={copy > 0} /></li>)}
            </ul>
          ))}
        </div>
      </div>
      <div className="container-x mt-2 flex justify-end gap-2">
        {[-1, 1].map((d) => (
          <button key={d} type="button" onClick={() => step(d)} aria-label={`${label}: ${d < 0 ? "sebelumnya" : "berikutnya"}`}
            className="glass hover-line grid size-11 place-items-center rounded-full">
            {d < 0 ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
          </button>
        ))}
      </div>
    </div>
  );
}
