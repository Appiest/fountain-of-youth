import type { ComponentType } from "react";
import type { Asset, Visual, VisualOf } from "@/content/types";
import { BottleVisual, BottlesVisual } from "./BottleVisual";
import { HeadlineVisual } from "./HeadlineVisual";
import { LegendVisual, LegendsVisual } from "./LegendVisual";
import { MapVisual } from "./MapVisual";
import { NoticeVisual } from "./NoticeVisual";
import { PersonaVisual } from "./PersonaVisual";
import { PhoneVisual } from "./PhoneVisual";
import { PhotoWordsVisual } from "./PhotoWordsVisual";
import { PictureVisual } from "./PictureVisual";
import { TitleVisual } from "./TitleVisual";
import { VideoVisual } from "./VideoVisual";
import { WordmarkVisual } from "./WordmarkVisual";
import { WordsVisual } from "./WordsVisual";
import type { VisualProps } from "./visualProps";

type Kind = Visual["kind"];

const renderers: { [K in Kind]: ComponentType<VisualProps<VisualOf<K>>> } = {
  wordmark: WordmarkVisual,
  legend: LegendVisual,
  legends: LegendsVisual,
  photoWords: PhotoWordsVisual,
  words: WordsVisual,
  headline: HeadlineVisual,
  notice: NoticeVisual,
  title: TitleVisual,
  video: VideoVisual,
  bottle: BottleVisual,
  bottles: BottlesVisual,
  picture: PictureVisual,
  persona: PersonaVisual,
  phone: PhoneVisual,
  map: MapVisual,
};

const assetReaders: { [K in Kind]: (visual: VisualOf<K>) => Asset[] } = {
  wordmark: () => [],
  legend: (visual) => [visual.legend.art],
  legends: (visual) => visual.legends.map((legend) => legend.art),
  photoWords: (visual) => [visual.photo],
  words: () => [],
  headline: () => [],
  notice: () => [],
  title: (visual) => [visual.art],
  video: (visual) => [visual.video],
  bottle: (visual) => [visual.art],
  bottles: (visual) => [visual.art],
  picture: (visual) => [visual.art],
  persona: (visual) => [visual.persona.photo],
  phone: (visual) => [visual.video],
  map: () => [],
};

const photoKinds = new Set<Kind>(["picture", "bottle", "bottles"]);

export function assetsOf(visual: Visual) {
  const read = assetReaders[visual.kind] as (visual: Visual) => Asset[];
  return read(visual);
}

/** A delivered photo fills the whole frame, so the band and the label must use light ink on it. */
export function isCoveredByPhoto(visual: Visual) {
  return photoKinds.has(visual.kind) && assetsOf(visual).every((asset) => asset.src !== null);
}

export function BeatVisual({ visual, live }: VisualProps) {
  const Renderer = renderers[visual.kind] as ComponentType<VisualProps>;
  return <Renderer visual={visual} live={live} />;
}
