import type { Frame, VisualOf } from "@/content/types";
import { Photo, PhotoCaption } from "../parts/Photo";
import type { VisualProps } from "./visualProps";

const hasFile = (frame: Frame) => frame.art.src !== null;

/** The frame of a beat. While its file is awaited, the photo of the beat before stays, so a slide is never empty. */
function frameAt(frames: Frame[], step: number) {
  const reached = frames.slice(0, step + 1);
  return [...reached].reverse().find(hasFile) ?? frames.find(hasFile) ?? frames[0];
}

/** One photo fills the slide. A beat may bring a new photo, which fades in over the one before; a named photo gets its caption. */
export function PhotoVisual({ visual, step }: VisualProps<VisualOf<"photo">>) {
  const frame = frameAt(visual.frames, step);
  const before = step > 0 ? frameAt(visual.frames, step - 1) : frame;
  const layers = before.art.src === frame.art.src ? [frame] : [before, frame];
  return (
    <>
      {layers.map((layer) => (
        <Photo key={layer.art.src} frame={layer} className={`absolute inset-0 ${layer === before ? "" : "enter-fade"}`} />
      ))}
      <PhotoCaption frame={frame} />
    </>
  );
}
