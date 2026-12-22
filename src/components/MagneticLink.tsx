"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

/** Botón que se inclina hacia el cursor. Es un <Link> real: funciona igual con teclado. */
export function MagneticLink({ href, children }: { href: string; children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  return (
    <motion.div
      style={{ x, y }}
      className="inline-block"
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.4);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <Link
        href={href}
        className="group inline-flex h-14 items-center gap-3 rounded-full bg-accent px-7 text-base font-semibold text-bg transition-colors hover:bg-fg"
      >
        {children}
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </motion.div>
  );
}
