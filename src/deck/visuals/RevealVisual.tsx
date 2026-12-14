import type { VisualOf } from "@/content/types";
import { Photo } from "../parts/Photo";
import type { VisualProps } from "./visualProps";

/** The camera moves gently in on the three bottles once. The bottles' own labels name the product. */
export function RevealVisual({ visual }: VisualProps<VisualOf<"reveal">>) {
  return <Photo frame={visual.backdrop} className="push-in absolute inset-0" />;
}
