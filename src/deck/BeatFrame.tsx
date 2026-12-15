"use client";

import { positionLabel, type BeatEntry } from "./deckOrder";
import { groundClass } from "./grounds";
import { AssetTags } from "./parts/AssetTags";
import { BeatVisual, assetsOf } from "./visuals";

type BeatFrameProps = {
  entry: BeatEntry;
  /** True in the audience window. Video plays only there. */
  live: boolean;
  showBeatLabel: boolean;
  showAssetTags: boolean;
};

/** The slide fills the stage edge to edge. */
export function BeatFrame({ entry, live, showBeatLabel, showAssetTags }: BeatFrameProps) {
  const { slide, step } = entry;
  return (
    <div className="stage relative overflow-hidden bg-navy">
      <div className={`absolute inset-0 overflow-hidden ${groundClass[slide.ground]}`}>
        <BeatVisual visual={slide.visual} step={step} live={live} />
        {showAssetTags && <AssetTags assets={assetsOf(slide.visual)} />}
        {showBeatLabel && slide.visual.kind !== "cover" && (
          <p className="pointer-events-none absolute right-8 bottom-5 text-fineprint opacity-70 figures-tabular">
            {positionLabel(entry)}
          </p>
        )}
      </div>
    </div>
  );
}
