"use client";
import { useState } from "react";
import { Check, Copy, Github, Instagram, Linkedin, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact, whatsappUrl } from "@/data/contact";

const handle = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function Contact() {
  const [status, setStatus] = useState<"" | "ok" | "fail">("");
  const wa = whatsappUrl();
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setStatus("ok"); }
    catch { setStatus("fail"); }
    setTimeout(() => setStatus(""), 2500);
  };
  const socials = [
    ["GitHub", contact.github, Github], ["LinkedIn", contact.linkedin, Linkedin], ["Instagram", contact.instagram, Instagram],
  ] as const;
  const card = "glass flex min-h-20 items-center gap-4 rounded-2xl p-4";

  return (
    <section id="contact" className="container-x py-20">
      <SectionHeading center title="Let's Create Something Together."
        description="Have an idea, a project, or an opportunity? Feel free to connect with me through my social platforms." />
      <Reveal className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
        <div className="glass rounded-2xl p-5 sm:col-span-2">
          {wa ? (
            <a href={wa} target="_blank" rel="noreferrer" className="btn btn-solid w-full"><MessageCircle className="size-4" aria-hidden />Chat on WhatsApp</a>
          ) : (
            <p className="flex items-center gap-4 text-sm text-muted"><MessageCircle className="size-5 shrink-0" aria-hidden />WhatsApp: nomor belum ditambahkan.</p>
          )}
        </div>
        <div className={`${card} sm:col-span-2`}>
          <Mail className="size-5 shrink-0" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="meta">Email</p>
            {contact.email ? <a href={`mailto:${contact.email}`} className="block break-all text-sm font-semibold hover:underline">{contact.email}</a>
              : <p className="text-sm text-muted">Belum ditambahkan.</p>}
          </div>
          {contact.email && (
            <button type="button" onClick={copy} className="btn shrink-0">
              {status === "ok" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              <span aria-live="polite">{status === "ok" ? "Tersalin" : status === "fail" ? "Gagal, salin manual" : "Salin"}</span>
            </button>
          )}
        </div>
        {socials.map(([label, url, Icon]) => url ? (
          <a key={label} href={url} target="_blank" rel="noreferrer" className={`${card} hover-line ${label === "GitHub" ? "sm:col-span-2" : ""}`}>
            <Icon className="size-5 shrink-0" aria-hidden />
            <span className="min-w-0 flex-1"><span className="meta block">{label}</span><span className="block break-all text-sm font-semibold">{handle(url)}</span></span>
            <ArrowUpRight className="size-4 shrink-0 text-muted" aria-hidden />
          </a>
        ) : (
          <div key={label} className={`${card} border-dashed`}>
            <Icon className="size-5 shrink-0 text-muted" aria-hidden />
            <span><span className="meta block">{label}</span><span className="text-sm text-muted">Belum ditambahkan.</span></span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
