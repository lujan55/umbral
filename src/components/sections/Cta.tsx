import type { Section } from "@/content/types";
import { MagneticLink } from "../MagneticLink";

export function Cta({ _key, title, text, link, first }: Extract<Section, { _type: "cta" }> & { first?: boolean }) {
  const H = first ? "h1" : "h2";
  return (
    <section id={_key} className="page-x scroll-mt-24 py-24 md:py-32">
      <div className="relative overflow-hidden border border-line bg-bg-2 px-6 py-16 md:px-16 md:py-24">
        <div
          aria-hidden
          className="absolute -right-24 -bottom-40 h-[28rem] w-72 rounded-t-full bg-[radial-gradient(circle_at_50%_70%,#ff6a1a,transparent_70%)] opacity-60"
        />
        <div className="relative max-w-3xl">
          <H className="display text-[clamp(3rem,8vw,8rem)]">{title}</H>
          <p className="mt-6 max-w-lg text-lg text-fg/80">{text}</p>
          <div className="mt-10">
            <MagneticLink href={link.href}>{link.label}</MagneticLink>
          </div>
        </div>
      </div>
    </section>
  );
}
