"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { LinkItem } from "@/content/types";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export function MobileMenu({ links }: { links: LinkItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();

  // Cerrar al navegar y con Escape.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className={`eyebrow relative z-10 h-11 px-1 transition-colors ${open ? "text-bg" : "text-fg"}`}
      >
        {open ? "Close" : "Menu"}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={reduced ? false : { clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={reduced ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 flex flex-col justify-end gap-2 bg-fg px-5 pb-12 text-bg"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={reduced ? false : { y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.06 }}
              >
                <Link href={l.href} className="display block text-[clamp(3rem,15vw,6rem)]">
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
