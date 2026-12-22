import { DISCIPLINE_LABEL, type Artist, type Page, type Settings } from "@/content/types";

/*
 * Versión para agentes: el mismo contenido del CMS, en Markdown.
 * Cada página HTML la anuncia con <link rel="alternate" type="text/markdown">,
 * responde en Markdown si se pide con Accept: text/markdown, y /llms.txt la indexa.
 */

export const markdownPath = (path: string) => (path === "/" ? "/index.md" : `${path}.md`);

const night = (s: Settings, d: number) => {
  const day = s.days.find((x) => x.day === d);
  return day ? `${day.label} (${day.date})` : `Night ${d}`;
};

export function artistLine(a: Artist, s: Settings, base = "") {
  return `- [${a.name}](${base}${markdownPath(`/artists/${a.slug}`)}) — ${DISCIPLINE_LABEL[a.discipline]}, ${a.origin}. ${night(s, a.day)}, ${a.stage}, ${a.start}–${a.end}.`;
}

export function pageToMarkdown(page: Page, artists: Artist[], s: Settings): string {
  const out: string[] = [`# ${page.slug === "home" ? s.title : page.title}`, "", page.description, ""];
  for (const sec of page.sections) {
    switch (sec._type) {
      case "hero":
        out.push(`## ${sec.title}`, "", sec.eyebrow, "", sec.subtitle, "");
        if (sec.cta) out.push(`[${sec.cta.label}](${markdownPath(sec.cta.href)})`, "");
        break;
      case "statement":
        out.push(`> ${sec.text}`, "");
        break;
      case "marquee":
        out.push(sec.items.join(" · "), "");
        break;
      case "lineup": {
        const list = sec.featuredOnly ? artists.filter((a) => a.featured) : artists;
        out.push(`## ${sec.title}`, "", ...(sec.intro ? [sec.intro, ""] : []), ...list.map((a) => artistLine(a, s)), "");
        break;
      }
      case "programme":
        out.push(`## ${sec.title}`, "", ...(sec.intro ? [sec.intro, ""] : []));
        for (const d of s.days) {
          out.push(`### ${d.label} — ${d.date}`, "", "| Time | Artist | Stage |", "| --- | --- | --- |");
          for (const a of artists.filter((x) => x.day === d.day)) out.push(`| ${a.start}–${a.end} | ${a.name} | ${a.stage} |`);
          out.push("");
        }
        break;
      case "venue":
        out.push(`## ${sec.title}`, "", sec.text, "", ...sec.facts.map((f) => `- **${f.label}:** ${f.value}`), "");
        break;
      case "faq":
        out.push(`## ${sec.title}`, "");
        for (const q of sec.items) out.push(`### ${q.question}`, "", q.answer, "");
        break;
      case "cta":
        out.push(`## ${sec.title}`, "", sec.text, "", `[${sec.link.label}](${markdownPath(sec.link.href.split("#")[0] || "/")})`, "");
        break;
    }
  }
  return out.join("\n").trim() + "\n";
}

export function artistToMarkdown(a: Artist, s: Settings): string {
  return [
    `# ${a.name}`,
    "",
    `${DISCIPLINE_LABEL[a.discipline]} · ${a.origin}`,
    "",
    `- **Night:** ${night(s, a.day)}`,
    `- **Stage:** ${a.stage}`,
    `- **Time:** ${a.start}–${a.end}`,
    "",
    ...a.bio.flatMap((p) => [p, ""]),
    `[Back to the lineup](/lineup.md)`,
    "",
  ].join("\n");
}

export function llmsTxt(pages: Page[], artists: Artist[], s: Settings, base: string): string {
  const order = ["home", "lineup", "programme", "info"];
  const sorted = [...pages].sort((a, b) => ((order.indexOf(a.slug) + 99) % 99) - ((order.indexOf(b.slug) + 99) % 99));
  return [
    `# ${s.title}`,
    "",
    `> ${s.tagline} ${s.dates}, ${s.location}. Umbral is a fictional brand built as a design and development showcase; nothing is for sale.`,
    "",
    "Every page is also available as Markdown: add `.md` to its path, or request it with `Accept: text/markdown`.",
    "",
    "## Pages",
    "",
    ...sorted.map(
      (p) =>
        `- [${p.slug === "home" ? "Home" : p.title}](${base}${markdownPath(p.slug === "home" ? "/" : `/${p.slug}`)}): ${p.description}`,
    ),
    "",
    "## Artists",
    "",
    ...artists.map((a) => artistLine(a, s, base)),
    "",
  ].join("\n");
}
