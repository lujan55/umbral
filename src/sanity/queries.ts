import { defineQuery } from "next-sanity";

const SECTIONS = `sections[]{ ..., "cta": cta{label, href}, "link": link{label, href} }`;

export const PAGE_QUERY = defineQuery(
  `*[_type == "page" && slug.current == $slug][0]{ _id, title, "slug": slug.current, description, ${SECTIONS} }`,
);
export const PAGE_SLUGS_QUERY = defineQuery(`*[_type == "page" && defined(slug.current)].slug.current`);
export const ARTISTS_QUERY = defineQuery(
  `*[_type == "artist" && defined(slug.current)] | order(day asc, start asc){ _id, name, "slug": slug.current, discipline, origin, color, bio, day, stage, start, end, featured }`,
);
export const SETTINGS_QUERY = defineQuery(`*[_type == "settings"][0]{ title, tagline, dates, location, nav, tickets, days }`);
