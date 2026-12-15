import type { VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { Logo } from "../parts/Logo";
import { Medallion, MedallionArt } from "../parts/Medallion";
import { PictureColumn } from "../parts/PictureColumn";
import { presenterNames } from "../parts/presenters";
import type { VisualProps } from "./visualProps";

/**
 * The slide that is on the screen before the talk. The logo and the team stand on the clay, and the fountain shows in the oval of the label.
 * The closing slide answers it with the same logo and the faces of the family in the same oval.
 */
export function CoverVisual({ visual }: VisualProps<VisualOf<"cover">>) {
  return (
    <>
      {visual.surface.src && <img src={asset(visual.surface.src)} alt="" className="absolute inset-0 h-full w-full" />}
      <div className="absolute inset-y-0 left-words-x flex w-words-column flex-col justify-center gap-6">
        <h1>
          <Logo art={visual.logo} className="w-[780px]" />
        </h1>
        <p className="text-body font-semibold text-ink">{presenterNames}</p>
      </div>
      <PictureColumn>
        <Medallion className="h-[880px] drop-shadow-float">
          <MedallionArt art={visual.picture} />
        </Medallion>
      </PictureColumn>
    </>
  );
}
