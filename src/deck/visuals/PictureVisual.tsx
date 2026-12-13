import type { VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { HugeWords } from "../parts/HugeWords";
import { atStep } from "../parts/steps";
import type { VisualProps } from "./visualProps";

const ZOOM_PER_STEP = 0.28;

/** A delivered picture fills the frame and goes closer on each beat. Until the file arrives, the words of each beat stand in for it. */
export function PictureVisual({ visual, step }: VisualProps<VisualOf<"picture">>) {
  const { art, standInWords } = visual;
  if (art.src === null) return <HugeWords words={atStep(standInWords, step)} />;
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img src={asset(art.src)} alt={art.alt} className="zooms enter-fade absolute inset-0 h-full w-full object-cover" style={{ scale: 1 + step * ZOOM_PER_STEP }} />
    </div>
  );
}
