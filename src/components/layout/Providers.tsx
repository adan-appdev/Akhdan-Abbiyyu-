"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { LayoutGroup, MotionConfig } from "framer-motion";

/** Kartu carousel mana yang sedang jadi sumber transisi (kartu diduplikasi untuk loop). */
const SharedCtx = createContext<{ activeKey: string; setActiveKey: (k: string) => void }>({ activeKey: "", setActiveKey: () => {} });
export const useShared = () => useContext(SharedCtx);

export function Providers({ children }: { children: React.ReactNode }) {
  const [activeKey, setActiveKey] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = document.querySelector<HTMLElement>(".backdrop");
        el?.style.setProperty("--mx", `${e.clientX}px`);
        el?.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SharedCtx.Provider value={{ activeKey, setActiveKey }}>
        <LayoutGroup>{children}</LayoutGroup>
      </SharedCtx.Provider>
    </MotionConfig>
  );
}
