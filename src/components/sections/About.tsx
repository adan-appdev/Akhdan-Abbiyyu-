import Link from "next/link";
import { Award, Code2, FileDown, Globe, User } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";
import { realProjects } from "@/data/projects";
import { achievements } from "@/data/achievements";
import { skills } from "@/data/skills";
import { Media } from "@/components/ui/Media";

export function About() {
  const [first, ...rest] = profile.name.split(" ");
  const stats = [
    { icon: Code2, value: realProjects.length, label: "Projects", href: "/#portfolio" },
    { icon: Award, value: achievements.length, label: "Certificates", href: "/#achievements" },
    { icon: Globe, value: skills.length, label: "Bidang keahlian", href: "/#skills" },
  ];
  return (
    <section id="about" className="container-x py-20">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Reveal className="order-2 md:order-1">
          <p className="meta mb-3">About Me</p>
          <h2 className="text-[clamp(2.25rem,7vw,4rem)] font-extrabold leading-[1.02]">
            {[first, ...rest].map((w) => <span key={w} className="block">{w}</span>)}
          </h2>
          <div className="mt-6 max-w-xl space-y-3 text-sm leading-7 text-muted">
            {profile.about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <div><dt className="meta">Sekolah</dt><dd className="font-semibold">{profile.school}</dd></div>
            <div><dt className="meta">Jurusan</dt><dd className="font-semibold">{profile.major}</dd></div>
          </dl>
          <div className="mt-7 flex flex-wrap gap-3">
            {profile.cvUrl && <a href={profile.cvUrl} download className="btn btn-solid"><FileDown className="size-4" aria-hidden />Download CV</a>}
            <Link href="/#portfolio" className="btn"><Code2 className="size-4" aria-hidden />View Projects</Link>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="order-1 flex w-full justify-center md:order-2">
          <div className="glass aspect-square w-[min(60vw,18rem)] md:w-full md:max-w-72 overflow-hidden rounded-full p-2">
            {profile.aboutPhoto || profile.photo ? (
              <Media src={profile.aboutPhoto || profile.photo} alt={`Foto ${profile.name}`} sizes="288px" className="rounded-full grayscale" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#333,#0c0c0c_65%)]">
                <User className="size-16 text-white/25" strokeWidth={1} aria-hidden />
                <span className="meta">Foto belum ditambahkan</span>
              </div>
            )}
          </div>
        </Reveal>
      </div>
      <Reveal className="mt-12 grid gap-4 sm:grid-cols-3">
        {stats.map(({ icon: Icon, value, label, href }) => (
          <Link key={label} href={href} className="glass hover-line rounded-2xl p-5">
            <span className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-full bg-white/8"><Icon className="size-4" aria-hidden /></span>
              <span className="font-display text-3xl font-extrabold">{value}</span>
            </span>
            <span className="meta mt-4 block">{label}</span>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
