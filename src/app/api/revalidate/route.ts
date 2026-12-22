import { revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";

type WebhookPayload = { _type?: string; slug?: string };

/*
 * Webhook de Sanity (GROQ-powered webhook, proyección {_type, "slug": slug.current}).
 * Verifica la firma con SANITY_REVALIDATE_SECRET y marca como viejas las entradas de caché
 * de ese tipo: el próximo visitante recibe la versión anterior mientras se genera la nueva.
 */
export async function POST(req: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ message: "Missing SANITY_REVALIDATE_SECRET" }, { status: 500 });

  const { isValidSignature, body } = await parseBody<WebhookPayload>(req as never, secret, true);
  if (!isValidSignature) return Response.json({ message: "Invalid signature" }, { status: 401 });
  if (!body?._type) return Response.json({ message: "Bad payload" }, { status: 400 });

  const tags = [body._type, ...(body.slug ? [`${body._type}:${body.slug}`] : [])];
  for (const tag of tags) revalidateTag(tag, "max");
  return Response.json({ revalidated: tags });
}
