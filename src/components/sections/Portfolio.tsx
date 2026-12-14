import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories, projects } from "@/data/projects";

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20">
      <div className="container-x">
        <SectionHeading center title="Portfolio Showcase" description="Karya saya dalam pengembangan web, aplikasi mobile, desain grafis, dan video." />
        <nav aria-label="Kategori portfolio" className="glass mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-1 rounded-2xl p-1.5 sm:grid-cols-4">
          {categories.map((c) => (
            <a key={c.id} href={`#portfolio-${c.id}`} className="grid min-h-11 place-items-center rounded-xl px-2 text-center font-mono text-[0.6875rem] text-muted transition-colors hover:bg-white/10 hover:text-paper">
              {c.title.replace(" Development", " Dev")}
            </a>
          ))}
        </nav>
      </div>
      {categories.map((c) => (
        <section key={c.id} id={`portfolio-${c.id}`} className="pt-16">
          <Reveal className="container-x mb-4">
            <h3 className="text-2xl font-extrabold sm:text-3xl">{c.title}</h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{c.description}</p>
          </Reveal>
          <ProjectCarousel label={c.title} items={projects.filter((p) => p.categoryId === c.id)} />
        </section>
      ))}
    </section>
  );
}
