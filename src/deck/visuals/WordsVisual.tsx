import type { VisualOf } from "@/content/types";
import { HugeWords } from "../parts/HugeWords";
import { atStep } from "../parts/steps";
import type { VisualProps } from "./visualProps";

const RING_HEIGHTS = [220, 420, 620, 820, 1020];
const OVAL_WIDTH_TO_HEIGHT = 282 / 382;

/** Rings on water, in the shape of the label's oval. */
function Ripples() {
  return (
    <svg aria-hidden viewBox="0 0 1880 1012" className="absolute inset-0 h-full w-full">
      {RING_HEIGHTS.map((height, index) => (
        <ellipse
          key={height}
          cx="1400"
          cy="506"
          rx={(height * OVAL_WIDTH_TO_HEIGHT) / 2}
          ry={height / 2}
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          className="ripple-ring"
          style={{ animationDelay: `${index * 110}ms` }}
        />
      ))}
    </svg>
  );
}

export function WordsVisual({ visual, step }: VisualProps<VisualOf<"words">>) {
  return (
    <>
      {visual.ripples && <Ripples />}
      <HugeWords words={atStep(visual.steps, step)} />
    </>
  );
}
