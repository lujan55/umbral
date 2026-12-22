import { NextResponse, type NextRequest } from "next/server";

/*
 * Negociación de contenido para agentes:
 *   /lineup.md                      -> Markdown
 *   /lineup  con Accept: text/markdown -> Markdown
 * Ambos se reescriben al route handler /md/lineup.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const wantsMarkdown = pathname.endsWith(".md") || (req.headers.get("accept") ?? "").includes("text/markdown");
  if (!wantsMarkdown) return NextResponse.next();

  const clean = pathname.replace(/\.md$/, "").replace(/^\/index$/, "/");
  const url = req.nextUrl.clone();
  url.pathname = `/md${clean === "/" ? "" : clean}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|api|studio|md|llms.txt|favicon.ico).*)"],
};
