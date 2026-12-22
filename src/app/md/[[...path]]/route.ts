import { getArtist, getPage, getSettings, getArtists } from "@/content/fetch";
import { artistToMarkdown, pageToMarkdown } from "@/lib/markdown";

// proxy.ts reescribe /lineup.md (o un pedido con Accept: text/markdown) a /md/lineup.
export async function GET(_req: Request, { params }: RouteContext<"/md/[[...path]]">) {
  const { path = [] } = await params;
  const settings = await getSettings();
  let body: string | null = null;

  if (path.length === 0 || (path.length === 1 && path[0] === "index")) {
    const page = await getPage("home");
    body = page && pageToMarkdown(page, await getArtists(), settings);
  } else if (path.length === 1) {
    const page = await getPage(path[0]);
    body = page && path[0] !== "home" ? pageToMarkdown(page, await getArtists(), settings) : null;
  } else if (path.length === 2 && path[0] === "artists") {
    const artist = await getArtist(path[1]);
    body = artist && artistToMarkdown(artist, settings);
  }

  if (!body) return new Response("# Not found\n", { status: 404, headers: { "content-type": "text/markdown; charset=utf-8" } });
  return new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8", vary: "accept" } });
}
