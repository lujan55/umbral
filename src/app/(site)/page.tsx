import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/PageTransition";
import { Sections } from "@/components/Sections";
import { getPage } from "@/content/fetch";
import { pageMetadata } from "@/lib/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("home");
  return page ? pageMetadata(page, "/") : {};
}

export default async function Home() {
  const page = await getPage("home");
  if (!page) notFound();
  return (
    <PageTransition>
      <main id="content">
        <Sections sections={page.sections} />
      </main>
    </PageTransition>
  );
}
