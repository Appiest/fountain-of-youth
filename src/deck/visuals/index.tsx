import type { ComponentType } from "react";
import type { Asset, Visual, VisualOf } from "@/content/types";
import { HeadlineVisual } from "./HeadlineVisual";
import { LegendVisual, LegendsVisual } from "./LegendVisual";
import { MapVisual } from "./MapVisual";
import { PersonaVisual } from "./PersonaVisual";
import { PhoneVisual } from "./PhoneVisual";
import { PhotoWordsVisual } from "./PhotoWordsVisual";
import { PictureVisual } from "./PictureVisual";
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
  photoWords: PhotoWordsVisual,
  headline: HeadlineVisual,
  title: TitleVisual,
  video: VideoVisual,
  vessel: VesselVisual,
  persona: PersonaVisual,
  phone: PhoneVisual,
  picture: PictureVisual,
  map: MapVisual,
};

const assetReaders: { [K in Kind]: (visual: VisualOf<K>) => Asset[] } = {
  words: () => [],
  legend: (visual) => visual.legends.map((legend) => legend.art),
  legends: (visual) => visual.legends.map((legend) => legend.art),
  photoWords: (visual) => [visual.photo],
  headline: () => [],
  title: (visual) => [visual.treatment, visual.vessel],
  video: (visual) => [visual.video],
  vessel: (visual) => visual.shots.flatMap((shot) => shot.vessels),
  persona: (visual) => [visual.persona.photo],
  phone: (visual) => [visual.video],
  picture: (visual) => [visual.art],
  map: () => [],
};

export function assetsOf(visual: Visual) {
  const read = assetReaders[visual.kind] as (visual: Visual) => Asset[];
  return [...new Set(read(visual))];
}

/** A photo fills the whole frame, so the beat label must use light ink on it. */
export function isCoveredByPhoto(visual: Visual) {
  if (visual.kind === "photoWords") return true;
  return visual.kind === "picture" && visual.art.src !== null;
}

export function BeatVisual({ visual, step, live }: VisualProps) {
  const Renderer = renderers[visual.kind] as ComponentType<VisualProps>;
  return <Renderer visual={visual} step={step} live={live} />;
}
