import type { Metadata } from "next";
import type { Page } from "@/content/types";
import { markdownPath } from "./markdown";

export function pageMetadata(page: Page, path: string): Metadata {
  return {
    title: page.slug === "home" ? { absolute: "Umbral — Light & sound festival" } : page.title,
    description: page.description,
    alternates: { canonical: path, types: { "text/markdown": markdownPath(path) } },
    openGraph: { title: page.title, description: page.description, url: path },
  };
}
