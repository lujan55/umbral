import Link from "next/link";
import { getSettings } from "@/content/fetch";
import { MobileMenu } from "./MobileMenu";

export async function SiteHeader() {
  const settings = await getSettings();
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-bg via-bg/70 to-transparent">
      <div className="page-x flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5 text-fg" aria-label={`${settings.title}, home`}>
          <svg viewBox="0 0 20 24" className="h-6 w-auto fill-current" aria-hidden>
            <path d="M0 24V10a10 10 0 0 1 20 0v14h-4V10a6 6 0 0 0-12 0v14Z" />
          </svg>
          <span className="display text-2xl tracking-wide">{settings.title}</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {settings.nav.map((l) => (
            <Link key={l.href} href={l.href} className="eyebrow text-fg transition-opacity hover:opacity-60">
              {l.label}
            </Link>
          ))}
          <Link
            href={settings.tickets.href}
            className="eyebrow rounded-full border border-fg px-4 py-2.5 text-fg transition-colors hover:bg-fg hover:text-bg"
          >
            {settings.tickets.label}
          </Link>
        </nav>
        <MobileMenu links={[...settings.nav, settings.tickets]} />
      </div>
    </header>
  );
}
