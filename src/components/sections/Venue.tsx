import type { Section } from "@/content/types";

export function Venue({ title, text, facts, first }: Extract<Section, { _type: "venue" }> & { first?: boolean }) {
  const H = first ? "h1" : "h2";
  return (
    <section className={`page-x grid gap-12 border-t border-line pb-24 md:pb-32 ${first ? "pt-40" : "pt-24 md:pt-32"} md:grid-cols-2 `}>
      <div>
        <H className="display text-[clamp(3rem,7vw,7rem)]">{title}</H>
        <p className="mt-8 max-w-lg text-lg leading-relaxed text-fg/80">{text}</p>
      </div>
      <dl className="grid content-end gap-px self-end bg-line sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label} className="bg-bg p-6">
            <dt className="eyebrow text-muted">{f.label}</dt>
            <dd className={`display mt-3 text-accent ${f.value.length > 6 ? "text-3xl" : "text-5xl"}`}>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
