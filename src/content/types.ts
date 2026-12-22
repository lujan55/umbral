// Forma del contenido tal como la usa el sitio, venga de Sanity o del seed local.

export type Discipline = "music" | "light" | "installation" | "performance";

export interface Artist {
  _id: string;
  name: string;
  slug: string;
  discipline: Discipline;
  origin: string;
  /** Color propio del artista: tiñe su arte generativo y su ficha. */
  color: string;
  bio: string[];
  day: 1 | 2 | 3;
  stage: string;
  start: string; // "21:30"
  end: string;
  featured?: boolean;
}

export interface LinkItem {
  label: string;
  href: string;
}

export type Section =
  | { _type: "hero"; _key: string; eyebrow: string; title: string; subtitle: string; cta?: LinkItem }
  | { _type: "statement"; _key: string; text: string }
  | { _type: "marquee"; _key: string; items: string[] }
  | { _type: "lineup"; _key: string; title: string; intro?: string; featuredOnly?: boolean }
  | { _type: "programme"; _key: string; title: string; intro?: string }
  | { _type: "venue"; _key: string; title: string; text: string; facts: { label: string; value: string }[] }
  | { _type: "faq"; _key: string; title: string; items: { question: string; answer: string }[] }
  | { _type: "cta"; _key: string; title: string; text: string; link: LinkItem };

export type SectionType = Section["_type"];

export interface Page {
  _id: string;
  title: string;
  slug: string;
  description: string;
  sections: Section[];
}

export interface Settings {
  title: string;
  tagline: string;
  dates: string;
  location: string;
  nav: LinkItem[];
  tickets: LinkItem;
  days: { day: 1 | 2 | 3; label: string; date: string }[];
}

export const DISCIPLINE_LABEL: Record<Discipline, string> = {
  music: "Live music",
  light: "Light work",
  installation: "Installation",
  performance: "Performance",
};
