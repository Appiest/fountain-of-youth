import type { Visual } from "@/content/types";

export type VisualProps<V extends Visual = Visual> = {
  visual: V;
  /** The beat of the scene that is on the screen, counted from 0. */
  step: number;
  /** True in the audience window, where video plays. False in the speaker view and the print view. */
  live: boolean;
};
