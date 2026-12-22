import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";
import { ARTISTS_QUERY, PAGE_QUERY, PAGE_SLUGS_QUERY, SETTINGS_QUERY } from "@/sanity/queries";
import { bySchedule } from "@/lib/time";
import * as seed from "./seed";
import type { Artist, Page, Settings } from "./types";

/*
 * Todo el contenido pasa por acá. Cada función es "use cache" con cacheLife("max"):
 * queda en el HTML prerenderizado y solo se regenera cuando Sanity avisa por webhook
 * (src/app/api/revalidate) que cambió un documento de ese tipo (revalidateTag).
 * En modo borrador Next.js saltea la caché y se piden los borradores con el token.
 */

const client = isSanityConfigured ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" }) : null;

async function query<T>(groq: string, params: QueryParams = {}): Promise<T> {
  if (!client) throw new Error("Sanity is not configured");
  const { isEnabled: draft } = await draftMode();
  const token = process.env.SANITY_API_READ_TOKEN;
  const c = draft && token ? client.withConfig({ token, useCdn: false, perspective: "drafts" }) : client;
  return c.fetch<T>(groq, params);
}

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheLife("max");
  cacheTag("settings");
  if (!client) return seed.settings;
  return (await query<Settings | null>(SETTINGS_QUERY)) ?? seed.settings;
}

export async function getPage(slug: string): Promise<Page | null> {
  "use cache";
  cacheLife("max");
  cacheTag("page", `page:${slug}`);
  if (!client) return seed.pages.find((p) => p.slug === slug) ?? null;
  return query<Page | null>(PAGE_QUERY, { slug });
}

export async function getPageSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  cacheTag("page");
  if (!client) return seed.pages.map((p) => p.slug);
  return query<string[]>(PAGE_SLUGS_QUERY);
}

export async function getArtists(): Promise<Artist[]> {
  "use cache";
  cacheLife("max");
  cacheTag("artist");
  const artists = client ? await query<Artist[]>(ARTISTS_QUERY) : seed.artists;
  return [...artists].sort(bySchedule);
}

export async function getArtist(slug: string): Promise<Artist | null> {
  return (await getArtists()).find((a) => a.slug === slug) ?? null;
}
