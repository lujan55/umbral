import { ViewTransition } from "react";

/** Cada página entra y sale con un fundido corto al navegar (View Transitions API). */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
