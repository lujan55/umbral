import Link from "next/link";
import { getSettings } from "@/content/fetch";

export async function SiteFooter() {
  const s = await getSettings();
  return (
    <footer className="border-t border-line">
      <div className="page-x grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="display text-[clamp(4rem,14vw,13rem)] leading-[0.8] text-accent">{s.title}</p>
          <p className="mt-6 max-w-sm text-muted">
            {s.dates} · {s.location}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3">
          {s.nav.map((l) => (
            <Link key={l.href} href={l.href} className="text-lg hover:text-accent">
              {l.label}
            </Link>
          ))}
          <Link href="/studio" className="text-lg hover:text-accent">
            Content studio
          </Link>
        </nav>
        <div className="flex flex-col gap-3 text-sm text-muted">
          <p>
            <strong className="font-semibold text-fg">Umbral is a fictional brand.</strong> It is a design and development showcase: there
            is no festival and nothing is for sale.
          </p>
          <p>
            Design and development by{" "}
            <a href="https://portfolio-lujan-moyano.vercel.app/en" className="text-fg underline underline-offset-4 hover:text-accent">
              Lujan Moyano
            </a>
            .
          </p>
          <p>
            For agents:{" "}
            <a href="/llms.txt" className="font-mono text-fg underline underline-offset-4">
              /llms.txt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
