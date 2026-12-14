import type { Asset } from "@/content/types";
import { asset } from "@/lib/asset";

export function ContactShadow() {
  return <div aria-hidden className="absolute -bottom-4 left-[6%] h-11 w-[125%] rounded-[50%] bg-navy-deep/40 blur-xl" />;
}

/** A cut-out bottle render that stands on the ground of the slide. Every view has the same outline, so views lie on each other exactly. */
export function StandingVessel({ art, className = "" }: { art: Asset; className?: string }) {
  return (
    <div className={`relative aspect-[312/1048] ${className}`}>
      <ContactShadow />
      {art.src && <img src={asset(art.src)} alt={art.alt} className="relative h-full w-full" />}
    </div>
  );
}
