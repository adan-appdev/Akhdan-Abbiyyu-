import { ActivityCard } from "@/components/activities/ActivityCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { activities } from "@/data/activities";
import { cn } from "@/lib/utils";

export function Activities() {
  return (
    <section id="activities" className="container-x py-20">
      <SectionHeading title="Beyond The Screen." description="Seminar, workshop, organisasi, PKL, dan kegiatan lain di luar layar." />
      <ul className="mt-10 grid auto-rows-[21rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {activities.map((a, i) => (
          // pola editorial berulang tiap 8 item
          <li key={a.slug} className={cn([0, 5, 6, 7].includes(i % 8) && "lg:col-span-2")}>
            <Reveal delay={(i % 4) * 0.06} className="h-full"><ActivityCard activity={a} /></Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
