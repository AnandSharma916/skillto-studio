import { ViewTransition, type ReactNode } from "react";

/** Wraps every page so that navigating wipes the new page up over the old one. */
export function Page({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main id="main">{children}</main>
    </ViewTransition>
  );
}
