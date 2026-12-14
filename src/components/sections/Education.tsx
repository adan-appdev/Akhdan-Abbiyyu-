import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education";
import { cn } from "@/lib/utils";

export function Education() {
  return (
    <section id="education" className="container-x grid gap-10 py-20 md:grid-cols-[1fr_1.5fr]">
      <SectionHeading title="Education Journey" description="Perjalanan belajar saya." />
      <ol className="relative space-y-5 border-l border-line pl-6">
        {education.map((e, i) => (
          <li key={e.institution} className="relative">
            <span aria-hidden className={cn("absolute -left-[1.85rem] top-7 size-2.5 rounded-full border border-white/60", e.placeholder ? "bg-ink" : "bg-paper")} />
            <Reveal delay={i * 0.1}>
              <article className={cn("glass rounded-2xl p-5", e.placeholder ? "border-dashed opacity-70" : "hover-line")}>
                <p className="meta">{e.placeholder ? "Slot kosong" : e.years || "Tahun belum diisi"}</p>
                <h3 className="mt-2 text-xl font-bold">{e.institution}</h3>
                {e.level && <p className="mt-1 text-sm">{e.level}</p>}
                {e.major && <p className="text-sm">{e.major}</p>}
                <p className="mt-3 text-sm leading-6 text-muted">{e.description}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
