import type { VisualOf } from "@/content/types";
import { groundClass } from "../grounds";
import { ArtFrame } from "../parts/ArtFrame";

export function LegendVisual({ visual }: { visual: VisualOf<"legend"> }) {
  const { name, art } = visual.legend;
  return (
    <div className="absolute inset-0 flex items-center gap-[88px] px-stage-x pb-band">
      <ArtFrame art={art} className="enter-rise h-[880px] w-[660px] shrink-0" />
      <p className="enter-punch origin-left font-display text-display font-extrabold text-balance">{name}</p>
    </div>
  );
}

export function LegendsVisual({ visual }: { visual: VisualOf<"legends"> }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[72px] pb-band">
      {visual.legends.map(({ name, art, ground }, index) => (
        <div key={name} className={`enter-rise shadow-lift ${groundClass[ground]}`} style={{ animationDelay: `${index * 90}ms` }}>
          <ArtFrame art={art} caption={name} className="h-[680px] w-[510px]" />
        </div>
      ))}
    </div>
  );
}
