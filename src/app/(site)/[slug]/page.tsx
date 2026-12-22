import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageTransition } from "@/components/PageTransition";
import { Sections } from "@/components/Sections";
import { getPage, getPageSlugs } from "@/content/fetch";
import { pageMetadata } from "@/lib/page-metadata";

// Todas las páginas del CMS se generan en el build; una nueva aparece al publicarla
// (el webhook revalida la etiqueta "page") y se renderiza en la primera visita.
export async function generateStaticParams() {
  const slugs = await getPageSlugs();
  return slugs.filter((slug) => slug !== "home").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  return page ? pageMetadata(page, `/${slug}`) : {};
}

export default function CmsPage({ params }: PageProps<"/[slug]">) {
  return (
    <PageTransition>
      <main id="content">
        {/* params se lee adentro del Suspense: la estructura de la página se prefetchea una vez para todos los links. */}
        <Suspense fallback={<div className="min-h-svh" />}>
          <CmsSections params={params} />
        </Suspense>
      </main>
    </PageTransition>
  );
}

async function CmsSections({ params }: Pick<PageProps<"/[slug]">, "params">) {
  const { slug } = await params;
  if (slug === "home") notFound();
  const page = await getPage(slug);
  if (!page) notFound();
  return <Sections sections={page.sections} />;
}
