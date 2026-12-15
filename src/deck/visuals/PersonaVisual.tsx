import type { VisualOf } from "@/content/types";
import { Medallion } from "../parts/Medallion";
import { Photo } from "../parts/Photo";
import { PortraitArt } from "../parts/PortraitArt";
import type { VisualProps } from "./visualProps";

/**
 * On the person's name, their face comes up alone in the oval of the label. On the next beat the photo of their story covers it.
 * While the portrait's file is awaited, the story photo shows from the first beat, so the slide is never empty.
 */
export function PersonaVisual({ visual, step }: VisualProps<VisualOf<"persona">>) {
  const { portrait, scene } = visual;
  const hasPortrait = portrait.photo.src !== null;
  return (
    <>
      {hasPortrait && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Medallion className="portrait-in h-[900px] drop-shadow-float">
            <PortraitArt portrait={portrait} />
          </Medallion>
        </div>
      )}
      {(step >= 1 || !hasPortrait) && <Photo frame={scene} className="enter-fade absolute inset-0" />}
    </>
  );
}
