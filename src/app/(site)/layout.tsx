import { Suspense } from "react";
import { DraftBanner } from "@/components/DraftBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#content" className="sr-only z-[60] bg-accent px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Skip to content
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
      <Suspense fallback={null}>
        <DraftBanner />
      </Suspense>
    </>
  );
}
