import { getArtists, getPage, getPageSlugs, getSettings } from "@/content/fetch";
import { llmsTxt } from "@/lib/markdown";
import { siteUrl } from "@/lib/site-url";
import type { Page } from "@/content/types";

export async function GET() {
  const [slugs, artists, settings] = await Promise.all([getPageSlugs(), getArtists(), getSettings()]);
  const pages = (await Promise.all(slugs.map(getPage))).filter((p): p is Page => p !== null);
  return new Response(llmsTxt(pages, artists, settings, siteUrl), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
