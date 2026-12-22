import Link from "next/link";
import { ViewTransition } from "react";
import { DISCIPLINE_LABEL, type Artist } from "@/content/types";
import { ArtistArt } from "./ArtistArt";

export function ArtistCard({ artist, nightLabel }: { artist: Artist; nightLabel: string }) {
  return (
    <Link
      href={`/artists/${artist.slug}`}
      transitionTypes={["nav-forward"]}
      className="group block"
      style={{ "--artist": artist.color } as React.CSSProperties}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-bg-2">
        {/* Mismo nombre que en la ficha del artista: la imagen "viaja" entre páginas. */}
        <ViewTransition name={`art-${artist.slug}`} share="morph" default="none">
          <ArtistArt
            artist={artist}
            decorative
            className="h-full w-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
          />
        </ViewTransition>
        <span className="eyebrow absolute top-4 left-4 bg-bg/70 px-2 py-1 text-fg backdrop-blur-sm">
          {DISCIPLINE_LABEL[artist.discipline]}
        </span>
      </div>
      <div className="mt-4 flex items-end justify-between gap-4 border-b border-line pb-4">
        <h3 className="display text-4xl transition-[font-stretch,color] duration-500 ease-[var(--ease-out)] group-hover:text-[var(--artist)] group-hover:[font-stretch:100%] md:text-5xl">
          {artist.name}
        </h3>
        <p className="eyebrow shrink-0 pb-1 text-right text-muted">
          {nightLabel}
          <br />
          {artist.start}
        </p>
      </div>
    </Link>
  );
}
