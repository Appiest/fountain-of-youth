import type { VisualOf } from "@/content/types";
import { Photo, PhotoCaption } from "../parts/Photo";
import { atStep } from "../parts/steps";
import type { VisualProps } from "./visualProps";

/** One photo fills the slide. A beat may bring a new photo, which fades in over the last; a named photo gets its caption. */
export function PhotoVisual({ visual, step }: VisualProps<VisualOf<"photo">>) {
  const frame = atStep(visual.frames, step);
  return (
    <>
      <Photo frame={frame} className="absolute inset-0" />
      <PhotoCaption frame={frame} />
    </>
  );
}
