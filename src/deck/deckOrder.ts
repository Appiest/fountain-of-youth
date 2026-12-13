import { slides } from "@/content/beats";
import type { Beat, Slide } from "@/content/types";

export type BeatPosition = { index: number; step: number };

export type BeatEntry = BeatPosition & { beat: Beat; slide: Slide; number: number };

export const stepCounts = slides.map((slide) => slide.beats.length);

export const orderedBeats: BeatEntry[] = slides
  .flatMap((slide, index) => slide.beats.map((beat, step) => ({ beat, slide, index, step })))
  .map((entry, number) => ({ ...entry, number }));

export function entryAt({ index, step }: BeatPosition) {
  return orderedBeats.find((entry) => entry.index === index && entry.step === step) ?? orderedBeats[0];
}

export function entryAfter(entry: BeatEntry) {
  return orderedBeats[entry.number + 1];
}
