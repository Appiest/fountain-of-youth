import type { Asset } from "@/content/types";
import { asset } from "@/lib/asset";
import { VesselOutline } from "./Vessel";

/** Shows the art when the file exists. Until then it shows a hatched panel with the vessel outline. */
export function ArtFrame({ art, caption, className = "" }: { art: Asset; caption?: string; className?: string }) {
  if (art.src) {
    return <img src={asset(art.src)} alt={art.alt} className={`object-cover outline-1 -outline-offset-1 outline-black/10 ${className}`} />;
  }
  return (
    <div role="img" aria-label={`${art.alt} (file not delivered yet)`} className={`overflow-hidden ${className}`}>
      <div className="relative flex h-full w-full items-center justify-center bg-current/10">
        <div className="hatch absolute inset-0 opacity-15" />
        <VesselOutline className="h-[52%] opacity-60" />
        {caption && <p className="absolute inset-x-0 bottom-8 px-8 text-center font-display text-title font-bold">{caption}</p>}
      </div>
    </div>
  );
}
