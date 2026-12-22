"use client";

import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from "motion/react";
import type { Section } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

/** Cinta infinita: avanza sola y se acelera (y se inclina) según la velocidad del scroll. */
export function Marquee({ items }: Extract<Section, { _type: "marquee" }>) {
  const reduced = usePrefersReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(velocity, [-2000, 2000], [8, -8]);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    base.set(base.get() - (1 + Math.abs(boost.get())) * delta * 0.002);
  });

  const row = [...items, ...items];
  return (
    <section aria-label={items.join(", ")} className="overflow-hidden border-y border-line py-8">
      <motion.div style={{ x, skewX: reduced ? 0 : skew }} className="flex w-max" aria-hidden>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {row.map((item, i) => (
              <span key={i} className="display flex items-center text-[clamp(3rem,8vw,7rem)]">
                <span className="px-8">{item}</span>
                <svg viewBox="0 0 20 24" className="h-[0.5em] w-auto fill-accent" aria-hidden>
                  <path d="M0 24V10a10 10 0 0 1 20 0v14Z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
