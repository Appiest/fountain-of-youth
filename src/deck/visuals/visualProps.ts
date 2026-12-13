import type { Visual } from "@/content/types";

export type VisualProps<V extends Visual = Visual> = {
  visual: V;
  /** True in the audience window, where video plays. False in the speaker view and the print view. */
  live: boolean;
};
