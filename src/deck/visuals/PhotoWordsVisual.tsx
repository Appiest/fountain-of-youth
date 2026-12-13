import type { VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { atStep } from "../parts/steps";
import type { VisualProps } from "./visualProps";

export function PhotoWordsVisual({ visual, step }: VisualProps<VisualOf<"photoWords">>) {
  const { photo } = visual;
  const words = atStep(visual.steps, step);
  return (
    <div className="absolute inset-0 overflow-hidden text-cream">
      {photo.src && <img src={asset(photo.src)} alt={photo.alt} className="kodachrome enter-push absolute inset-0 h-full w-full object-cover object-[50%_62%]" />}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[620px] bg-linear-to-b from-navy-deep/60 to-transparent" />
      {words && (
        <p key={words} className="enter-swap absolute top-[60px] left-words-x origin-left font-display text-colossal font-black figures-tabular">
          {words}
        </p>
      )}
      {photo.credit && <p className="absolute top-8 right-8 text-fineprint opacity-85">{photo.credit}</p>}
    </div>
  );
}
