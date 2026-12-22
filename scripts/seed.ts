/**
 * Carga el contenido de ejemplo (src/content/seed.ts) en el dataset de Sanity.
 * Uso: npx sanity login  →  npm run seed
 * Es idempotente: usa createOrReplace con ids fijos, se puede correr las veces que haga falta.
 */
import { getCliClient } from "sanity/cli";
import { artists, pages, settings } from "../src/content/seed";

const client = getCliClient({ apiVersion: "2026-12-01" });

/** Sanity pide un _key en cada objeto de un array; el seed los genera a partir del índice. */
function withKeys(value: unknown, key?: string): unknown {
  if (Array.isArray(value)) return value.map((v, i) => withKeys(v, `k${i}`));
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = withKeys(v);
    if (key && !("_key" in out)) out._key = key;
    return out;
  }
  return value;
}

const slug = (current: string) => ({ _type: "slug", current });

const docs = [
  { _id: "settings", _type: "settings", ...settings },
  ...artists.map(({ slug: s, ...a }) => ({ _type: "artist", ...a, slug: slug(s) })),
  ...pages.map(({ slug: s, ...p }) => ({ _type: "page", ...p, slug: slug(s) })),
].map((d) => withKeys(d) as { _id: string; _type: string });

const tx = client.transaction();
for (const doc of docs) tx.createOrReplace(doc);
await tx.commit();
console.log(`Listo: ${docs.length} documentos en ${client.config().dataset}.`);
