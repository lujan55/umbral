import Link from "next/link";
import { getArtists, getSettings } from "@/content/fetch";
import { DISCIPLINE_LABEL, type Section } from "@/content/types";
import { nightMinutes, toMinutes } from "@/lib/time";

const START = toMinutes("20:00");
const END = nightMinutes("03:00");

/** Grilla de horarios por noche; cada barra se ubica según la hora real de inicio y fin. */
export async function Programme({ title, intro, first }: Extract<Section, { _type: "programme" }> & { first?: boolean }) {
  const H = first ? "h1" : "h2";
  const H2 = first ? "h2" : "h3";
  const [artists, settings] = await Promise.all([getArtists(), getSettings()]);
  const pos = (t: string) => ((nightMinutes(t) - START) / (END - START)) * 100;
  const hours = ["20:00", "22:00", "00:00", "02:00"];

  return (
    <section className={`page-x pb-24 ${first ? "pt-40" : "pt-24"}`}>
      <H className="display text-[clamp(4rem,12vw,12rem)]">{title}</H>
      {intro ? <p className="mt-6 max-w-lg text-lg text-muted">{intro}</p> : null}

      <div className="mt-20 space-y-20">
        {settings.days.map((day) => {
          const slots = artists.filter((a) => a.day === day.day);
          return (
            <div key={day.day}>
              <div className="flex items-baseline justify-between border-b border-line pb-4">
                <H2 className="display text-5xl md:text-6xl">{day.label}</H2>
                <p className="eyebrow text-muted">{day.date}</p>
              </div>
              <div aria-hidden className="relative mt-4 hidden h-5 md:block">
                {hours.map((h) => (
                  <span key={h} className="eyebrow absolute border-l border-line pl-2 text-muted" style={{ left: `${pos(h)}%` }}>
                    {h}
                  </span>
                ))}
              </div>
              <ul className="mt-2 space-y-2">
                {slots.map((a) => (
                  <li key={a._id} className="relative md:h-16">
                    <Link
                      href={`/artists/${a.slug}`}
                      transitionTypes={["nav-forward"]}
                      className="group flex items-center justify-between gap-4 border border-line bg-bg-2 px-4 py-3 transition-colors hover:border-[var(--artist)] md:absolute md:inset-y-0 md:py-0"
                      style={
                        { left: `${pos(a.start)}%`, width: `${pos(a.end) - pos(a.start)}%`, "--artist": a.color } as React.CSSProperties
                      }
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: a.color }} />
                        <span className="truncate font-semibold">{a.name}</span>
                      </span>
                      <span className="eyebrow shrink-0 text-muted">
                        <span className="md:hidden">{a.stage} · </span>
                        {a.start}–{a.end}
                        <span className="sr-only">
                          , {a.stage}, {DISCIPLINE_LABEL[a.discipline]}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
