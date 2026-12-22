import type { Section } from "@/content/types";
import { Cta } from "./sections/Cta";
import { Faq } from "./sections/Faq";
import { Hero } from "./sections/Hero";
import { Lineup } from "./sections/Lineup";
import { Marquee } from "./sections/Marquee";
import { Programme } from "./sections/Programme";
import { Statement } from "./sections/Statement";
import { Venue } from "./sections/Venue";

/** Page builder: cada bloque que llega de Sanity se dibuja con su componente, en el orden elegido. */
export function Sections({ sections }: { sections: Section[] }) {
  return sections.map((s, i) => {
    const first = i === 0;
    switch (s._type) {
      case "hero":
        return <Hero key={s._key} {...s} />;
      case "statement":
        return <Statement key={s._key} {...s} />;
      case "marquee":
        return <Marquee key={s._key} {...s} />;
      case "lineup":
        return <Lineup key={s._key} {...s} first={first} />;
      case "programme":
        return <Programme key={s._key} {...s} first={first} />;
      case "venue":
        return <Venue key={s._key} {...s} first={first} />;
      case "faq":
        return <Faq key={s._key} {...s} first={first} />;
      case "cta":
        return <Cta key={s._key} {...s} first={first} />;
      default:
        return null; // un tipo nuevo en Sanity que el sitio todavía no conoce no rompe la página
    }
  });
}
