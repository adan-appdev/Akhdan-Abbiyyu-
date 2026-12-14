import { Clapperboard, Globe, PenTool, Shapes, Smartphone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";

const icons = { mobile: Smartphone, web: Globe, uiux: PenTool, graphic: Shapes, video: Clapperboard };

export function Skills() {
  return (
    <section id="skills" className="container-x py-20">
      <SectionHeading title="What I Do." center />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skills.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <Reveal key={s.title} delay={(i % 3) * 0.08} className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "sm:col-span-2 lg:col-span-2")}>
              <article className="glass hover-line h-full rounded-2xl p-6">
                <Icon className="size-6" aria-hidden />
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{s.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{s.items.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
