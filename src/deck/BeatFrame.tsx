"use client";

import { talk } from "@/content/beats";
import { entryAfter, type BeatEntry } from "./deckOrder";
import { groundClass } from "./grounds";
import { AssetTags } from "./parts/AssetTags";
import { GreekKeyBand } from "./parts/GreekKeyBand";
import { BeatVisual, assetsOf, isCoveredByPhoto } from "./visuals";

type BeatFrameProps = {
  entry: BeatEntry;
  /** True in the audience window. Video plays and the band runs only there. */
  live: boolean;
  showBeatLabel: boolean;
  showAssetTags: boolean;
};

function bandProgress(entry: BeatEntry, live: boolean) {
  const { beat } = entry;
  const from = beat.time / talk.seconds;
  if (!live || beat.visual.kind !== "video") return { from, to: from, seconds: 0 };
  const following = entryAfter(entry)?.beat.time ?? beat.time + beat.visual.video.seconds;
  return { from, to: following / talk.seconds, seconds: beat.visual.video.seconds };
}

export function BeatFrame({ entry, live, showBeatLabel, showAssetTags }: BeatFrameProps) {
  const { beat, index, step } = entry;
  const ground = isCoveredByPhoto(beat.visual) ? "night" : beat.ground;
  return (
    <div className={`stage relative overflow-hidden ${groundClass[ground]}`}>
      <BeatVisual visual={beat.visual} live={live} />
      {showAssetTags && <AssetTags assets={assetsOf(beat.visual)} />}
      <GreekKeyBand {...bandProgress(entry, live)} />
      {showBeatLabel && (
        <p className="pointer-events-none absolute right-10 bottom-[58px] text-fineprint opacity-70 figures-tabular">
          Slide {index + 1}, beat {step + 1}
        </p>
      )}
      <div aria-hidden className="film-grain pointer-events-none absolute inset-0" />
    </div>
  );
}
