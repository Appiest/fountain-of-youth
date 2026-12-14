import type { Planting, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { HugeWords } from "../parts/HugeWords";
import { PictureColumn } from "../parts/PictureColumn";
import { StandingVessel } from "../parts/StandingVessel";
import { atStep } from "../parts/steps";
import type { VisualProps } from "./visualProps";

/** The rim of the bottle, measured on the cut-out as a share of its height from the top. */
const RIM_FROM_TOP = 0.014;

/** The plant is behind the bottle cut-out, so the bottle hides the part of the stems that is below the rim. */
function PlantInVessel({ planting }: { planting: Planting }) {
  const { art, height, sunk } = planting;
  if (!art.src) return null;
  const bottom = 1 - RIM_FROM_TOP - height * sunk;
  return (
    <img
      key={art.src}
      src={asset(art.src)}
      alt={art.alt}
      className="enter-part absolute left-1/2 w-auto max-w-none -translate-x-1/2"
      style={{ height: `${height * 100}%`, bottom: `${bottom * 100}%` }}
    />
  );
}

/** The bottle keeps its position at the foot of the picture column. Flowers or a plant come in above its rim. */
export function PlantedVisual({ visual, step }: VisualProps<VisualOf<"planted">>) {
  const shot = atStep(visual.shots, step);
  return (
    <>
      <HugeWords words={shot.words} measure="besideVessel" />
      <PictureColumn>
        <div className="flex h-[950px] items-end">
          <div className="relative h-[640px]">
            {shot.planting && <PlantInVessel planting={shot.planting} />}
            <StandingVessel art={visual.vessel} className="h-full" />
          </div>
        </div>
      </PictureColumn>
    </>
  );
}
