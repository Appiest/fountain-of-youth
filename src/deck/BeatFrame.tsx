"use client";

import { talk } from "@/content/beats";
import type { BeatEntry } from "./deckOrder";
import { groundClass } from "./grounds";
import { AssetTags } from "./parts/AssetTags";
import { ClockDots } from "./parts/ClockDots";
import { BeatVisual, assetsOf, isCoveredByPhoto } from "./visuals";

type BeatFrameProps = {
  entry: BeatEntry;
  /** True in the audience window. Video plays and the clock runs only there. */
  live: boolean;
  /** The length of the beat in the audience window. The clock runs across the beat in this time. */
  seconds?: number;
  showBeatLabel: boolean;
  /** True on a review link: the label moves up, clear of the Feedback button in the corner of the window. */
  beatLabelRaised?: boolean;
  showAssetTags: boolean;
};

function clockProgress({ beat }: BeatEntry, live: boolean, seconds: number) {
  const from = beat.time / talk.seconds;
  if (!live || seconds <= 0) return { from, to: from, seconds: 0 };
  return { from, to: (beat.time + seconds) / talk.seconds, seconds };
}

/** The slide has the frame of the label: a thin navy edge, and a deeper foot that holds the clock. */
export function BeatFrame({ entry, live, seconds = 0, showBeatLabel, beatLabelRaised = false, showAssetTags }: BeatFrameProps) {
  const { beat, slide, index, step } = entry;
  const ground = isCoveredByPhoto(slide.visual) ? "navy" : slide.ground;
  return (
    <div className="stage relative overflow-hidden bg-navy">
      <div className={`absolute inset-x-frame top-frame bottom-clock overflow-hidden ${groundClass[ground]}`}>
        <BeatVisual visual={slide.visual} step={step} live={live} />
        {showAssetTags && <AssetTags assets={assetsOf(slide.visual)} />}
        {showBeatLabel && (
          <p className={`pointer-events-none absolute right-8 text-fineprint opacity-70 figures-tabular ${beatLabelRaised ? "bottom-28" : "bottom-5"}`}>
            Slide {index + 1}, beat {step + 1}
          </p>
        )}
        <div aria-hidden className="film-grain pointer-events-none absolute inset-0" />
      </div>
      <ClockDots key={beat.id} {...clockProgress(entry, live, seconds)} />
    </div>
  );
}
