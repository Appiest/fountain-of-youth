import type { Frame } from "@/content/types";
import { asset } from "@/lib/asset";

/** A photo that fills its box. Moving between slides, the whole slide fades over the one before. */
export function Photo({ frame, className = "" }: { frame: Frame; className?: string }) {
  const { art, focus } = frame;
  if (!art.src) return null;
  return (
    <div className={`overflow-hidden ${className}`}>
      <img src={asset(art.src)} alt={art.alt} className="h-full w-full object-cover" style={{ objectPosition: focus }} />
    </div>
  );
}

/** The name and place of a photo, set low on the left over a soft shadow so that they read on any picture. */
export function PhotoCaption({ frame }: { frame: Frame }) {
  if (!frame.name) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-deep/85 via-navy-deep/40 to-transparent px-words-x pt-60 pb-16 text-cream-raised">
      <p key={frame.name} className="enter-part font-display text-display">
        {frame.name}
      </p>
      {frame.place && <p className="mt-2 text-body">{frame.place}</p>}
    </div>
  );
}
