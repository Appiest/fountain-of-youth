import type { VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { BandScrim } from "../parts/GreekKeyBand";
import { HugeWords } from "./WordsVisual";

export function PictureVisual({ visual }: { visual: VisualOf<"picture"> }) {
  const { art, standInWords } = visual;
  if (art.src === null) return <HugeWords words={standInWords} />;
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img src={asset(art.src)} alt={art.alt} className="enter-push absolute inset-0 h-full w-full object-cover" />
      <BandScrim className="from-night/80" />
    </div>
  );
}
