import type { ComponentType } from "react";
import type { Asset, Visual, VisualOf } from "@/content/types";
import { AudienceVisual } from "./AudienceVisual";
import { HeadlineVisual } from "./HeadlineVisual";
import { LegendVisual, LegendsVisual } from "./LegendVisual";
import { MapVisual } from "./MapVisual";
import { PictureVisual } from "./PictureVisual";
import { PlantedVisual } from "./PlantedVisual";
import { StickerVisual } from "./StickerVisual";
import { TitleVisual } from "./TitleVisual";
import { VesselVisual } from "./VesselVisual";
import { VideoVisual } from "./VideoVisual";
import { WordsVisual } from "./WordsVisual";
import type { VisualProps } from "./visualProps";

type Kind = Visual["kind"];

const renderers: { [K in Kind]: ComponentType<VisualProps<VisualOf<K>>> } = {
  words: WordsVisual,
  legend: LegendVisual,
  legends: LegendsVisual,
  headline: HeadlineVisual,
  title: TitleVisual,
  video: VideoVisual,
  vessel: VesselVisual,
  planted: PlantedVisual,
  audience: AudienceVisual,
  picture: PictureVisual,
  map: MapVisual,
  sticker: StickerVisual,
};

const assetReaders: { [K in Kind]: (visual: VisualOf<K>) => Asset[] } = {
  words: () => [],
  legend: (visual) => visual.legends.map((legend) => legend.art),
  legends: (visual) => visual.legends.map((legend) => legend.art),
  headline: () => [],
  title: (visual) => [visual.treatment, visual.vessel],
  video: (visual) => [visual.video],
  vessel: (visual) => visual.shots.flatMap((shot) => shot.vessels),
  planted: (visual) => [visual.vessel, ...visual.shots.flatMap((shot) => (shot.planting ? [shot.planting.art] : []))],
  audience: (visual) => visual.reaches.flatMap((reach) => [reach.persona.photo, reach.ad]),
  picture: (visual) => [visual.art],
  map: () => [],
  sticker: (visual) => [visual.front, visual.sticker, ...visual.behind, visual.drawing],
};

export function assetsOf(visual: Visual) {
  const read = assetReaders[visual.kind] as (visual: Visual) => Asset[];
  return [...new Set(read(visual))];
}

/** A photo fills the whole frame, so the beat label must use light ink on it. */
export function isCoveredByPhoto(visual: Visual) {
  return visual.kind === "picture" && visual.art.src !== null;
}

export function BeatVisual({ visual, step, live }: VisualProps) {
  const Renderer = renderers[visual.kind] as ComponentType<VisualProps>;
  return <Renderer visual={visual} step={step} live={live} />;
}
