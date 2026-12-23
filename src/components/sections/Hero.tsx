"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import type { Section } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { MagneticLink } from "../MagneticLink";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

type Props = Extract<Section, { _type: "hero" }>;

export function Hero({ eyebrow, title, subtitle, cta }: Props) {
  const root = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  // La luz dentro del arco sigue al cursor (Motion: valores con resorte, sin re-render de React).
  const mx = useMotionValue(50);
  const my = useMotionValue(60);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const light = useMotionTemplate`radial-gradient(circle at ${sx}% ${sy}%, #ffd2a8 0%, #ff6a1a 28%, rgba(255,106,26,0.25) 55%, rgba(255,106,26,0) 75%)`;

  useGSAP(
    () => {
      if (reduced) return;
      const split = SplitText.create(".hero-title", { type: "chars,lines", mask: "lines" });
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .from(".hero-arch-grow", { scaleY: 0, transformOrigin: "50% 100%", duration: 1.6 })
        .from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.025 }, 0.25)
        .from(".hero-fade", { opacity: 0, y: 16, duration: 0.9, stagger: 0.1 }, 0.7);

      // Al scrollear, el arco crece hasta llenar la pantalla: se "cruza el umbral".
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=110%", scrub: 0.6, pin: true },
        })
        // La entrada anima .hero-fade y las letras; el scroll anima su contenedor, así no se pisan.
        .to(".hero-content", { yPercent: -12, opacity: 0, ease: "none", duration: 0.35 }, 0)
        .to(".hero-arch", { scale: 9, ease: "power2.in", duration: 1 }, 0)
        .to(".hero-veil", { opacity: 1, ease: "none", duration: 0.25 }, 0.75)
        .to(".hero-arch", { opacity: 0, ease: "none", duration: 0.15 }, 0.85);

      return () => split.revert();
    },
    // En la hidratación `reduced` arranca en false: sin revertOnUpdate, lo ya creado quedaría activo.
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section
      ref={root}
      className="relative flex h-svh min-h-[560px] flex-col overflow-hidden"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
    >
      <div className="hero-arch pointer-events-none absolute left-1/2 top-[14%] h-[62%] w-[min(46vh,70vw)] -translate-x-1/2 will-change-transform">
        <motion.div
          aria-hidden
          className="hero-arch-grow h-full w-full rounded-t-full border border-accent/50"
          style={{
            background: reduced
              ? "radial-gradient(circle at 50% 60%, #ffd2a8 0%, #ff6a1a 28%, rgba(255,106,26,0.25) 55%, rgba(255,106,26,0) 75%)"
              : light,
          }}
        />
      </div>
      <div aria-hidden className="hero-veil pointer-events-none absolute inset-0 bg-bg opacity-0" />

      <div className="hero-content page-x relative flex flex-1 flex-col justify-between pt-28 pb-10">
        <p className="hero-fade eyebrow text-muted">{eyebrow}</p>
        <div>
          <h1 className="hero-title display text-[clamp(4.5rem,17vw,17rem)] leading-[0.8]">{title}</h1>
          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="hero-fade max-w-md text-lg text-fg/80 md:text-xl">{subtitle}</p>
            {cta ? (
              <div className="hero-fade">
                <MagneticLink href={cta.href}>{cta.label}</MagneticLink>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <Link href="#content" className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:left-4">
        Skip intro
      </Link>
    </section>
  );
}
