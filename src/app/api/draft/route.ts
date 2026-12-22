import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getArtist, getPage } from "@/content/fetch";

/*
 * Vista previa de borradores: Sanity abre /api/draft?secret=…&slug=/lineup.
 * Se valida el secreto y que la ruta exista, y se redirige a la ruta encontrada
 * (nunca a la del query string, para evitar un open redirect).
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const secret = process.env.SANITY_PREVIEW_SECRET;
  const slug = searchParams.get("slug") ?? "/";
  if (!secret || searchParams.get("secret") !== secret) return new Response("Invalid token", { status: 401 });

  const parts = slug.split("/").filter(Boolean);
  let target: string | null = null;
  if (parts.length === 0) target = "/";
  else if (parts.length === 1 && (await getPage(parts[0]))) target = `/${parts[0]}`;
  else if (parts.length === 2 && parts[0] === "artists" && (await getArtist(parts[1]))) target = `/artists/${parts[1]}`;
  if (!target) return new Response("Unknown path", { status: 404 });

  (await draftMode()).enable();
  redirect(target);
}
