import type { VisualOf } from "@/content/types";
import { ArtFrame } from "../parts/ArtFrame";

export function PersonaVisual({ visual }: { visual: VisualOf<"persona"> }) {
  const { name, age, home, photo } = visual.persona;
  return (
    <div className="absolute inset-0 flex items-center gap-[96px] pr-stage-x">
      <ArtFrame art={photo} className="enter-rise h-full w-[720px] shrink-0" />
      <div className="pb-band">
        <h2 className="enter-punch origin-left font-display text-poster font-extrabold">{name}</h2>
        <dl className="mt-12 flex gap-[64px] whitespace-nowrap">
          <div>
            <dt className="text-body">Age</dt>
            <dd className="font-display text-headline font-bold figures-tabular">{age}</dd>
          </div>
          <div>
            <dt className="text-body">Home</dt>
            <dd className="font-display text-headline font-bold">{home}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
