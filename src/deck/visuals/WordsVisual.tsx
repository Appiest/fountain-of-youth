import type { VisualOf } from "@/content/types";
import { HugeWords } from "../parts/HugeWords";
import { atStep } from "../parts/steps";
import type { VisualProps } from "./visualProps";

export function WordsVisual({ visual, step }: VisualProps<VisualOf<"words">>) {
  return <HugeWords words={atStep(visual.steps, step)} />;
}
