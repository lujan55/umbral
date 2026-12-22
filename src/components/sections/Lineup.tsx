import { getArtists, getSettings } from "@/content/fetch";
import type { Section } from "@/content/types";
import { ArtistCard } from "../ArtistCard";

export async function Lineup({ title, intro, featuredOnly, first }: Extract<Section, { _type: "lineup" }> & { first?: boolean }) {
  const H = first ? "h1" : "h2";
  const [all, settings] = await Promise.all([getArtists(), getSettings()]);
  const artists = featuredOnly ? all.filter((a) => a.featured) : all;
  const night = (d: number) => settings.days.find((x) => x.day === d)?.date ?? `Night ${d}`;

  return (
    <section className={`page-x pb-24 md:pb-32 ${first ? "pt-40" : "pt-24 md:pt-32"}`}>
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <H className="display text-[clamp(3.5rem,9vw,9rem)]">{title}</H>
        {intro ? <p className="max-w-sm text-lg text-muted">{intro}</p> : null}
      </div>
      <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {artists.map((artist) => (
          <li key={artist._id}>
            <ArtistCard artist={artist} nightLabel={night(artist.day)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
