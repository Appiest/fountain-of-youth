import type { Asset } from "@/content/types";
import { asset } from "@/lib/asset";

/** The supplied logo, "Fountain of" over "Youth", shown as the artwork itself at its own aspect ratio. Only its width is set. */
export function Logo({ art, className = "" }: { art: Asset; className?: string }) {
  if (!art.src) return null;
  return <img src={asset(art.src)} alt={art.alt} className={`block aspect-[600/303] h-auto ${className}`} />;
}
