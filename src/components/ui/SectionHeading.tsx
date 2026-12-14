export function SectionHeading({ title, description, center }: { title: string; description?: string; center?: boolean }) {
  return (
    <header className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="text-[clamp(1.5rem,6.4vw,3.25rem)] font-extrabold leading-[1.1]">{title}</h2>
      {description && <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{description}</p>}
    </header>
  );
}
