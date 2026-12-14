"use client";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SocialIcons } from "@/components/ui/Social";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-black">
      <div className="container-x py-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <p className="font-display text-sm font-bold">{profile.name}</p>
              <p className="meta">{profile.tagline}</p>
            </div>
          </div>
          <SocialIcons />
        </div>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
          <p className="meta" suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="btn shrink-0">
            Back to Top <ArrowUp className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
