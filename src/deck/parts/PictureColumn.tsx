import type { ReactNode } from "react";

/** Words start at the left edge of every scene. The picture of a scene always has this position on the right. */
export function PictureColumn({ children, centered = false }: { children: ReactNode; centered?: boolean }) {
  return <div className={`absolute inset-y-0 ${centered ? "left-1/2" : "left-picture-x"} flex -translate-x-1/2 items-center justify-center`}>{children}</div>;
}
