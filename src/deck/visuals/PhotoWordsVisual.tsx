import type { VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { BandScrim } from "../parts/GreekKeyBand";

export function PhotoWordsVisual({ visual }: { visual: VisualOf<"photoWords"> }) {
  const { photo, words } = visual;
  return (
    <div className="absolute inset-0 overflow-hidden">
      {photo.src && <img src={asset(photo.src)} alt={photo.alt} className="kodachrome enter-push absolute inset-0 h-full w-full object-cover object-[50%_62%]" />}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[620px] bg-linear-to-b from-earth-deep/55 to-transparent" />
      <BandScrim className="from-night/80" />
      <p className="enter-punch absolute top-[70px] left-stage-x origin-left font-display text-colossal font-black figures-tabular">{words}</p>
      {photo.credit && <p className="absolute top-10 right-stage-x text-fineprint opacity-85">{photo.credit}</p>}
    </div>
  );
}
