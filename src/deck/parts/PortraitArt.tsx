import type { Portrait } from "@/content/types";
import { asset } from "@/lib/asset";

/** The photo, placed so that the face is in the middle of the box and a little above its centre, as in a headshot. */
export function PortraitArt({ portrait }: { portrait: Portrait }) {
  const { photo, name, face, span } = portrait;
  if (!photo.src) return null;
  return (
    <img
      src={asset(photo.src)}
      alt={name}
      className="absolute top-[46%] left-1/2 max-w-none"
      style={{ height: `${100 / span}%`, transform: `translate(${-face.x * 100}%, ${-face.y * 100}%)` }}
    />
  );
}
