import type { ReactNode } from "react";

/** A part that is not shown yet keeps its space, so that the parts on the screen do not move when it comes in. */
export function Reveal({ shown, children, className = "" }: { shown: boolean; children: ReactNode; className?: string }) {
  return <div className={`${shown ? "enter-part" : "invisible"} ${className}`}>{children}</div>;
}
