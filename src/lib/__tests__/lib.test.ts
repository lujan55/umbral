import { describe, expect, it } from "vitest";
import { artists, pages, settings } from "@/content/seed";
import { llmsTxt, markdownPath, pageToMarkdown } from "../markdown";
import { archPath, seededRandom } from "../random";
import { bySchedule, nightMinutes } from "../time";

describe("schedule", () => {
  it("después de medianoche cuenta como la misma noche", () => {
    expect(nightMinutes("00:30")).toBeGreaterThan(nightMinutes("23:30"));
    expect(nightMinutes("20:00")).toBeLessThan(nightMinutes("23:00"));
  });
  it("ordena por noche y hora real", () => {
    const night1 = [...artists]
      .sort(bySchedule)
      .filter((a) => a.day === 1)
      .map((a) => a.start);
    expect(night1).toEqual(["21:00", "21:30", "23:30"]);
  });
});

describe("seededRandom", () => {
  it("es determinista por semilla", () => {
    const a = seededRandom("ceniza");
    const b = seededRandom("ceniza");
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
    expect(seededRandom("kova")()).not.toBe(seededRandom("ceniza")());
  });
  it("da valores en [0, 1)", () => {
    const r = seededRandom("x");
    for (let i = 0; i < 1000; i++) {
      const v = r();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
  it("archPath dibuja un arco cerrado", () => {
    expect(archPath(0, 0, 100, 200)).toBe("M0 200V50A50 50 0 0 1 100 50V200Z");
  });
});

describe("markdown para agentes", () => {
  it("rutas .md", () => {
    expect(markdownPath("/")).toBe("/index.md");
    expect(markdownPath("/artists/kova")).toBe("/artists/kova.md");
  });
  it("cada bloque de cada página produce texto", () => {
    for (const page of pages) {
      const md = pageToMarkdown(page, artists, settings);
      expect(md.startsWith("# ")).toBe(true);
      for (const s of page.sections) if ("title" in s) expect(md).toContain(s.title);
    }
  });
  it("el programa sale como tabla en orden real", () => {
    const md = pageToMarkdown(
      pages.find((p) => p.slug === "programme")!,
      [...artists].sort(bySchedule),
      settings,
    );
    expect(md.indexOf("| 21:00–23:00 | Halo Norte")).toBeLessThan(md.indexOf("| 23:30–01:00 | Ceniza"));
  });
  it("llms.txt enlaza todas las páginas y artistas", () => {
    const txt = llmsTxt(pages, artists, settings, "https://x.test");
    for (const a of artists) expect(txt).toContain(`https://x.test/artists/${a.slug}.md`);
    expect(txt).toContain("fictional");
  });
});
