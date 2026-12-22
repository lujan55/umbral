import { draftMode } from "next/headers";

export async function POST(req: Request) {
  (await draftMode()).disable();
  return Response.redirect(new URL("/", req.url), 303);
}
