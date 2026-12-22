export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01";

/** Sin proyecto de Sanity, el sitio usa el contenido de src/content/seed.ts. */
export const isSanityConfigured = Boolean(projectId);
