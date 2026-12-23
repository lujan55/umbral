"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import type { Section } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Texto grande que se "enciende" palabra por palabra a medida que se scrollea. */
export function Statement({ text }: Extract<Section, { _type: "statement" }>) {
  const root = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo(
        ".word",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 55%", scrub: true },
        },
      );
    },
    // En la hidratación `reduced` arranca en false: sin revertOnUpdate, lo ya creado quedaría activo.
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section ref={root} className="page-x pt-12 pb-32 md:pt-20 md:pb-48">
      <p className="max-w-[22ch] text-[clamp(2rem,5.2vw,5rem)] leading-[1.05] font-medium tracking-tight">
        {text.split(" ").map((w, i) => (
          <span key={i} className="word">
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
