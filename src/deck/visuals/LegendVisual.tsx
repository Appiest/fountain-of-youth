import type { VisualOf } from "@/content/types";
import { HugeWords } from "../parts/HugeWords";
import { Medallion, MedallionArt } from "../parts/Medallion";
import { PictureColumn } from "../parts/PictureColumn";
import { Reveal } from "../parts/Reveal";
import { atStep } from "../parts/steps";
import type { VisualProps } from "./visualProps";

/** One medallion stays in its position. Each beat puts the next legend into it. */
export function LegendVisual({ visual, step }: VisualProps<VisualOf<"legend">>) {
  const shown = visual.legends.slice(0, step + 1);
  return (
    <>
      <HugeWords words={atStep(visual.legends, step).name} measure="column" />
      <PictureColumn>
        <Medallion className="h-[900px]">
          {shown.map((legend) => (
            <MedallionArt key={legend.name} art={legend.art} />
          ))}
        </Medallion>
      </PictureColumn>
    </>
  );
}

/** A row of medallions. `counts` gives the number of medallions on the screen at each beat. */
export function LegendsVisual({ visual, step }: VisualProps<VisualOf<"legends">>) {
  const count = atStep(visual.counts, step);
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[72px]">
      {visual.legends.map((legend, position) => (
        <Reveal key={legend.name} shown={position < count}>
          <Medallion className="h-[720px]">
            <MedallionArt art={legend.art} />
          </Medallion>
        </Reveal>
      ))}
    </div>
  );
}
