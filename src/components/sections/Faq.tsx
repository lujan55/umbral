import type { Section } from "@/content/types";

/** <details> nativo: accesible por teclado y lector de pantalla sin JavaScript. */
export function Faq({ title, items, first }: Extract<Section, { _type: "faq" }> & { first?: boolean }) {
  const H = first ? "h1" : "h2";
  return (
    <section
      className={`page-x grid gap-12 border-t border-line pb-24 md:pb-32 ${first ? "pt-40" : "pt-24 md:pt-32"} md:grid-cols-[1fr_2fr] `}
    >
      <H className="display text-[clamp(3rem,7vw,7rem)]">{title}</H>
      <div className="border-t border-line">
        {items.map((item) => (
          <details key={item.question} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium md:text-2xl [&::-webkit-details-marker]:hidden">
              {item.question}
              <span aria-hidden className="relative h-4 w-4 shrink-0">
                <span className="absolute inset-x-0 top-1/2 h-px bg-fg" />
                <span className="absolute inset-y-0 left-1/2 w-px bg-fg transition-transform duration-300 group-open:scale-y-0" />
              </span>
            </summary>
            <p className="max-w-2xl pb-8 text-lg leading-relaxed text-fg/75">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
