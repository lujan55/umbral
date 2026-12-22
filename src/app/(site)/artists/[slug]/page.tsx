import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition } from "react";
import { ArtistArt } from "@/components/ArtistArt";
import { PageTransition } from "@/components/PageTransition";
import { getArtist, getArtists, getSettings } from "@/content/fetch";
import { DISCIPLINE_LABEL } from "@/content/types";
import { markdownPath } from "@/lib/markdown";

export async function generateStaticParams() {
  return (await getArtists()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/artists/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const artist = await getArtist(slug);
  if (!artist) return {};
  const path = `/artists/${slug}`;
  return {
    title: artist.name,
    description: artist.bio[0],
    alternates: {
      canonical: path,
      types: { "text/markdown": markdownPath(path) },
    },
  };
}

export default function ArtistPage({ params }: PageProps<"/artists/[slug]">) {
  return (
    <PageTransition>
      <main id="content" className="page-x pt-28 pb-24">
        <Link href="/lineup" transitionTypes={["nav-back"]} className="eyebrow text-muted hover:text-fg">
          ← Lineup
        </Link>
        <Suspense fallback={<ArtistSkeleton />}>
          <ArtistDetail params={params} />
        </Suspense>
      </main>
    </PageTransition>
  );
}

function ArtistSkeleton() {
  return (
    <div aria-hidden className="mt-10 grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
      <div className="aspect-[4/5] w-full bg-bg-2" />
      <div className="space-y-6 pt-8">
        <div className="h-4 w-48 bg-bg-2" />
        <div className="h-32 w-3/4 bg-bg-2" />
      </div>
    </div>
  );
}

async function ArtistDetail({ params }: Pick<PageProps<"/artists/[slug]">, "params">) {
  const { slug } = await params;
  const [artists, settings] = await Promise.all([getArtists(), getSettings()]);
  const index = artists.findIndex((a) => a.slug === slug);
  if (index === -1) notFound();
  const artist = artists[index];
  const next = artists[(index + 1) % artists.length];
  const day = settings.days.find((d) => d.day === artist.day);

  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <ViewTransition name={`art-${artist.slug}`} share="morph" default="none">
          <ArtistArt artist={artist} className="aspect-[4/5] w-full" />
        </ViewTransition>
      </div>

      <div>
        <p className="eyebrow" style={{ color: artist.color }}>
          {DISCIPLINE_LABEL[artist.discipline]} · {artist.origin}
        </p>
        <h1 className="display mt-4 text-[clamp(4.5rem,11vw,11rem)]">{artist.name}</h1>

        <dl className="mt-12 grid grid-cols-3 gap-px bg-line">
          {[
            ["Night", day ? `${day.label}, ${day.date}` : `Night ${artist.day}`],
            ["Stage", artist.stage],
            ["Time", `${artist.start}–${artist.end}`],
          ].map(([label, value]) => (
            <div key={label} className="bg-bg py-5 pr-4">
              <dt className="eyebrow text-muted">{label}</dt>
              <dd className="mt-2 text-lg font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 max-w-2xl space-y-6 text-xl leading-relaxed text-fg/85">
          {artist.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <Link
          href={`/artists/${next.slug}`}
          transitionTypes={["nav-forward"]}
          className="group mt-20 flex items-end justify-between gap-6 border-t border-line pt-8"
        >
          <span>
            <span className="eyebrow text-muted">Next artist</span>
            <span className="display mt-3 block text-6xl transition-[font-stretch] duration-500 group-hover:[font-stretch:100%]">
              {next.name}
            </span>
          </span>
          <span aria-hidden className="display text-6xl transition-transform group-hover:translate-x-2">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
